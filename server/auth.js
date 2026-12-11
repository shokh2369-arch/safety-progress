import crypto from 'node:crypto';
import { db } from './db.js';
export { hashPassword, verifyPassword } from './password.js';

const COOKIE = 'sp_session';
const SESSION_TTL = 12 * 60 * 60 * 1000;           // 12 h, sliding
const REFRESH_AFTER = 10 * 60 * 1000;               // extend expiry at most every 10 min
const SECURE_COOKIE = process.env.COOKIE_SECURE ? process.env.COOKIE_SECURE === 'true' : process.env.NODE_ENV === 'production';

// ---------------------------------------------------------------- brute-force protection
const attempts = new Map(); // ip -> { fails, until }
export function loginBlockedFor(ip) {
  const a = attempts.get(ip);
  return a && a.until > Date.now() ? Math.ceil((a.until - Date.now()) / 1000) : 0;
}
export function recordFailure(ip) {
  const a = attempts.get(ip) || { fails: 0, until: 0 };
  a.fails += 1;
  if (a.fails >= 5) a.until = Date.now() + Math.min(30_000 * 2 ** (a.fails - 5), 60 * 60 * 1000);
  attempts.set(ip, a);
}
export function recordSuccess(ip) { attempts.delete(ip); }
setInterval(() => { const now = Date.now(); for (const [ip, a] of attempts) if (a.until < now - 3600_000) attempts.delete(ip); }, 600_000).unref();

// ---------------------------------------------------------------- sessions
const sha256 = s => crypto.createHash('sha256').update(s).digest('hex');
const cache = new Map(); // token_hash -> { expiresAt, refreshedAt }

function parseCookies(header = '') {
  const out = {};
  header.split(';').forEach(part => {
    const i = part.indexOf('=');
    if (i > 0) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  });
  return out;
}

function setCookie(res, value, maxAgeMs) {
  const attrs = [`${COOKIE}=${value}`, 'Path=/', 'HttpOnly', 'SameSite=Strict', `Max-Age=${Math.floor(maxAgeMs / 1000)}`];
  if (SECURE_COOKIE) attrs.push('Secure');
  res.append('Set-Cookie', attrs.join('; '));
}

export async function createSession(req, res) {
  const token = crypto.randomBytes(32).toString('base64url');
  const now = Date.now();
  await db.batch([
    { sql: 'DELETE FROM sessions WHERE expires_at < ?', args: [now] },
    { sql: 'INSERT INTO sessions (token_hash, created_at, expires_at, user_agent) VALUES (?, ?, ?, ?)', args: [sha256(token), now, now + SESSION_TTL, String(req.get('user-agent') || '').slice(0, 200)] },
  ], 'write');
  setCookie(res, token, SESSION_TTL);
}

export async function destroySession(req, res) {
  const token = parseCookies(req.get('cookie'))[COOKIE];
  if (token) {
    const h = sha256(token);
    cache.delete(h);
    await db.execute({ sql: 'DELETE FROM sessions WHERE token_hash = ?', args: [h] });
  }
  setCookie(res, '', 0);
}

export async function isAuthenticated(req, res) {
  const token = parseCookies(req.get('cookie'))[COOKIE];
  if (!token || token.length > 100) return false;
  const h = sha256(token);
  const now = Date.now();
  let s = cache.get(h);
  if (!s) {
    const rs = await db.execute({ sql: 'SELECT expires_at FROM sessions WHERE token_hash = ?', args: [h] });
    if (!rs.rows.length) return false;
    s = { expiresAt: Number(rs.rows[0].expires_at), refreshedAt: 0 };
    cache.set(h, s);
  }
  if (s.expiresAt < now) { cache.delete(h); return false; }
  if (now - s.refreshedAt > REFRESH_AFTER) {
    s.expiresAt = now + SESSION_TTL;
    s.refreshedAt = now;
    await db.execute({ sql: 'UPDATE sessions SET expires_at = ? WHERE token_hash = ?', args: [s.expiresAt, h] });
    setCookie(res, token, SESSION_TTL);
  }
  return true;
}

export async function requireAuth(req, res, next) {
  try {
    if (await isAuthenticated(req, res)) return next();
    res.status(401).json({ error: 'Not signed in' });
  } catch (err) { next(err); }
}
