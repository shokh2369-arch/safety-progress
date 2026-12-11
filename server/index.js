import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { db, migrate } from './db.js';
import {
  verifyPassword, createSession, destroySession, isAuthenticated, requireAuth,
  loginBlockedFor, recordFailure, recordSuccess,
} from './auth.js';
import { loadState, applySync, replaceAll, isEmpty, HttpError } from './store.js';

const PORT = Number(process.env.PORT) || 3000;
const PASSWORD_HASH = process.env.PASSWORD_HASH;
if (!PASSWORD_HASH) {
  console.error('Missing PASSWORD_HASH. Run `npm run hash-password` and put the result in .env');
  process.exit(1);
}

const publicDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
const app = express();
app.disable('x-powered-by');
if (process.env.TRUST_PROXY) app.set('trust proxy', /^\d+$/.test(process.env.TRUST_PROXY) ? Number(process.env.TRUST_PROXY) : process.env.TRUST_PROXY === 'true');

// ---------------------------------------------------------------- security headers
app.use((req, res, next) => {
  res.set({
    'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; font-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'no-referrer',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
    'Cross-Origin-Opener-Policy': 'same-origin',
    'X-Robots-Tag': 'noindex, nofollow',
  });
  if (req.secure) res.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  next();
});

// Lightweight keep-alive endpoint for uptime pingers (no auth, no DB)
app.get('/health', (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({ ok: true, uptime: Math.round(process.uptime()) });
});

// API: never cache; state-changing requests must be same-origin JSON (CSRF defence on top of SameSite=Strict)
app.use('/api', (req, res, next) => {
  res.set('Cache-Control', 'no-store');
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    const origin = req.get('origin');
    if (origin) {
      let host = '';
      try { host = new URL(origin).host; } catch { /* invalid */ }
      if (host !== req.get('host')) return res.status(403).json({ error: 'Cross-origin request blocked' });
    }
    if (!req.is('application/json')) return res.status(415).json({ error: 'Expected application/json' });
  }
  next();
});

const wrap = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// ---------------------------------------------------------------- auth routes
app.get('/api/health', wrap(async (req, res) => {
  await db.execute('SELECT 1');
  res.json({ ok: true });
}));

app.get('/api/session', wrap(async (req, res) => {
  res.json({ authenticated: await isAuthenticated(req, res) });
}));

app.post('/api/login', express.json({ limit: '4kb' }), wrap(async (req, res) => {
  const ip = req.ip || 'unknown';
  const wait = loginBlockedFor(ip);
  if (wait) return res.status(429).json({ error: `Too many attempts. Try again in ${wait}s.`, retryAfter: wait });
  const password = typeof req.body?.password === 'string' ? req.body.password.slice(0, 256) : '';
  if (!password || !(await verifyPassword(password, PASSWORD_HASH))) {
    recordFailure(ip);
    await new Promise(r => setTimeout(r, 400));
    return res.status(401).json({ error: 'Incorrect password.' });
  }
  recordSuccess(ip);
  await createSession(req, res);
  res.json({ ok: true, empty: await isEmpty() });
}));

app.post('/api/logout', wrap(async (req, res) => {
  await destroySession(req, res);
  res.json({ ok: true });
}));

// ---------------------------------------------------------------- data routes
app.get('/api/state', requireAuth, wrap(async (req, res) => {
  res.json(await loadState());
}));

app.post('/api/sync', requireAuth, express.json({ limit: '5mb' }), wrap(async (req, res) => {
  const n = await applySync(req.body);
  res.json({ ok: true, statements: n, savedAt: new Date().toISOString() });
}));

app.get('/api/backup', requireAuth, wrap(async (req, res) => {
  const data = await loadState();
  const stamp = new Date().toISOString().slice(0, 10);
  res.set('Content-Disposition', `attachment; filename="safety-progress-backup-${stamp}.json"`);
  res.json({ app: 'safety-progress', format: 2, exportedAt: new Date().toISOString(), data });
}));

app.post('/api/restore', requireAuth, express.json({ limit: '25mb' }), wrap(async (req, res) => {
  const body = req.body || {};
  const data = body.app === 'safety-progress' && body.data ? body.data : body.data || body;
  await replaceAll(data);
  res.json({ ok: true });
}));

app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));

// ---------------------------------------------------------------- static site
app.use(express.static(publicDir, { index: 'index.html', maxAge: 0 }));
app.get('/{*splat}', (req, res) => res.sendFile(path.join(publicDir, 'index.html')));

// ---------------------------------------------------------------- errors
app.use((err, req, res, next) => { // eslint-disable-line no-unused-vars
  if (err.type === 'entity.too.large') return res.status(413).json({ error: 'Request too large' });
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON' });
  if (err instanceof HttpError) return res.status(err.status).json({ error: err.message });
  console.error(err);
  res.status(500).json({ error: 'Server error' });
});

await migrate();
app.listen(PORT, () => {
  console.log(`Safety Progress running on http://localhost:${PORT}`);
  startSelfPing();
});

// ---------------------------------------------------------------- self keep-alive
// Pings this app's own public URL so free-tier hosts don't idle it.
// Must be the public URL: requests to localhost don't count as traffic.
function startSelfPing() {
  const base = (process.env.SELF_PING_URL || process.env.RENDER_EXTERNAL_URL || '').replace(/\/+$/, '');
  if (!base) return;
  const minutes = Math.max(1, Number(process.env.SELF_PING_MINUTES) || 10);
  const url = `${base}/health`;
  const ping = async () => {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(15000) });
      if (!r.ok) console.warn(`Self-ping ${url} -> ${r.status}`);
    } catch (e) {
      console.warn(`Self-ping ${url} failed: ${e.message}`);
    }
  };
  setInterval(ping, minutes * 60 * 1000).unref();
  console.log(`Self-ping enabled: ${url} every ${minutes} min`);
}
