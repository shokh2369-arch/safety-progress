/* =========================================================
   Safety Progress — app
   Talks to the Express + Turso backend (see /server).
   ========================================================= */
'use strict';
(() => {

// ---------------------------------------------------------------- constants
const THEME = 'sp.theme';

const ICONS = {
  dashboard: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
  userPlus: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  report: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
  settings: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
  chevL: '<path d="m15 18-6-6 6-6"/>', chevR: '<path d="m9 18 6-6-6-6"/>',
  truck: '<path d="M1 3h15v13H1zM16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/><path d="m9 14 2 2 4-4"/>',
  audit: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
  flask: '<path d="M9 2h6M10 2v7.5L4.5 19A2 2 0 0 0 6.2 22h11.6a2 2 0 0 0 1.7-3L14 9.5V2"/><path d="M7 15h10"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  alert: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  minus: '<path d="M5 12h14"/>',
  trash: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
  printer: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff: '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24M1 1l22 22"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  spark: '<path d="M12 3l1.9 5.8L20 10.7l-6.1 1.9L12 18.5l-1.9-5.9L4 10.7l6.1-1.9z"/>',
  trend: '<path d="m23 6-9.5 9.5-5-5L1 18"/><path d="M17 6h6v6"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  note: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  id: '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="12" r="2.5"/><path d="M14 10h5M14 14h4"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  ban: '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
  dot: '<circle cx="12" cy="12" r="4"/>',
  building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
  arrowL: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
};
const icon = (n, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;

// Activity categories — order = fixed categorical colour slot (validated order)
const CATS = [
  { id: 'inspection', name: 'Vehicle & DOT inspections', short: 'Inspections', icon: 'truck' },
  { id: 'training',   name: 'Driver training & safety meetings', short: 'Training', icon: 'users' },
  { id: 'compliance', name: 'DQ files & compliance', short: 'Compliance', icon: 'folder' },
  { id: 'audit',      name: 'Audits & HOS / ELD review', short: 'Audits', icon: 'audit' },
  { id: 'admin',      name: 'Meetings & documentation', short: 'Admin', icon: 'file' },
  { id: 'testing',    name: 'Drug & alcohol program', short: 'D&A program', icon: 'flask' },
  { id: 'action',     name: 'Corrective actions', short: 'Corrective', icon: 'wrench' },
  { id: 'incident',   name: 'Accident & incident review', short: 'Incidents', icon: 'alert' },
].map((c, i) => ({ ...c, color: `var(--c${i + 1})` }));
const CAT = Object.fromEntries(CATS.map(c => [c.id, c]));
const catOf = id => CAT[id] || CAT.admin;

const STATUS = {
  done: { label: 'Completed', icon: 'check' },
  progress: { label: 'In progress', icon: 'clock' },
  planned: { label: 'Planned', icon: 'calendar' },
};

// Hiring
const DOCS = [
  { id: 'cdl', name: 'CDL', full: 'Commercial driver license', date: 'Expires' },
  { id: 'med', name: 'Med card', full: 'DOT medical certificate', date: 'Expires' },
  { id: 'clearinghouse', name: 'Clearinghouse', full: 'FMCSA Drug & Alcohol Clearinghouse query', date: 'Queried on' },
  { id: 'mvr', name: 'MVR', full: 'Motor vehicle record', date: 'Pulled on' },
  { id: 'psp', name: 'PSP', full: 'Pre-employment Screening Program report', date: 'Pulled on' },
  { id: 'drug', name: 'Drug test', full: 'Pre-employment drug test', date: 'Tested on' },
  { id: 'application', name: 'Application', full: 'Driver employment application', date: 'Received on' },
  { id: 'contract', name: 'Contract', full: 'Signed contract / lease agreement', date: 'Signed on' },
];
const DOC_STATUS = {
  missing: { label: 'Missing', icon: 'minus' },
  pending: { label: 'Pending', icon: 'clock' },
  done: { label: 'Done', icon: 'check' },
  issue: { label: 'Issue', icon: 'alert' },
  na: { label: 'N/A', icon: 'ban' },
};
const DRIVER_TYPES = {
  owner: { label: 'Owner operator' },
  company: { label: 'Company driver' },
  lease: { label: 'Lease operator' },
};
const INS = {
  not: { label: 'Not insured', short: 'Not insured', color: 'var(--critical)', icon: 'x' },
  checking: { label: 'Checking with insurance', short: 'Checking', color: 'var(--warning)', icon: 'clock' },
  insured: { label: 'Insured', short: 'Insured', color: 'var(--good)', icon: 'shield' },
};
const companyOf = d => (d && d.companyId && state.companies.find(c => c.id === d.companyId)) || null;
const driverById = id => state.drivers.find(d => d.id === id);
const openDriver = id => { location.hash = '#/driver/' + id; };
function humanSince(date) {
  const days = daysBetween(date, today());
  if (days < 0) return 'starts ' + fmtDate(date);
  if (days < 31) return plural(days, 'day');
  const a = dateObj(date), b = new Date();
  let months = (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth() - (b.getDate() < a.getDate() ? 1 : 0);
  const y = Math.floor(months / 12); months %= 12;
  return [y ? plural(y, 'year') : '', months ? plural(months, 'month') : ''].filter(Boolean).join(' ') || plural(days, 'day');
}
const STAGES = {
  applicant: { label: 'Applicant', color: 'var(--c1)' },
  onboarding: { label: 'Onboarding', color: 'var(--c4)' },
  hired: { label: 'Hired', color: 'var(--good)' },
  rejected: { label: 'Not hired', color: 'var(--c8)' },
  inactive: { label: 'Inactive', color: 'var(--planned)' },
};

// ---------------------------------------------------------------- utils
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const ym = d => ymd(d).slice(0, 7);
const today = () => ymd(new Date());
const parseYM = s => { const [y, m] = s.split('-').map(Number); return { y, m }; };
const daysIn = s => { const { y, m } = parseYM(s); return new Date(y, m, 0).getDate(); };
const addMonths = (s, n) => { const { y, m } = parseYM(s); return ym(new Date(y, m - 1 + n, 1)); };
const dateObj = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const monthLong = s => { const { y, m } = parseYM(s); return new Date(y, m - 1, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }); };
const monthShort = s => { const { y, m } = parseYM(s); return new Date(y, m - 1, 1).toLocaleDateString('en-US', { month: 'short' }); };
const fmtDate = (s, opts = { month: 'short', day: 'numeric' }) => s ? dateObj(s).toLocaleDateString('en-US', opts) : '';
const fmtDay = s => dateObj(s).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
const num = v => { const n = parseFloat(v); return Number.isFinite(n) ? n : 0; };
const fmtN = n => Number.isInteger(n) ? n.toLocaleString('en-US') : n.toLocaleString('en-US', { maximumFractionDigits: 1 });
const pct = n => `${Math.round(n)}%`;
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
const daysBetween = (a, b) => Math.round((dateObj(b) - dateObj(a)) / 86400000);
const initials = name => (name || '?').trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase() || '?';
const plural = (n, w, p = w + 's') => `${fmtN(n)} ${n === 1 ? w : p}`;
const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };

// ---------------------------------------------------------------- legacy import
// Earlier versions kept data encrypted in this browser (localStorage). On first sign-in
// it is decrypted with the password and uploaded to the server once.
const LEGACY_VAULT = 'sp.vault.v1', LEGACY_ITER = 210000;
function fromB64(s) { const bin = atob(s); const b = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) b[i] = bin.charCodeAt(i); return b; }
async function legacyUnseal(pw) {
  const raw = ls.get(LEGACY_VAULT);
  if (!raw || !window.crypto?.subtle) return null;
  const vault = JSON.parse(raw);
  const enc = new TextEncoder();
  const base = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: fromB64(vault.salt), iterations: LEGACY_ITER, hash: 'SHA-256' }, base, 256);
  const key = await crypto.subtle.importKey('raw', bits, 'AES-GCM', false, ['decrypt']);
  const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromB64(vault.iv) }, key, fromB64(vault.ct));
  return JSON.parse(new TextDecoder().decode(pt));
}

// ---------------------------------------------------------------- storage
const ls = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); return true; } catch { return false; } },
  del(k) { try { localStorage.removeItem(k); } catch { /* ignore */ } },
};

let state = null;       // what the UI edits
let synced = null;      // last state confirmed by the server (deep copy)
let cur = ym(new Date());

function emptyState() {
  return {
    version: 3, entries: [], drivers: [], companies: [], goals: {}, goalNotes: {}, reports: {},
    profile: { name: '', position: 'Safety Specialist', company: '' },
    settings: { autoLock: 15 },
  };
}
function normalize(s) {
  const e = emptyState();
  const out = { ...e, ...s, profile: { ...e.profile, ...(s.profile || {}) }, settings: { ...e.settings, ...(s.settings || {}) } };
  out.entries = (out.entries || []).filter(x => x && x.date);
  out.drivers = (out.drivers || []).map(normDriver);
  out.companies = (out.companies || []).filter(c => c && c.id);
  return out;
}
function normDriver(d) {
  const docs = {};
  DOCS.forEach(k => { docs[k.id] = { status: 'missing', date: '', note: '', ...((d.docs || {})[k.id] || {}) }; });
  const insurance = { status: 'not', policy: '', date: '', note: '', ...(d.insurance || {}) };
  return { id: uid(), name: '', phone: '', email: '', unit: '', type: 'company', stage: 'applicant', applied: today(), hired: '', notes: '', companyId: '', ...d, docs, insurance };
}
const clone = o => JSON.parse(JSON.stringify(o));

// ---------------------------------------------------------------- API
class AuthError extends Error {}
async function api(path, { method = 'GET', body, keepalive = false } = {}) {
  const res = await fetch('/api' + path, {
    method, keepalive, credentials: 'same-origin',
    headers: body !== undefined ? { 'Content-Type': 'application/json' } : {},
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  let data = null;
  try { data = await res.json(); } catch { /* empty */ }
  if (res.status === 401 && path !== '/login') throw new AuthError('Session expired');
  if (!res.ok) { const err = new Error(data?.error || `Request failed (${res.status})`); err.status = res.status; err.data = data; throw err; }
  return data;
}

// ---------------------------------------------------------------- sync (send only what changed)
function computeChanges(snap) {
  const out = {};
  let any = false;
  for (const k of ['companies', 'drivers', 'entries']) {
    const before = Object.fromEntries(synced[k].map(x => [x.id, JSON.stringify(x)]));
    const now = new Set(snap[k].map(x => x.id));
    const upsert = snap[k].filter(x => before[x.id] !== JSON.stringify(x));
    const del = Object.keys(before).filter(i => !now.has(i));
    if (upsert.length || del.length) { out[k] = { upsert, delete: del }; any = true; }
  }
  const months = new Set([...Object.keys(synced.goals), ...Object.keys(snap.goals), ...Object.keys(synced.goalNotes), ...Object.keys(snap.goalNotes)]);
  months.forEach(m => {
    const a = JSON.stringify([synced.goals[m] || {}, synced.goalNotes[m] || {}]);
    const b = JSON.stringify([snap.goals[m] || {}, snap.goalNotes[m] || {}]);
    if (a !== b) { (out.goals ||= {})[m] = { targets: snap.goals[m] || {}, notes: snap.goalNotes[m] || {} }; any = true; }
  });
  new Set([...Object.keys(synced.reports), ...Object.keys(snap.reports)]).forEach(m => {
    if (JSON.stringify(synced.reports[m] || {}) !== JSON.stringify(snap.reports[m] || {})) { (out.reports ||= {})[m] = snap.reports[m] || {}; any = true; }
  });
  if (JSON.stringify(synced.profile) !== JSON.stringify(snap.profile)) { out.profile = snap.profile; any = true; }
  if (JSON.stringify(synced.settings) !== JSON.stringify(snap.settings)) { out.settings = snap.settings; any = true; }
  return any ? out : null;
}

let syncTimer = null, syncing = null, retryTimer = null, syncFailures = 0;
function setSync(st, text) {
  const el = $('#sync');
  if (!el) return;
  el.className = 'sync ' + st;
  el.title = text;
  $('span', el).textContent = text;
}
function save() {
  if (!state) return Promise.resolve();
  setSync('pending', 'Saving…');
  clearTimeout(syncTimer);
  return new Promise(res => { syncTimer = setTimeout(() => res(flush()), 300); });
}
async function flush() {
  if (!state || !synced) return;
  if (syncing) { await syncing; return flush(); }
  const snap = clone(state);
  const changes = computeChanges(snap);
  if (!changes) { setSync('ok', 'All changes saved'); return; }
  syncing = (async () => {
    try {
      await api('/sync', { method: 'POST', body: changes });
      synced = snap; syncFailures = 0;
      setSync('ok', 'All changes saved');
    } catch (err) {
      if (err instanceof AuthError) { setSync('error', 'Signed out — sign in to save'); expired(); return; }
      syncFailures++;
      setSync('error', navigator.onLine ? 'Save failed — retrying' : 'Offline — will retry');
      if (syncFailures === 1) toast(err.message || 'Could not save', 'error');
      clearTimeout(retryTimer);
      retryTimer = setTimeout(flush, Math.min(30000, 2000 * 2 ** (syncFailures - 1)));
    }
  })();
  try { await syncing; } finally { syncing = null; }
  if (state && synced && computeChanges(clone(state))) return flush();
}
function hasUnsaved() { return !!(state && synced && computeChanges(clone(state))); }

// ---------------------------------------------------------------- auth
let sessionExpired = false;
async function loadFromServer() {
  const data = await api('/state');
  state = normalize(data);
  synced = clone(state);
}

function showLogin(message = '') {
  closeAllModals(); hideTip();
  $('#login').hidden = false;
  $('.login-card').classList.remove('checking');
  $('#loginMsg').textContent = message;
  setTimeout(() => $('#pw').focus(), 50);
}
function expired() {
  if (sessionExpired) return;
  sessionExpired = true;         // keep unsaved state in memory; it is pushed after signing in again
  showLogin('Your session ended. Sign in again to continue — unsaved changes are kept.');
}

function initLogin() {
  const form = $('#loginForm'), pw = $('#pw'), msg = $('#loginMsg'), btn = $('#unlockBtn'), tog = $('#pwToggle');
  tog.innerHTML = icon('eye');
  tog.onclick = () => { const show = pw.type === 'password'; pw.type = show ? 'text' : 'password'; tog.innerHTML = icon(show ? 'eyeOff' : 'eye'); pw.focus(); };
  form.onsubmit = async ev => {
    ev.preventDefault();
    btn.disabled = true; btn.textContent = 'Signing in…'; msg.textContent = '';
    const password = pw.value;
    try {
      const res = await api('/login', { method: 'POST', body: { password } });
      pw.value = '';
      if (sessionExpired && state) {
        sessionExpired = false;
        hideLogin();
        await flush();
        toast('Signed in — changes saved');
        return;
      }
      await loadFromServer();
      if (res.empty) await importLegacy(password);
      hideLogin();
      startApp();
    } catch (err) {
      msg.textContent = err.status === 401 || err.status === 429 ? err.message : 'Cannot reach the server. Check your connection.';
      const card = $('.login-card'); card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
      pw.select();
    } finally {
      btn.disabled = false; btn.textContent = 'Unlock';
    }
  };
}
function hideLogin() {
  $('#login').classList.add('leaving');
  setTimeout(() => { $('#login').hidden = true; $('#login').classList.remove('leaving'); }, 330);
}

async function importLegacy(password) {
  try {
    const old = await legacyUnseal(password);
    if (!old) return;
    const data = normalize(old);
    if (!data.entries.length && !data.drivers.length && !data.companies.length) return;
    await api('/restore', { method: 'POST', body: { app: 'safety-progress', data } });
    await loadFromServer();
    ls.del(LEGACY_VAULT);
    setTimeout(() => toast(`Imported ${plural(data.entries.length, 'activity', 'activities')} and ${plural(data.drivers.length, 'driver')} from this browser`), 600);
  } catch (err) { console.warn('Legacy import skipped', err); }
}

async function lock() {
  clearTimeout(syncTimer);
  try { await flush(); } catch { /* ignore */ }
  try { await api('/logout', { method: 'POST', body: {} }); } catch { /* ignore */ }
  state = null; synced = null; sessionExpired = false;
  $('#view').innerHTML = '';
  $('#app').hidden = true;
  showLogin();
}

// idle auto-lock
let lastAct = Date.now();
['mousemove', 'keydown', 'pointerdown', 'scroll', 'touchstart'].forEach(e => addEventListener(e, () => { lastAct = Date.now(); }, { passive: true }));
setInterval(() => {
  if (!state || sessionExpired) return;
  const mins = num(state.settings.autoLock);
  if (mins > 0 && Date.now() - lastAct > mins * 60000) { lock(); }
}, 20000);

// ---------------------------------------------------------------- theme
function applyTheme(t) {
  if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
  else document.documentElement.removeAttribute('data-theme');
  ls.set(THEME, t || 'system');
  $('#themeBtn').innerHTML = icon(isDark() ? 'sun' : 'moon');
}
const isDark = () => { const a = document.documentElement.getAttribute('data-theme'); return a ? a === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; };

// ---------------------------------------------------------------- UI primitives
const tipEl = () => $('#tip');
function showTip(html, x, y) {
  const t = tipEl(); t.innerHTML = html; t.hidden = false;
  const r = t.getBoundingClientRect();
  let left = x + 14, top = y + 14;
  if (left + r.width > innerWidth - 8) left = x - r.width - 14;
  if (top + r.height > innerHeight - 8) top = y - r.height - 14;
  t.style.left = Math.max(8, left) + 'px'; t.style.top = Math.max(8, top) + 'px';
}
function hideTip() { const t = tipEl(); if (t) t.hidden = true; }

function toast(text, type = 'ok') {
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = icon(type === 'error' ? 'alert' : 'check') + `<span>${esc(text)}</span>`;
  $('#toasts').appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 260); }, 2600);
}

const modals = [];
function openModal(html, { size = '', onMount } = {}) {
  const bd = document.createElement('div');
  bd.className = 'backdrop';
  bd.innerHTML = `<div class="modal ${size}" role="dialog" aria-modal="true">${html}</div>`;
  $('#modalRoot').appendChild(bd);
  const close = () => { bd.remove(); const i = modals.indexOf(close); if (i > -1) modals.splice(i, 1); };
  modals.push(close);
  bd.addEventListener('mousedown', e => { if (e.target === bd) close(); });
  $$('[data-close]', bd).forEach(b => b.onclick = close);
  onMount && onMount(bd, close);
  const first = $('input:not([type=radio]):not([type=hidden]), textarea', bd);
  if (first) setTimeout(() => first.focus(), 30);
  return close;
}
function closeAllModals() { while (modals.length) modals[modals.length - 1](); }
function confirmDialog(title, text, okLabel = 'Delete') {
  return new Promise(res => {
    let done = false;
    const close = openModal(`
      <div class="modal-head"><h2>${esc(title)}</h2></div>
      <div class="modal-body"><p style="margin:0;color:var(--ink-2)">${esc(text)}</p></div>
      <div class="modal-foot"><span class="spacer"></span>
        <button class="btn ghost" data-no>Cancel</button>
        <button class="btn danger solid" data-yes>${esc(okLabel)}</button></div>`, {
      size: 'sm',
      onMount(bd, cl) {
        $('[data-no]', bd).onclick = () => { done = true; cl(); res(false); };
        $('[data-yes]', bd).onclick = () => { done = true; cl(); res(true); };
        setTimeout(() => $('[data-yes]', bd).focus(), 30);
      },
    });
    const i = modals.indexOf(close);
    modals[i] = () => { close(); if (!done) res(false); };
  });
}
function autoGrow(ta) { ta.style.height = 'auto'; ta.style.height = Math.max(ta.scrollHeight + 2, 38) + 'px'; }
function wireAutoGrow(root) { $$('textarea[data-grow]', root).forEach(t => { autoGrow(t); t.addEventListener('input', () => autoGrow(t)); }); }

// ---------------------------------------------------------------- stats
function monthEntries(m) { return state.entries.filter(e => e.date.startsWith(m)); }
function hiresIn(m) { return state.drivers.filter(d => d.stage === 'hired' && d.hired && d.hired.startsWith(m)); }

function stats(m) {
  const es = monthEntries(m);
  const done = es.filter(e => e.status === 'done');
  const byCat = Object.fromEntries(CATS.map(c => [c.id, { count: 0, done: 0, hours: 0, people: 0, findings: 0 }]));
  es.forEach(e => {
    const b = byCat[e.category] || byCat.admin;
    b.count++; if (e.status === 'done') b.done++;
    b.hours += num(e.hours); b.people += num(e.people); b.findings += num(e.findings);
  });
  const goals = state.goals[m] || {};
  const hires = hiresIn(m).length;
  const targets = [];
  CATS.forEach(c => { const t = num(goals[c.id]); if (t > 0) targets.push({ id: c.id, t, d: byCat[c.id].done }); });
  if (num(goals.hires) > 0) targets.push({ id: 'hires', t: num(goals.hires), d: hires });
  const totalTarget = targets.filter(t => t.id !== 'hires').reduce((a, t) => a + t.t, 0);
  let score = 0, basis = 'none';
  if (targets.length) { score = targets.reduce((a, t) => a + Math.min(t.d / t.t, 1), 0) / targets.length * 100; basis = 'goals'; }
  else if (es.length) { score = done.length / es.length * 100; basis = 'completion'; }
  const sum = (arr, k) => arr.reduce((a, e) => a + num(e[k]), 0);
  return {
    m, es, done, total: es.length, doneCount: done.length,
    hours: sum(es, 'hours'), people: sum(done, 'people'), findings: sum(es, 'findings'),
    progress: es.filter(e => e.status === 'progress').length,
    planned: es.filter(e => e.status === 'planned').length,
    byCat, goals, targets, totalTarget, hires, score, basis,
    met: targets.filter(t => t.d >= t.t).length,
    completion: es.length ? done.length / es.length * 100 : 0,
  };
}

function docProgress(d) {
  const req = DOCS.filter(k => d.docs[k.id].status !== 'na');
  const done = req.filter(k => d.docs[k.id].status === 'done').length;
  return { done, total: req.length, pct: req.length ? done / req.length * 100 : 100, issues: req.filter(k => d.docs[k.id].status === 'issue').length };
}
function expiryAlerts(d) {
  const out = [];
  if (!['hired', 'onboarding', 'applicant'].includes(d.stage)) return out;
  ['cdl', 'med'].forEach(id => {
    const doc = d.docs[id];
    if (!doc.date || doc.status === 'na') return;
    const left = daysBetween(today(), doc.date);
    if (left < 0) out.push({ id, level: 'critical', text: `${DOCS.find(k => k.id === id).name} expired ${fmtDate(doc.date)}`, left });
    else if (left <= 30) out.push({ id, level: 'warning', text: `${DOCS.find(k => k.id === id).name} expires in ${plural(left, 'day')}`, left });
  });
  return out;
}
const activeDrivers = () => state.drivers.filter(d => ['applicant', 'onboarding', 'hired'].includes(d.stage));

// ---------------------------------------------------------------- charts
function niceScale(max, count = 4) {
  max = Math.max(max, 1);
  const raw = max / count, p = 10 ** Math.floor(Math.log10(raw)), n = raw / p;
  let step = (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p;
  step = Math.max(1, Math.round(step));
  return { step, max: Math.ceil(max / step) * step };
}

function renderBurnup(host, s) {
  const m = s.m, N = daysIn(m);
  const W = Math.max(host.clientWidth, 280), H = 250, P = { l: 34, r: 44, t: 16, b: 28 };
  const iw = W - P.l - P.r, ih = H - P.t - P.b;
  const nowM = ym(new Date());
  const last = m < nowM ? N : m === nowM ? new Date().getDate() : 0;
  const per = Array(N).fill(0);
  s.done.forEach(e => { const d = +e.date.slice(8, 10); if (d >= 1 && d <= N) per[d - 1]++; });
  const cum = []; per.reduce((a, v, i) => (cum[i] = a + v), 0);
  const T = s.totalTarget, pace = i => T * (i + 1) / N;
  const sc = niceScale(Math.max(T, cum[N - 1] || 0, 4));
  const X = i => P.l + i * iw / (N - 1), Y = v => P.t + ih - v / sc.max * ih;

  let g = '';
  for (let v = 0; v <= sc.max; v += sc.step) {
    g += `<line class="${v === 0 ? 'axis-line' : 'grid-line'}" x1="${P.l}" x2="${W - P.r}" y1="${Y(v)}" y2="${Y(v)}"/>`;
    g += `<text class="tick" x="${P.l - 8}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`;
  }
  [1, 5, 10, 15, 20, 25, N].filter((d, i, a) => d === 1 || d === N || (N - d >= 3 && a.indexOf(d) === i))
    .forEach(d => { g += `<text class="tick" x="${X(d - 1)}" y="${H - 8}" text-anchor="middle">${d}</text>`; });
  if (T > 0) {
    g += `<path class="pace" d="M${X(0)},${Y(pace(0))} L${X(N - 1)},${Y(T)}"/>`;
    g += `<text class="val muted" x="${X(N - 1) + 8}" y="${Y(T) + 4}">${fmtN(T)}</text>`;
  }
  if (last > 0) {
    const pts = cum.slice(0, last).map((v, i) => `${X(i)},${Y(v)}`);
    g += `<path class="area" d="M${X(0)},${Y(0)} L${pts.join(' L')} L${X(last - 1)},${Y(0)} Z"/>`;
    g += `<path class="line" d="M${pts.join(' L')}"/>`;
    const lv = cum[last - 1];
    g += `<circle class="dot" cx="${X(last - 1)}" cy="${Y(lv)}" r="5"/>`;
    const lx = X(last - 1) + 10;
    const nearPace = T > 0 && last === N && Math.abs(Y(lv) - Y(T)) < 14;
    g += `<text class="val" x="${lx}" y="${Y(lv) + (nearPace ? -8 : 4)}">${lv}</text>`;
  }
  g += `<g class="hover" visibility="hidden"><line class="cross" y1="${P.t}" y2="${P.t + ih}"/><circle class="dot muted pace-dot" r="4"/><circle class="dot act-dot" r="5"/></g>`;
  g += `<rect class="hit" x="${P.l - 10}" y="0" width="${iw + 20}" height="${H}"/>`;
  host.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Cumulative completed activities against monthly target">${g}</svg>`;

  const svg = $('svg', host), hov = $('.hover', svg);
  const move = ev => {
    const r = svg.getBoundingClientRect();
    const mx = (ev.clientX - r.left) * (W / r.width);
    const i = Math.max(0, Math.min(N - 1, Math.round((mx - P.l) / iw * (N - 1))));
    hov.setAttribute('visibility', 'visible');
    $('.cross', hov).setAttribute('x1', X(i)); $('.cross', hov).setAttribute('x2', X(i));
    const pd = $('.pace-dot', hov), ad = $('.act-dot', hov);
    if (T > 0) { pd.setAttribute('cx', X(i)); pd.setAttribute('cy', Y(pace(i))); pd.style.display = ''; } else pd.style.display = 'none';
    if (i < last) { ad.setAttribute('cx', X(i)); ad.setAttribute('cy', Y(cum[i])); ad.style.display = ''; } else ad.style.display = 'none';
    const date = `${m}-${pad(i + 1)}`;
    let h = `<h5>${fmtDate(date, { weekday: 'short', month: 'short', day: 'numeric' })}</h5>`;
    if (i < last) {
      h += `<div class="row"><span><i style="background:var(--accent)"></i>Completed to date</span><b>${cum[i]}</b></div>`;
      h += `<div class="row"><span>Completed this day</span><b>${per[i]}</b></div>`;
    } else h += `<div class="row"><span>Upcoming day</span></div>`;
    if (T > 0) {
      h += `<div class="row"><span><i style="background:var(--muted)"></i>Target pace</span><b>${fmtN(Math.round(pace(i) * 10) / 10)}</b></div>`;
      if (i < last) { const diff = Math.round((cum[i] - pace(i)) * 10) / 10; h += `<div class="row"><span>${diff >= 0 ? 'Ahead of pace' : 'Behind pace'}</span><b>${fmtN(Math.abs(diff))}</b></div>`; }
    }
    showTip(h, ev.clientX, ev.clientY);
  };
  const hit = $('.hit', svg);
  hit.addEventListener('pointermove', move);
  hit.addEventListener('pointerleave', () => { hov.setAttribute('visibility', 'hidden'); hideTip(); });
}

function roundTop(x, y, w, h, r) {
  r = Math.min(r, h, w / 2);
  return `M${x},${y + h} V${y + r} Q${x},${y} ${x + r},${y} H${x + w - r} Q${x + w},${y} ${x + w},${y + r} V${y + h} Z`;
}

function renderStack(host, m) {
  const months = Array.from({ length: 6 }, (_, i) => addMonths(m, i - 5));
  const data = months.map(mm => {
    const c = Object.fromEntries(CATS.map(k => [k.id, 0]));
    state.entries.forEach(e => { if (e.status === 'done' && e.date.startsWith(mm)) c[catOf(e.category).id]++; });
    return c;
  });
  const totals = data.map(c => Object.values(c).reduce((a, b) => a + b, 0));
  const W = Math.max(host.clientWidth, 280), H = 250, P = { l: 34, r: 8, t: 22, b: 28 };
  const iw = W - P.l - P.r, ih = H - P.t - P.b;
  const sc = niceScale(Math.max(...totals, 4));
  const band = iw / months.length, bw = Math.min(28, band * 0.5);
  const Y = v => P.t + ih - v / sc.max * ih;
  let g = '';
  for (let v = 0; v <= sc.max; v += sc.step) {
    g += `<line class="${v === 0 ? 'axis-line' : 'grid-line'}" x1="${P.l}" x2="${W - P.r}" y1="${Y(v)}" y2="${Y(v)}"/>`;
    g += `<text class="tick" x="${P.l - 8}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`;
  }
  months.forEach((mm, i) => {
    const x = P.l + band * i + (band - bw) / 2;
    let y = Y(0);
    const present = CATS.filter(c => data[i][c.id] > 0);
    present.forEach((c, j) => {
      const v = data[i][c.id], h = v / sc.max * ih, isTop = j === present.length - 1;
      const gap = isTop ? 0 : 2;
      const segH = Math.max(h - gap, 1);
      const top = y - h + (isTop ? 0 : gap);
      const d = isTop ? roundTop(x, y - h, bw, h, 4) : `M${x},${y} V${top} H${x + bw} V${y} Z`;
      g += `<path class="seg" d="${d}" fill="${c.color}" data-m="${mm}" data-c="${c.id}" data-v="${v}" data-t="${totals[i]}"/>`;
      y -= h; void segH;
    });
    if (totals[i]) g += `<text class="val" x="${x + bw / 2}" y="${Y(totals[i]) - 7}" text-anchor="middle">${totals[i]}</text>`;
    g += `<text class="tick ${mm === m ? 'strong' : ''}" x="${x + bw / 2}" y="${H - 8}" text-anchor="middle">${monthShort(mm)}</text>`;
  });
  host.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Completed activities per month by category">${g}</svg>`;
  $$('.seg', host).forEach(seg => {
    seg.addEventListener('pointermove', ev => {
      host.classList.add('hovering'); $$('.seg.on', host).forEach(s => s.classList.remove('on')); seg.classList.add('on');
      const c = CAT[seg.dataset.c];
      showTip(`<h5>${monthLong(seg.dataset.m)}</h5>
        <div class="row"><span><i style="background:${c.color}"></i>${esc(c.name)}</span><b>${seg.dataset.v}</b></div>
        <div class="row"><span>Month total</span><b>${seg.dataset.t}</b></div>`, ev.clientX, ev.clientY);
    });
    seg.addEventListener('pointerleave', () => { host.classList.remove('hovering'); seg.classList.remove('on'); hideTip(); });
  });
  const used = CATS.filter(c => data.some(d => d[c.id] > 0));
  return used;
}

function sparkline(vals) {
  const W = 96, H = 30, max = Math.max(...vals, 1), n = vals.length;
  const X = i => 3 + i * (W - 6) / (n - 1), Y = v => H - 4 - v / max * (H - 8);
  const pts = vals.map((v, i) => `${X(i)},${Y(v)}`).join(' L');
  return `<svg class="spark" viewBox="0 0 ${W} ${H}" aria-hidden="true">
    <path d="M${pts}" fill="none" stroke="var(--axis)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="${X(n - 1)}" cy="${Y(vals[n - 1])}" r="3.5" fill="var(--accent)" stroke="var(--surface)" stroke-width="2"/></svg>`;
}

function heatmap(m, s) {
  const { y, m: mo } = parseYM(m);
  const lead = (new Date(y, mo - 1, 1).getDay() + 6) % 7;
  const N = daysIn(m), t = today();
  const byDay = {};
  s.es.forEach(e => { (byDay[e.date] = byDay[e.date] || []).push(e); });
  const lvl = n => n === 0 ? 0 : n === 1 ? 1 : n === 2 ? 2 : n <= 4 ? 3 : 4;
  let h = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => `<div class="dow">${d[0]}</div>`).join('');
  for (let i = 0; i < lead; i++) h += '<div class="day blank"></div>';
  for (let d = 1; d <= N; d++) {
    const date = `${m}-${pad(d)}`, n = (byDay[date] || []).length;
    h += `<div class="day l${lvl(n)} ${date === t ? 'today' : ''}" data-date="${date}" data-n="${n}">${d}</div>`;
  }
  return { html: `<div class="cal">${h}</div>`, byDay };
}

// ---------------------------------------------------------------- shared fragments
const catIco = c => `<span class="cat-ico" style="--cc:${c.color}">${icon(c.icon)}</span>`;
const statusBadge = st => `<span class="badge ${st}">${icon(STATUS[st].icon)}${STATUS[st].label}</span>`;
function entryRow(e, { notes = false } = {}) {
  const c = catOf(e.category);
  return `<div class="row-item" data-entry="${esc(e.id)}" tabindex="0">
    ${catIco(c)}
    <div class="row-main"><b>${esc(e.title)}</b>
      <div class="row-meta"><span>${esc(c.short)}</span>${e.site ? `<span>${icon('pin', 'sm')}${esc(e.site)}</span>` : ''}<span>${fmtDate(e.date)}</span>${e.driverId && driverById(e.driverId) ? `<span>${icon('users', 'sm')}${esc(driverById(e.driverId).name)}</span>` : ''}
      ${num(e.people) ? `<span>${icon('users', 'sm')}${fmtN(num(e.people))}</span>` : ''}${num(e.findings) ? `<span>${icon('alert', 'sm')}${plural(num(e.findings), 'finding')}</span>` : ''}</div>
      ${notes && e.notes ? `<div class="row-notes">${icon('note', 'sm')} ${esc(e.notes)}</div>` : ''}
    </div>
    <div class="row-side">${e.priority === 'high' ? '<span class="badge high">High</span>' : ''}${statusBadge(e.status)}<span class="hours">${num(e.hours) ? fmtN(num(e.hours)) + ' h' : ''}</span></div>
  </div>`;
}
function wireEntryRows(root) {
  $$('[data-entry]', root).forEach(r => {
    const open = () => entryForm(state.entries.find(e => e.id === r.dataset.entry));
    r.onclick = open; r.onkeydown = e => { if (e.key === 'Enter') open(); };
  });
}
function deltaHtml(a, b, label) {
  const d = Math.round((a - b) * 10) / 10;
  if (d === 0) return `<span class="delta">— <span>same as ${label}</span></span>`;
  return `<span class="delta ${d > 0 ? 'up' : 'down'}">${d > 0 ? '▲' : '▼'} ${fmtN(Math.abs(d))} <span>vs ${label}</span></span>`;
}
const avatar = name => `<span class="avatar">${esc(initials(name))}</span>`;
function empty(ic, title, text, actions = '') {
  return `<div class="empty"><div class="em-ico">${icon(ic, 'lg')}</div><h3>${esc(title)}</h3><p>${esc(text)}</p><div class="actions">${actions}</div></div>`;
}

// ---------------------------------------------------------------- views
const ROUTES = {
  dashboard: { title: 'Dashboard', icon: 'dashboard', sub: () => `Your safety work for ${monthLong(cur)}` },
  hiring: { title: 'Hiring', icon: 'userPlus', sub: () => 'Driver onboarding, documents and status' },
  insurance: { title: 'Insurance', icon: 'shield', sub: () => 'Insurance status of every driver' },
  companies: { title: 'Companies', icon: 'building', sub: () => 'Companies and the drivers assigned to them', noMonth: true },
  driver: { title: 'Driver', icon: 'users', hidden: true, noMonth: true, sub: () => { const d = driverById(routeParam()); return d ? [DRIVER_TYPES[d.type].label, companyOf(d)?.name].filter(Boolean).join(' · ') : ''; } },
  log: { title: 'Activity log', icon: 'list', sub: () => `Everything you did in ${monthLong(cur)}` },
  goals: { title: 'Goals', icon: 'target', sub: () => `Monthly targets for ${monthLong(cur)}` },
  report: { title: 'Monthly report', icon: 'report', sub: () => `Summary for ${monthLong(cur)} — ready to print` },
  settings: { title: 'Settings', icon: 'settings', sub: () => 'Profile, security and backups', noMonth: true },
};
const isDriverRoute = r => r === 'hiring' || r === 'insurance';
const hashParts = () => location.hash.replace(/^#\/?/, '').split('?')[0].split('/');
const route = () => { const r = hashParts()[0]; return ROUTES[r] ? r : 'dashboard'; };
const routeParam = () => decodeURIComponent(hashParts()[1] || '');
function onAdd() {
  const r = route();
  if (r === 'companies') companyForm();
  else if (r === 'driver') entryForm(null, { driverId: routeParam() });
  else if (isDriverRoute(r)) driverForm();
  else entryForm();
}

function renderNav() {
  const r = route();
  const counts = { log: monthEntries(cur).length || '', hiring: activeDrivers().filter(d => d.stage !== 'hired').length || '', insurance: activeDrivers().filter(d => d.insurance.status !== 'insured').length || '', companies: state.companies.length || '' };
  $('#nav').innerHTML = Object.entries(ROUTES).filter(([, v]) => !v.hidden).map(([k, v]) =>
    `<a href="#/${k}" class="${k === r ? 'active' : ''}">${icon(v.icon)}<span>${v.title}</span>${counts[k] ? `<span class="count">${counts[k]}</span>` : ''}</a>`).join('');
  const p = state.profile;
  $('#me').innerHTML = `${avatar(p.name || 'Safety')}<div class="me-text"><b>${esc(p.name || 'Safety Specialist')}</b><small>${esc(p.name ? p.position : 'Set your name in Settings')}</small></div>`;
}

function render() {
  if (!state) return;
  hideTip();
  const r = route(), def = ROUTES[r];
  renderNav();
  $('#pageTitle').textContent = r === 'driver' ? (driverById(routeParam())?.name || 'Driver') : def.title;
  $('#pageSub').textContent = def.sub();
  $('#monthSwitch').hidden = !!def.noMonth;
  $('#mLabel').textContent = monthLong(cur);
  $('#addBtn').innerHTML = icon('plus') + `<span class="lbl">${r === 'companies' ? 'Add company' : isDriverRoute(r) ? 'Add driver' : 'Log activity'}</span>`;
  document.title = `${$('#pageTitle').textContent} · Safety Progress`;
  const v = $('#view');
  v.style.animation = 'none'; void v.offsetWidth; v.style.animation = '';
  ({ dashboard: viewDashboard, hiring: viewHiring, insurance: viewInsurance, companies: viewCompanies, driver: viewDriver, log: viewLog, goals: viewGoals, report: viewReport, settings: viewSettings })[r](v);
}

// ---------- Dashboard
function viewDashboard(v) {
  if (!state.entries.length && !state.drivers.length) {
    v.innerHTML = `<div class="card welcome">
      <div class="em-ico" style="width:64px;height:64px;margin:0 auto 18px;border-radius:18px;display:grid;place-items:center;background:var(--accent-soft);color:var(--accent)">${icon('shield', 'lg')}</div>
      <h2>Welcome to Safety Progress</h2>
      <p>Log what you do every day, track driver hiring, set monthly targets, and watch your progress turn into charts and a printable monthly report.</p>
      <div class="empty actions" style="padding:0">
        <button class="btn primary" data-act="add">${icon('plus')}Log first activity</button>
        <button class="btn ghost" data-act="driver">${icon('userPlus')}Add a driver</button>
        <button class="btn ghost" data-act="demo">${icon('spark')}Explore with demo data</button>
      </div>
      <div class="feature-row">
        <div class="feature">${icon('list')}<b>Activity log</b><span>Inspections, trainings, audits, incidents — each with notes.</span></div>
        <div class="feature">${icon('userPlus')}<b>Driver hiring</b><span>CDL, med card, Clearinghouse, MVR, PSP, drug test, application, contract.</span></div>
        <div class="feature">${icon('trend')}<b>Progress charts</b><span>Monthly score, pace vs target, trends and a print-ready report.</span></div>
      </div></div>`;
    $('[data-act=add]', v).onclick = () => entryForm();
    $('[data-act=driver]', v).onclick = () => driverForm();
    $('[data-act=demo]', v).onclick = loadDemo;
    return;
  }

  const s = stats(cur), p = stats(addMonths(cur, -1)), pl = monthShort(addMonths(cur, -1));
  const hist = Array.from({ length: 6 }, (_, i) => stats(addMonths(cur, i - 5)));
  const score = Math.round(s.score);
  const grade = s.basis === 'none' ? ['No data yet', 'var(--planned)'] : score >= 90 ? ['Excellent', 'var(--good)'] : score >= 70 ? ['On track', 'var(--c1)'] : score >= 40 ? ['Needs attention', 'var(--warning)'] : ['Behind', 'var(--critical)'];
  const basisText = s.basis === 'goals' ? `Average achievement of ${plural(s.targets.length, 'monthly goal')} · ${s.met} met`
    : s.basis === 'completion' ? 'Share of logged activities completed — set goals for a sharper score' : 'Log activities to start measuring progress';

  const segs = s.total ? [['done', s.doneCount, 'Completed'], ['progress', s.progress, 'In progress'], ['planned', s.planned, 'Planned']]
    .filter(x => x[1] > 0).map(([k, n, l]) => {
      const share = n / s.total * 100;
      return `<div class="s-${k}" style="flex:${n}" title="${l}: ${n} (${pct(share)})">${share >= 14 ? pct(share) : ''}</div>`;
    }).join('') : '<div class="s-empty">No activities logged this month</div>';

  const kpis = [
    { label: 'Completed activities', icon: 'check', val: s.doneCount, prev: p.doneCount, h: hist.map(x => x.doneCount), suffix: s.total ? `of ${s.total}` : '' },
    { label: 'Hours on safety work', icon: 'clock', val: s.hours, prev: p.hours, h: hist.map(x => x.hours), suffix: 'h' },
    { label: 'People trained / reached', icon: 'users', val: s.people, prev: p.people, h: hist.map(x => x.people) },
    { label: 'Drivers hired', icon: 'userPlus', val: s.hires, prev: p.hires, h: hist.map(x => x.hires) },
  ];

  const goalCats = CATS.filter(c => num(s.goals[c.id]) > 0 || s.byCat[c.id].count > 0);
  const goalRows = goalCats.map(c => {
    const b = s.byCat[c.id], t = num(s.goals[c.id]);
    const ratio = t ? Math.min(b.done / t, 1) * 100 : 0, met = t && b.done >= t;
    return `<div class="goal-row">${catIco(c)}<div>
      <div class="g-top"><b>${esc(c.short)}</b><span class="${met ? 'met' : ''}">${met ? icon('check', 'sm') : ''}${b.done}${t ? ` / ${t}` : ' done · no target'}</span></div>
      ${t ? `<div class="meter ${met ? 'good' : ''}"><span style="width:${ratio}%"></span></div>` : ''}</div></div>`;
  }).join('');
  const hireT = num(s.goals.hires);
  const hireRow = hireT ? `<div class="goal-row"><span class="cat-ico" style="--cc:var(--good)">${icon('userPlus')}</span><div>
      <div class="g-top"><b>Drivers hired</b><span class="${s.hires >= hireT ? 'met' : ''}">${s.hires >= hireT ? icon('check', 'sm') : ''}${s.hires} / ${hireT}</span></div>
      <div class="meter ${s.hires >= hireT ? 'good' : ''}"><span style="width:${Math.min(s.hires / hireT, 1) * 100}%"></span></div></div></div>` : '';

  const recent = [...s.es].sort((a, b) => b.date.localeCompare(a.date) || (b.createdAt || '').localeCompare(a.createdAt || '')).slice(0, 6);
  const hm = heatmap(cur, s);

  // hiring snapshot
  const act = activeDrivers();
  const pipeline = act.filter(d => d.stage !== 'hired');
  const alerts = state.drivers.flatMap(d => expiryAlerts(d).map(a => ({ ...a, d }))).sort((a, b) => a.left - b.left);
  const avgDocs = pipeline.length ? pipeline.reduce((a, d) => a + docProgress(d).pct, 0) / pipeline.length : 0;

  v.innerHTML = `<div class="grid">
    <section class="card hero s4">
      <div class="eyebrow">Monthly progress score</div>
      <div class="hero-figure"><b>${score}<small>%</small></b><span class="grade"><i style="background:${grade[1]}"></i>${grade[0]}</span></div>
      <p class="hero-caption">${esc(basisText)}</p>
      <div class="meter ${score >= 100 ? 'good' : ''}"><span style="width:${Math.min(score, 100)}%"></span></div>
      <div style="margin-top:6px">
        <div class="card-head" style="margin-bottom:8px"><div><h3 style="font-size:13px">Activity status</h3></div><span class="muted-note">${plural(s.total, 'activity', 'activities')}</span></div>
        <div class="segbar" role="img" aria-label="Completed ${s.doneCount}, in progress ${s.progress}, planned ${s.planned}">${segs}</div>
        <div class="legend" style="margin-top:10px">
          <span><i style="background:var(--good)"></i>Completed ${s.doneCount}</span>
          <span><i style="background:var(--warning)"></i>In progress ${s.progress}</span>
          <span><i style="background:var(--planned)"></i>Planned ${s.planned}</span></div>
      </div>
    </section>

    <section class="kpis s8">${kpis.map(k => `
      <div class="card kpi">
        <div class="kpi-top"><span class="kpi-label"><span class="chip-ico">${icon(k.icon, 'sm')}</span>${k.label}</span></div>
        <div class="kpi-value">${fmtN(k.val)}${k.suffix ? `<small>${k.suffix}</small>` : ''}</div>
        <div class="kpi-foot">${deltaHtml(k.val, k.prev, pl)}${sparkline(k.h)}</div>
      </div>`).join('')}
    </section>

    <section class="card s8">
      <div class="card-head"><div><h3>Progress vs. monthly target</h3><p>Cumulative completed activities${s.totalTarget ? ' against the pace needed to hit your goals' : ''}</p></div>
        ${s.totalTarget ? `<div class="legend"><span><i class="line" style="background:var(--accent)"></i>Completed</span><span><i class="line" style="background:var(--muted)"></i>Target pace</span></div>` : `<a class="link" href="#/goals">Set goals →</a>`}</div>
      <div class="chart" id="burnup"></div>
    </section>

    <section class="card s4">
      <div class="card-head"><div><h3>Activity calendar</h3><p>Activities logged per day</p></div></div>
      ${hm.html}
      <div class="cal-legend">Less <i style="background:var(--h0)"></i><i style="background:var(--h1)"></i><i style="background:var(--h2)"></i><i style="background:var(--h3)"></i><i style="background:var(--h4)"></i> More</div>
    </section>

    <section class="card s5">
      <div class="card-head"><div><h3>Goals by category</h3><p>Completed vs. target this month</p></div><a class="link" href="#/goals">Edit goals →</a></div>
      ${goalRows || hireRow ? `<div class="goal-list">${goalRows}${hireRow}</div>` : `<p class="muted-note">No goals or activities this month yet.</p>`}
    </section>

    <section class="card s7">
      <div class="card-head"><div><h3>6-month trend</h3><p>Completed activities per month, by category</p></div></div>
      <div class="legend" id="stackLegend" style="margin-bottom:10px"></div>
      <div class="chart" id="stack"></div>
    </section>

    <section class="card s5">
      <div class="card-head"><div><h3>Driver hiring</h3><p>Pipeline and document alerts</p></div><a class="link" href="#/hiring">Open hiring →</a></div>
      <div class="kpis" style="gap:10px;margin-bottom:14px">
        <div class="mini"><b>${pipeline.length}</b><span>in pipeline</span></div>
        <div class="mini"><b>${state.drivers.filter(d => d.stage === 'hired').length}</b><span>active hired</span></div>
        <div class="mini"><b>${pct(avgDocs)}</b><span>docs complete (pipeline)</span></div>
        <div class="mini"><b>${act.filter(d => d.insurance.status === 'insured').length}<small> / ${act.length}</small></b><span>insured (active)</span></div>
      </div>
      ${alerts.length ? `<div class="alert-list">${alerts.slice(0, 4).map(a => `<button class="alert-item ${a.level}" data-driver="${esc(a.d.id)}">${icon('alert', 'sm')}<span><b>${esc(a.d.name)}</b> — ${esc(a.text)}</span></button>`).join('')}</div>`
        : `<p class="muted-note" style="margin:0">${icon('check', 'sm')} No CDL or med card expiring in the next 30 days.</p>`}
    </section>

    <section class="card s7">
      <div class="card-head"><div><h3>Recent activity</h3><p>Latest entries this month</p></div><a class="link" href="#/log">View all →</a></div>
      ${recent.length ? `<div class="rows">${recent.map(e => entryRow(e)).join('')}</div>` : empty('list', 'Nothing logged this month', 'Use “Log activity” to record what you did.')}
    </section>
  </div>`;

  renderBurnup($('#burnup', v), s);
  const used = renderStack($('#stack', v), cur);
  $('#stackLegend', v).innerHTML = used.map(c => `<span><i style="background:${c.color}"></i>${esc(c.short)}</span>`).join('');
  wireEntryRows(v);
  $$('[data-driver]', v).forEach(b => b.onclick = () => openDriver(b.dataset.driver));
  $$('.cal .day[data-date]', v).forEach(c => {
    c.addEventListener('pointermove', ev => {
      const list = hm.byDay[c.dataset.date] || [];
      showTip(`<h5>${fmtDay(c.dataset.date)}</h5><div class="row"><span>Activities</span><b>${list.length}</b></div>${list.length ? `<ul>${list.slice(0, 4).map(e => `<li>${esc(e.title)}</li>`).join('')}${list.length > 4 ? `<li>+${list.length - 4} more</li>` : ''}</ul>` : ''}`, ev.clientX, ev.clientY);
    });
    c.addEventListener('pointerleave', hideTip);
    c.onclick = () => { logFilter.q = ''; logFilter.day = c.dataset.date; location.hash = '#/log'; };
  });
}

// ---------- Hiring
const hireFilter = { q: '', stage: 'active', type: 'all' };
function viewHiring(v) {
  const ds = state.drivers;
  const act = activeDrivers();
  const pipeline = act.filter(d => d.stage !== 'hired');
  const alerts = ds.flatMap(d => expiryAlerts(d));
  const avgDocs = pipeline.length ? pipeline.reduce((a, d) => a + docProgress(d).pct, 0) / pipeline.length : 0;
  const appliedM = ds.filter(d => d.applied && d.applied.startsWith(cur)).length;
  const hiredM = hiresIn(cur).length;

  const stageCounts = Object.fromEntries(Object.keys(STAGES).map(k => [k, ds.filter(d => d.stage === k).length]));
  const segTotal = ds.length;
  const stageSeg = segTotal ? Object.entries(STAGES).filter(([k]) => stageCounts[k]).map(([k, st]) => {
    const share = stageCounts[k] / segTotal * 100;
    const dark = k === 'onboarding';
    return `<div style="flex:${stageCounts[k]};background:${st.color};color:${dark ? '#0b0b0b' : '#fff'}" title="${st.label}: ${stageCounts[k]}">${share >= 12 ? stageCounts[k] : ''}</div>`;
  }).join('') : '<div class="s-empty">No drivers yet</div>';
  const typeCounts = Object.entries(DRIVER_TYPES).map(([k, t]) => [t.label, act.filter(d => d.type === k).length]);

  // doc completion across drivers in pipeline + hired
  const base = act;
  const docBars = DOCS.map(k => {
    const req = base.filter(d => d.docs[k.id].status !== 'na');
    const done = req.filter(d => d.docs[k.id].status === 'done').length;
    const issue = req.filter(d => d.docs[k.id].status === 'issue').length;
    return { k, done, issue, total: req.length, pct: req.length ? done / req.length * 100 : 0 };
  });

  const q = hireFilter.q.toLowerCase();
  const list = ds.filter(d => {
    if (hireFilter.stage === 'active' && !['applicant', 'onboarding', 'hired'].includes(d.stage)) return false;
    if (hireFilter.stage !== 'active' && hireFilter.stage !== 'all' && d.stage !== hireFilter.stage) return false;
    if (hireFilter.type !== 'all' && d.type !== hireFilter.type) return false;
    if (q && ![d.name, d.phone, d.email, d.unit, d.notes].join(' ').toLowerCase().includes(q)) return false;
    return true;
  }).sort((a, b) => Object.keys(STAGES).indexOf(a.stage) - Object.keys(STAGES).indexOf(b.stage) || (b.applied || '').localeCompare(a.applied || ''));

  v.innerHTML = `<div class="grid">
    ${[
      ['Applications this month', appliedM, 'userPlus', monthLong(cur)],
      ['Hired this month', hiredM, 'check', num((state.goals[cur] || {}).hires) ? `target ${num(state.goals[cur].hires)}` : 'no target set'],
      ['Avg. document completion', pct(avgDocs), 'folder', `${plural(pipeline.length, 'driver')} in pipeline`],
      ['CDL / med card alerts', alerts.length, 'alert', 'expired or due in 30 days'],
    ].map(([l, val, ic, sub]) => `<div class="card kpi s3"><div class="kpi-top"><span class="kpi-label"><span class="chip-ico">${icon(ic, 'sm')}</span>${l}</span></div><div class="kpi-value">${val}</div><span class="delta"><span>${esc(sub)}</span></span></div>`).join('')}

    <section class="card s8">
      <div class="card-head"><div><h3>Document completion</h3><p>Share of active drivers (applicants, onboarding, hired) with each document done</p></div></div>
      <div class="hbars">${docBars.map(b => `
        <div class="hbar" data-doc="${b.k.id}">
          <span class="hb-label">${esc(b.k.name)}</span>
          <div class="hb-track"><span style="width:${b.pct}%"></span></div>
          <span class="hb-val">${b.total ? pct(b.pct) : '—'}</span>
        </div>`).join('')}</div>
    </section>

    <section class="card s4">
      <div class="card-head"><div><h3>Pipeline</h3><p>All drivers by hiring stage</p></div></div>
      <div class="segbar">${stageSeg}</div>
      <div class="legend" style="margin-top:10px">${Object.entries(STAGES).map(([k, st]) => `<span><i style="background:${st.color}"></i>${st.label} ${stageCounts[k]}</span>`).join('')}</div>
      <div class="card-head" style="margin:20px 0 8px"><div><h3 style="font-size:13px">Driver type (active)</h3></div></div>
      <div class="type-split">${typeCounts.map(([l, n]) => `<div><b>${n}</b><span>${l}</span></div>`).join('')}</div>
    </section>
  </div>

  <div class="toolbar" style="margin-top:20px">
    <div class="search">${icon('search')}<input id="hq" placeholder="Search drivers, phone, unit, notes…" value="${esc(hireFilter.q)}"></div>
    <div class="seg-ctl" id="hstage">${[['active', 'Active'], ['applicant', 'Applicants'], ['onboarding', 'Onboarding'], ['hired', 'Hired'], ['rejected', 'Not hired'], ['inactive', 'Inactive'], ['all', 'All']]
      .map(([k, l]) => `<label><input type="radio" name="hst" value="${k}" ${hireFilter.stage === k ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div>
    <select class="select" id="htype"><option value="all">All types</option>${Object.entries(DRIVER_TYPES).map(([k, t]) => `<option value="${k}" ${hireFilter.type === k ? 'selected' : ''}>${t.label}</option>`).join('')}</select>
  </div>

  ${list.length ? `<div class="driver-grid">${list.map(driverCard).join('')}</div>`
    : `<div class="card">${ds.length ? empty('search', 'No drivers match', 'Try a different stage, type or search.') : empty('userPlus', 'No drivers yet', 'Add an applicant to start tracking CDL, med card, Clearinghouse, MVR, PSP, drug test, application and contract.', `<button class="btn primary" id="addDrv">${icon('plus')}Add driver</button>`)}</div>`}`;

  $('#hq', v).oninput = debounce(e => { hireFilter.q = e.target.value; render(); setTimeout(() => { const i = $('#hq'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }); }, 200);
  $$('#hstage input', v).forEach(r => r.onchange = () => { hireFilter.stage = r.value; render(); });
  $('#htype', v).onchange = e => { hireFilter.type = e.target.value; render(); };
  const ad = $('#addDrv', v); if (ad) ad.onclick = () => driverForm();
  $$('[data-driver-card]', v).forEach(c => {
    const open = () => openDriver(c.dataset.driverCard);
    c.onclick = e => { if (!e.target.closest('[data-qs]')) open(); };
    c.onkeydown = e => { if (e.key === 'Enter' && e.target === c) open(); };
  });
  wireQuickSelects(v);
  $$('.hbar', v).forEach(b => {
    const db = docBars.find(x => x.k.id === b.dataset.doc);
    b.addEventListener('pointermove', ev => showTip(`<h5>${esc(db.k.full)}</h5><div class="row"><span><i style="background:var(--accent)"></i>Done</span><b>${db.done} / ${db.total}</b></div>${db.issue ? `<div class="row"><span>With issue</span><b>${db.issue}</b></div>` : ''}`, ev.clientX, ev.clientY));
    b.addEventListener('pointerleave', hideTip);
  });
}

function wireQuickSelects(v) {
  $$('[data-qs]', v).forEach(sel => {
    sel.onclick = e => e.stopPropagation();
    sel.onchange = () => {
      const d = driverById(sel.dataset.qs);
      let label;
      if (sel.name === 'stage') { d.stage = sel.value; if (d.stage === 'hired' && !d.hired) d.hired = today(); label = STAGES[d.stage].label; }
      else if (sel.name === 'company') { d.companyId = sel.value; label = companyOf(d)?.name || 'No company'; }
      else { d.type = sel.value; label = DRIVER_TYPES[d.type].label; }
      save(); toast(`${d.name}: ${label}`); const y = scrollY; render(); scrollTo(0, y);
    };
  });
}
const companySelect = d => `<label class="pill-select plain"><select data-qs="${esc(d.id)}" name="company" aria-label="Company"><option value="">No company</option>${[...state.companies].sort((a, b) => a.name.localeCompare(b.name)).map(c => `<option value="${esc(c.id)}" ${d.companyId === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></label>`;

function driverCard(d) {
  const p = docProgress(d), al = expiryAlerts(d);
  return `<article class="card driver-card" data-driver-card="${esc(d.id)}" tabindex="0">
    <div class="dc-top">${avatar(d.name)}
      <div class="dc-name"><b>${esc(d.name || 'Unnamed driver')}</b>
        <small>${[companyOf(d) ? esc(companyOf(d).name) : '', d.unit ? 'Unit ' + esc(d.unit) : '', d.phone ? esc(d.phone) : '', d.applied ? 'Applied ' + fmtDate(d.applied) : ''].filter(Boolean).join(' · ')}</small></div>
    </div>
    <div class="dc-selects">
      <label class="pill-select" style="--pc:${STAGES[d.stage].color}"><i></i><select data-qs="${esc(d.id)}" name="stage" aria-label="Hiring stage">${Object.entries(STAGES).map(([k, s]) => `<option value="${k}" ${d.stage === k ? 'selected' : ''}>${s.label}</option>`).join('')}</select></label>
      <label class="pill-select plain"><select data-qs="${esc(d.id)}" name="type" aria-label="Driver type">${Object.entries(DRIVER_TYPES).map(([k, t]) => `<option value="${k}" ${d.type === k ? 'selected' : ''}>${t.label}</option>`).join('')}</select></label>
    </div>
    <div class="ins-line"><span class="ins-badge ${d.insurance.status}">${icon(INS[d.insurance.status].icon, 'sm')}${INS[d.insurance.status].label}</span></div>
    <div>
      <div class="g-top dc-prog"><span>Documents</span><b>${p.done} / ${p.total}</b></div>
      <div class="meter ${p.done === p.total ? 'good' : ''}"><span style="width:${p.pct}%"></span></div>
    </div>
    <div class="doc-chips">${DOCS.map(k => { const s = d.docs[k.id].status; return `<span class="doc-chip ${s}" title="${esc(k.full)}: ${DOC_STATUS[s].label}${d.docs[k.id].note ? ' — ' + esc(d.docs[k.id].note) : ''}">${icon(DOC_STATUS[s].icon, 'sm')}${esc(k.name)}</span>`; }).join('')}</div>
    ${al.map(a => `<div class="alert-item ${a.level}">${icon('alert', 'sm')}<span>${esc(a.text)}</span></div>`).join('')}
    ${d.notes ? `<div class="row-notes" style="-webkit-line-clamp:2">${icon('note', 'sm')} ${esc(d.notes)}</div>` : ''}
  </article>`;
}

function driverForm(existing) {
  const isNew = !existing;
  const d = normDriver(existing ? JSON.parse(JSON.stringify(existing)) : {});
  const docRow = k => {
    const doc = d.docs[k.id];
    return `<div class="doc-row" data-doc="${k.id}">
      <div class="doc-head">
        <div class="doc-name"><b>${esc(k.name)}</b><small>${esc(k.full)}</small></div>
        <div class="seg-ctl doc-seg">${Object.entries(DOC_STATUS).map(([s, st]) =>
          `<label><input type="radio" name="doc-${k.id}" value="${s}" ${doc.status === s ? 'checked' : ''}><span class="ds-${s}">${icon(st.icon, 'sm')}${st.label}</span></label>`).join('')}</div>
      </div>
      <div class="doc-extra">
        <label class="doc-date"><span>${esc(k.date)}</span><input class="input" type="date" name="date-${k.id}" value="${esc(doc.date)}"></label>
        <label class="doc-note"><span>Note</span><textarea class="input" data-grow rows="1" name="note-${k.id}" placeholder="Add a note about ${esc(k.name)}…">${esc(doc.note)}</textarea></label>
      </div>
    </div>`;
  };
  openModal(`<form id="drvForm" novalidate>
    <div class="modal-head"><h2>${isNew ? 'Add driver' : 'Driver file'}</h2><button type="button" class="icon-btn bare" data-close aria-label="Close">${icon('x')}</button></div>
    <div class="modal-body">
      <div class="form-grid">
        <label class="f span-2"><span>Full name</span><input class="input" name="name" required maxlength="120" value="${esc(d.name)}" placeholder="e.g. John Carter"></label>
        <label class="f"><span>Phone</span><input class="input" name="phone" maxlength="40" value="${esc(d.phone)}"></label>
        <label class="f"><span>Email</span><input class="input" name="email" type="email" maxlength="120" value="${esc(d.email)}"></label>
        <label class="f"><span>Truck / unit #</span><input class="input" name="unit" maxlength="40" value="${esc(d.unit)}"></label>
        <label class="f"><span>Application date</span><input class="input" type="date" name="applied" value="${esc(d.applied)}"></label>
        <div class="f span-2"><span>Driver type</span><div class="seg-ctl wrap">${Object.entries(DRIVER_TYPES).map(([k, t]) => `<label><input type="radio" name="type" value="${k}" ${d.type === k ? 'checked' : ''}><span>${t.label}</span></label>`).join('')}</div></div>
        <div class="f span-2"><span>Hiring status</span><div class="seg-ctl wrap">${Object.entries(STAGES).map(([k, s]) => `<label><input type="radio" name="stage" value="${k}" ${d.stage === k ? 'checked' : ''}><span><i class="stage-dot" style="background:${s.color}"></i>${s.label}</span></label>`).join('')}</div></div>
        <label class="f"><span>Company</span><select class="select" name="companyId" style="width:100%"><option value="">No company</option>${[...state.companies].sort((a, b) => a.name.localeCompare(b.name)).map(c => `<option value="${esc(c.id)}" ${d.companyId === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></label>
        <label class="f" id="hiredWrap"><span>Hire date</span><input class="input" type="date" name="hired" value="${esc(d.hired)}"></label>
      </div>
      <div class="section-title"><h3>Hiring documents</h3><span class="muted-note" id="docCount"></span></div>
      <div class="doc-list">${DOCS.map(docRow).join('')}</div>
      <div class="section-title"><h3>Insurance</h3></div>
      <div class="doc-row">
        <div class="doc-head"><div class="doc-name"><b>Insurance status</b><small>Also shown on the Insurance page</small></div>
          <div class="seg-ctl doc-seg">${Object.entries(INS).map(([k, x]) => `<label><input type="radio" name="ins" value="${k}" ${d.insurance.status === k ? 'checked' : ''}><span class="is-${k}">${icon(x.icon, 'sm')}${x.short}</span></label>`).join('')}</div></div>
        <div class="doc-extra three">
          <label class="doc-date"><span>Policy / certificate #</span><input class="input" name="insPolicy" maxlength="60" value="${esc(d.insurance.policy)}"></label>
          <label class="doc-date"><span>Date</span><input class="input" type="date" name="insDate" value="${esc(d.insurance.date)}"></label>
          <label class="doc-note"><span>Note</span><textarea class="input" data-grow rows="1" name="insNote" placeholder="Insurance note…">${esc(d.insurance.note)}</textarea></label>
        </div>
      </div>
      <label class="f" style="margin-top:18px"><span>Driver notes</span><textarea class="input" data-grow name="notes" rows="3" placeholder="General notes about this driver — interview, references, conditions…">${esc(d.notes)}</textarea></label>
    </div>
    <div class="modal-foot">
      ${isNew ? '' : `<button type="button" class="btn ghost danger" id="delDrv">${icon('trash')}Delete</button>`}
      <span class="spacer"></span>
      <button type="button" class="btn ghost" data-close>Cancel</button>
      <button class="btn primary" type="submit">${icon('check')}Save driver</button>
    </div></form>`, {
    size: 'lg',
    onMount(bd, close) {
      const f = $('#drvForm', bd);
      wireAutoGrow(bd);
      const sync = () => {
        const stage = f.stage.value;
        $('#hiredWrap', bd).style.visibility = stage === 'hired' || stage === 'inactive' ? 'visible' : 'hidden';
        let done = 0, total = 0;
        DOCS.forEach(k => { const s = f[`doc-${k.id}`].value; if (s !== 'na') total++; if (s === 'done') done++; });
        $('#docCount', bd).textContent = `${done} of ${total} complete`;
      };
      f.addEventListener('change', e => {
        if (e.target.name === 'stage' && e.target.value === 'hired' && !f.hired.value) f.hired.value = today();
        sync();
      });
      sync();
      f.onsubmit = ev => {
        ev.preventDefault();
        if (!f.name.value.trim()) { f.name.focus(); f.name.style.borderColor = 'var(--critical)'; return; }
        const out = {
          ...d, name: f.name.value.trim(), phone: f.phone.value.trim(), email: f.email.value.trim(), unit: f.unit.value.trim(),
          applied: f.applied.value, companyId: f.companyId.value, type: f.type.value, stage: f.stage.value, hired: f.hired.value, notes: f.notes.value.trim(),
          insurance: { status: f.ins.value, policy: f.insPolicy.value.trim(), date: f.insDate.value, note: f.insNote.value.trim() },
          docs: Object.fromEntries(DOCS.map(k => [k.id, { status: f[`doc-${k.id}`].value, date: f[`date-${k.id}`].value, note: f[`note-${k.id}`].value.trim() }])),
          updatedAt: new Date().toISOString(),
        };
        if (out.stage === 'hired' && !out.hired) out.hired = today();
        const i = state.drivers.findIndex(x => x.id === d.id);
        if (i > -1) state.drivers[i] = out; else state.drivers.push({ ...out, createdAt: new Date().toISOString() });
        save(); close(); toast(isNew ? 'Driver added' : 'Driver saved'); render();
      };
      const del = $('#delDrv', bd);
      if (del) del.onclick = async () => {
        if (await confirmDialog('Delete driver?', `“${d.name}” and all document notes will be removed.`)) {
          state.drivers = state.drivers.filter(x => x.id !== d.id); save(); close(); toast('Driver deleted');
          if (route() === 'driver') location.hash = '#/hiring'; else render();
        }
      };
    },
  });
}

// ---------- Insurance
const insFilter = { q: '', status: 'all', scope: 'active' };
function viewInsurance(v) {
  const base = insFilter.scope === 'active' ? activeDrivers() : state.drivers;
  const counts = Object.fromEntries(Object.keys(INS).map(k => [k, base.filter(d => d.insurance.status === k).length]));
  const hired = state.drivers.filter(d => d.stage === 'hired');
  const hiredUninsured = hired.filter(d => d.insurance.status !== 'insured');
  const total = base.length;
  const seg = total ? Object.entries(INS).filter(([k]) => counts[k]).map(([k, x]) => {
    const share = counts[k] / total * 100;
    return `<div style="flex:${counts[k]};background:${x.color};color:${k === 'checking' ? '#0b0b0b' : '#fff'}" title="${x.label}: ${counts[k]}">${share >= 10 ? pct(share) : ''}</div>`;
  }).join('') : '<div class="s-empty">No drivers yet</div>';

  const q = insFilter.q.toLowerCase();
  const order = { not: 0, checking: 1, insured: 2 };
  const list = base.filter(d => (insFilter.status === 'all' || d.insurance.status === insFilter.status)
    && (!q || [d.name, d.unit, d.phone, d.insurance.policy, d.insurance.note].join(' ').toLowerCase().includes(q)))
    .sort((a, b) => order[a.insurance.status] - order[b.insurance.status] || a.name.localeCompare(b.name));

  v.innerHTML = `<div class="grid">
    ${Object.entries(INS).map(([k, x]) => `<div class="card kpi s3"><div class="kpi-top"><span class="kpi-label"><span class="chip-ico" style="color:${x.color}">${icon(x.icon, 'sm')}</span>${x.label}</span></div><div class="kpi-value">${counts[k]}</div><span class="delta"><span>${total ? pct(counts[k] / total * 100) : '0%'} of ${insFilter.scope === 'active' ? 'active' : 'all'} drivers</span></span></div>`).join('')}
    <div class="card kpi s3 ${hiredUninsured.length ? 'warn-card' : ''}"><div class="kpi-top"><span class="kpi-label"><span class="chip-ico">${icon('alert', 'sm')}</span>Hired but not insured</span></div><div class="kpi-value">${hiredUninsured.length}</div><span class="delta"><span>${hiredUninsured.length ? 'should not be dispatched' : 'all hired drivers covered'}</span></span></div>
    <section class="card s12">
      <div class="card-head"><div><h3>Coverage</h3><p>Insurance status across ${insFilter.scope === 'active' ? 'active drivers (applicants, onboarding, hired)' : 'all drivers'}</p></div>
        <div class="legend">${Object.entries(INS).map(([k, x]) => `<span><i style="background:${x.color}"></i>${x.label} ${counts[k]}</span>`).join('')}</div></div>
      <div class="segbar">${seg}</div>
    </section>
  </div>
  <div class="toolbar" style="margin-top:20px">
    <div class="search">${icon('search')}<input id="iq" placeholder="Search driver, unit, policy, notes…" value="${esc(insFilter.q)}"></div>
    <div class="seg-ctl">${[['all', 'All'], ['not', 'Not insured'], ['checking', 'Checking'], ['insured', 'Insured']].map(([k, l]) => `<label><input type="radio" name="ist" value="${k}" ${insFilter.status === k ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div>
    <div class="seg-ctl">${[['active', 'Active drivers'], ['all', 'Everyone']].map(([k, l]) => `<label><input type="radio" name="isc" value="${k}" ${insFilter.scope === k ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div>
  </div>
  <div class="card">
    ${list.length ? `<div class="ins-list">${list.map(d => `
      <div class="ins-row" data-ins="${esc(d.id)}">
        <div class="ins-who">${avatar(d.name)}<div class="dc-name"><b><a href="#/driver/${esc(d.id)}" data-open="${esc(d.id)}">${esc(d.name)}</a></b>
          <small>${DRIVER_TYPES[d.type].label} · <span class="stage-txt"><i class="stage-dot" style="background:${STAGES[d.stage].color}"></i>${STAGES[d.stage].label}</span>${d.unit ? ' · Unit ' + esc(d.unit) : ''}</small></div></div>
        <div class="seg-ctl ins-seg">${Object.entries(INS).map(([k, x]) => `<label><input type="radio" name="ins-${esc(d.id)}" value="${k}" ${d.insurance.status === k ? 'checked' : ''}><span class="is-${k}">${icon(x.icon, 'sm')}${x.short}</span></label>`).join('')}</div>
        <div class="ins-fields">
          <input class="input" data-f="policy" placeholder="Policy #" maxlength="60" value="${esc(d.insurance.policy)}">
          <input class="input" type="date" data-f="date" value="${esc(d.insurance.date)}" title="Date added / checked">
        </div>
        <textarea class="input ins-note" data-f="note" data-grow rows="1" placeholder="Note…">${esc(d.insurance.note)}</textarea>
      </div>`).join('')}</div>`
      : state.drivers.length ? empty('search', 'No drivers match', 'Try another status or search.') : empty('shield', 'No drivers yet', 'Drivers you add on the Hiring page appear here automatically.', `<button class="btn primary" id="insAdd">${icon('plus')}Add driver</button>`)}
  </div>`;

  wireAutoGrow(v);
  $('#iq', v).oninput = debounce(e => { insFilter.q = e.target.value; render(); setTimeout(() => { const i = $('#iq'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }); }, 200);
  $$('input[name=ist]', v).forEach(r => r.onchange = () => { insFilter.status = r.value; render(); });
  $$('input[name=isc]', v).forEach(r => r.onchange = () => { insFilter.scope = r.value; render(); });
  const ia = $('#insAdd', v); if (ia) ia.onclick = () => driverForm();
  $$('[data-open]', v).forEach(a => a.onclick = e => { e.preventDefault(); openDriver(a.dataset.open); });
  $$('[data-ins]', v).forEach(row => {
    const d = state.drivers.find(x => x.id === row.dataset.ins);
    $$('.ins-seg input', row).forEach(r => r.onchange = () => {
      d.insurance.status = r.value;
      if (!d.insurance.date) d.insurance.date = today();
      save(); toast(`${d.name}: ${INS[r.value].label}`);
      const y = scrollY; render(); scrollTo(0, y);
    });
    $$('[data-f]', row).forEach(inp => {
      const commit = debounce(() => { d.insurance[inp.dataset.f] = inp.value.trim(); save(); renderNav(); }, 400);
      inp.addEventListener(inp.type === 'date' ? 'change' : 'input', commit);
    });
  });
}

// ---------- Companies
const coFilter = { q: '' };
function driverLine(d) {
  const right = d.stage === 'hired' && d.hired
    ? `<span class="dl-date"><b>Hired ${fmtDate(d.hired, { month: 'short', day: 'numeric', year: 'numeric' })}</b><small>${humanSince(d.hired)}</small></span>`
    : `<span class="dl-date"><b class="stage-txt"><i class="stage-dot" style="background:${STAGES[d.stage].color}"></i>${STAGES[d.stage].label}</b><small>${d.applied ? 'Applied ' + fmtDate(d.applied, { month: 'short', day: 'numeric', year: 'numeric' }) : ''}</small></span>`;
  return `<a class="driver-line" href="#/driver/${esc(d.id)}">${avatar(d.name)}
    <span class="dl-main"><b>${esc(d.name)}</b><small>${DRIVER_TYPES[d.type].label}${d.unit ? ' · Unit ' + esc(d.unit) : ''} · <span class="ins-mini ${d.insurance.status}">${INS[d.insurance.status].short}</span></small></span>
    ${right}${icon('chevR', 'sm')}</a>`;
}
function viewCompanies(v) {
  const q = coFilter.q.toLowerCase();
  const byName = (a, b) => a.name.localeCompare(b.name);
  const match = d => !q || [d.name, d.unit, d.phone].join(' ').toLowerCase().includes(q);
  const cos = [...state.companies].sort(byName).filter(c => !q || c.name.toLowerCase().includes(q) || state.drivers.some(d => d.companyId === c.id && match(d)));
  const unassigned = state.drivers.filter(d => !companyOf(d)).filter(match).sort(byName);

  v.innerHTML = `
  <div class="toolbar">
    <div class="search">${icon('search')}<input id="cq" placeholder="Search companies or drivers…" value="${esc(coFilter.q)}"></div>
  </div>
  ${!state.companies.length ? `<div class="card">${empty('building', 'No companies yet', 'Create a company, then assign drivers to it. Each company lists its drivers with their hire dates.', `<button class="btn primary" id="coAdd">${icon('plus')}Add company</button>`)}</div>` : ''}
  <div class="co-grid">${cos.map(c => {
    const ds = state.drivers.filter(d => d.companyId === c.id);
    const shown = ds.filter(d => !q || c.name.toLowerCase().includes(q) || match(d)).sort(byName);
    const hired = ds.filter(d => d.stage === 'hired').length, insured = ds.filter(d => d.insurance.status === 'insured').length;
    return `<article class="card co-card" data-co="${esc(c.id)}">
      <div class="co-head"><span class="co-logo">${esc(initials(c.name))}</span>
        <div class="co-title"><h3>${esc(c.name)}</h3><small>${esc([c.dot ? 'DOT ' + c.dot : '', c.mc ? 'MC ' + c.mc : '', c.contact].filter(Boolean).join(' · ') || 'No details yet')}</small></div>
        <button class="icon-btn bare" data-co-edit title="Edit company" aria-label="Edit company">${icon('note')}</button></div>
      <div class="co-stats"><span><b>${ds.length}</b> drivers</span><span><b>${hired}</b> hired</span><span><b>${insured}</b> insured</span></div>
      <div class="driver-lines">${shown.length ? shown.map(driverLine).join('') : '<p class="muted-note" style="margin:8px 4px">No drivers assigned yet.</p>'}</div>
      ${c.notes ? `<div class="row-notes" style="-webkit-line-clamp:3">${icon('note', 'sm')} ${esc(c.notes)}</div>` : ''}
      <button class="btn ghost sm" data-co-assign>${icon('userPlus', 'sm')}Assign drivers</button>
    </article>`;
  }).join('')}</div>
  ${state.drivers.length && state.companies.length ? `<section class="card" style="margin-top:16px">
    <div class="card-head"><div><h3>Unassigned drivers</h3><p>Drivers not in any company — open a company’s “Assign drivers” to add them</p></div></div>
    ${unassigned.length ? `<div class="driver-lines">${unassigned.map(driverLine).join('')}</div>` : '<p class="muted-note" style="margin:0">Every driver is assigned to a company.</p>'}
  </section>` : ''}`;

  $('#cq', v).oninput = debounce(e => { coFilter.q = e.target.value; render(); setTimeout(() => { const i = $('#cq'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }); }, 200);
  const ca = $('#coAdd', v); if (ca) ca.onclick = () => companyForm();
  $$('[data-co]', v).forEach(card => {
    const c = state.companies.find(x => x.id === card.dataset.co);
    $('[data-co-edit]', card).onclick = () => companyForm(c);
    $('[data-co-assign]', card).onclick = () => assignDrivers(c);
  });
}

function companyForm(existing) {
  const isNew = !existing;
  const c = existing ? { ...existing } : { id: uid(), name: '', dot: '', mc: '', contact: '', phone: '', email: '', notes: '' };
  openModal(`<form id="coForm" novalidate>
    <div class="modal-head"><h2>${isNew ? 'Add company' : 'Edit company'}</h2><button type="button" class="icon-btn bare" data-close aria-label="Close">${icon('x')}</button></div>
    <div class="modal-body"><div class="form-grid">
      <label class="f span-2"><span>Company name</span><input class="input" name="name" required maxlength="120" value="${esc(c.name)}" placeholder="e.g. Blue Line Transport LLC"></label>
      <label class="f"><span>USDOT #</span><input class="input" name="dot" maxlength="20" value="${esc(c.dot)}"></label>
      <label class="f"><span>MC #</span><input class="input" name="mc" maxlength="20" value="${esc(c.mc)}"></label>
      <label class="f"><span>Contact person</span><input class="input" name="contact" maxlength="80" value="${esc(c.contact)}"></label>
      <label class="f"><span>Phone</span><input class="input" name="phone" maxlength="40" value="${esc(c.phone)}"></label>
      <label class="f span-2"><span>Email</span><input class="input" name="email" maxlength="120" value="${esc(c.email)}"></label>
      <label class="f span-2"><span>Notes</span><textarea class="input" data-grow name="notes" rows="3" placeholder="Contract terms, insurance carrier, contacts, anything else…">${esc(c.notes)}</textarea></label>
    </div></div>
    <div class="modal-foot">
      ${isNew ? '' : `<button type="button" class="btn ghost danger" id="delCo">${icon('trash')}Delete</button>`}
      <span class="spacer"></span><button type="button" class="btn ghost" data-close>Cancel</button>
      <button class="btn primary" type="submit">${icon('check')}${isNew ? 'Create company' : 'Save'}</button>
    </div></form>`, {
    size: 'sm',
    onMount(bd, close) {
      const f = $('#coForm', bd);
      wireAutoGrow(bd);
      f.onsubmit = ev => {
        ev.preventDefault();
        if (!f.name.value.trim()) { f.name.focus(); f.name.style.borderColor = 'var(--critical)'; return; }
        const out = { ...c, ...Object.fromEntries(['name', 'dot', 'mc', 'contact', 'phone', 'email', 'notes'].map(k => [k, f[k].value.trim()])), updatedAt: new Date().toISOString() };
        const i = state.companies.findIndex(x => x.id === c.id);
        if (i > -1) state.companies[i] = out; else state.companies.push({ ...out, createdAt: new Date().toISOString() });
        save(); close(); toast(isNew ? 'Company created' : 'Company saved');
        if (isNew) { if (route() !== 'companies') location.hash = '#/companies'; else render(); setTimeout(() => assignDrivers(out), 80); }
        else render();
      };
      const del = $('#delCo', bd);
      if (del) del.onclick = async () => {
        const n = state.drivers.filter(d => d.companyId === c.id).length;
        if (await confirmDialog('Delete company?', `“${c.name}” will be deleted.${n ? ` Its ${plural(n, 'driver')} will stay, but become unassigned.` : ''}`)) {
          state.companies = state.companies.filter(x => x.id !== c.id);
          state.drivers.forEach(d => { if (d.companyId === c.id) d.companyId = ''; });
          save(); close(); toast('Company deleted'); render();
        }
      };
    },
  });
}

function assignDrivers(c) {
  if (!state.drivers.length) { toast('Add drivers on the Hiring page first', 'error'); return; }
  const ds = [...state.drivers].sort((a, b) => (a.companyId === c.id ? 0 : 1) - (b.companyId === c.id ? 0 : 1) || a.name.localeCompare(b.name));
  openModal(`<form id="asForm">
    <div class="modal-head"><h2>Assign drivers · ${esc(c.name)}</h2><button type="button" class="icon-btn bare" data-close aria-label="Close">${icon('x')}</button></div>
    <div class="modal-body">
      <div class="search" style="margin-bottom:10px">${icon('search')}<input id="asq" placeholder="Filter drivers…"></div>
      <div class="assign-list">${ds.map(d => {
        const other = companyOf(d) && d.companyId !== c.id ? companyOf(d).name : '';
        return `<label class="assign-row" data-name="${esc(d.name.toLowerCase())}"><input type="checkbox" value="${esc(d.id)}" ${d.companyId === c.id ? 'checked' : ''}>
          ${avatar(d.name)}<span class="dl-main"><b>${esc(d.name)}</b><small>${DRIVER_TYPES[d.type].label} · ${STAGES[d.stage].label}${d.hired ? ' · hired ' + fmtDate(d.hired, { month: 'short', day: 'numeric', year: 'numeric' }) : ''}</small></span>
          ${other ? `<span class="badge">in ${esc(other)}</span>` : ''}</label>`;
      }).join('')}</div>
    </div>
    <div class="modal-foot"><span class="muted-note" id="asCount"></span><span class="spacer"></span><button type="button" class="btn ghost" data-close>Cancel</button><button class="btn primary" type="submit">${icon('check')}Save assignment</button></div>
  </form>`, {
    onMount(bd, close) {
      const f = $('#asForm', bd);
      const count = () => { $('#asCount', bd).textContent = `${$$('input[type=checkbox]:checked', bd).length} selected`; };
      f.addEventListener('change', count); count();
      $('#asq', bd).oninput = e => { const q = e.target.value.toLowerCase(); $$('.assign-row', bd).forEach(r => { r.hidden = q && !r.dataset.name.includes(q); }); };
      f.onsubmit = ev => {
        ev.preventDefault();
        const picked = new Set($$('input[type=checkbox]:checked', bd).map(x => x.value));
        let moved = 0;
        state.drivers.forEach(d => {
          if (picked.has(d.id) && d.companyId !== c.id) { d.companyId = c.id; moved++; }
          else if (!picked.has(d.id) && d.companyId === c.id) { d.companyId = ''; moved++; }
        });
        save(); close(); toast(moved ? `${c.name}: ${plural(picked.size, 'driver')}` : 'No changes'); render();
      };
    },
  });
}

// ---------- Individual driver page
function viewDriver(v) {
  const d = driverById(routeParam());
  if (!d) { v.innerHTML = `<div class="card">${empty('users', 'Driver not found', 'This driver may have been deleted.', '<a class="btn primary" href="#/hiring">Back to hiring</a>')}</div>`; return; }
  const co = companyOf(d), p = docProgress(d), al = expiryAlerts(d);
  const ents = state.entries.filter(e => e.driverId === d.id).sort((a, b) => b.date.localeCompare(a.date));
  const long = s => fmtDate(s, { month: 'short', day: 'numeric', year: 'numeric' });
  const facts = [
    ['building', 'Company', co ? `<a href="#/companies">${esc(co.name)}</a>` : '<span class="muted-note">Not assigned</span>'],
    ['phone', 'Phone', d.phone ? `<a href="tel:${esc(d.phone)}">${esc(d.phone)}</a>` : '—'],
    ['mail', 'Email', d.email ? `<a href="mailto:${esc(d.email)}">${esc(d.email)}</a>` : '—'],
    ['truck', 'Truck / unit', esc(d.unit) || '—'],
    ['calendar', 'Applied', d.applied ? long(d.applied) : '—'],
    ['check', 'Hired', d.hired ? `${long(d.hired)} <small class="muted-note">· ${humanSince(d.hired)}</small>` : '—'],
  ];
  const tl = [];
  if (d.applied) tl.push([d.applied, 'Application received', 'userPlus']);
  DOCS.forEach(k => { const x = d.docs[k.id]; if (x.date && !['cdl', 'med'].includes(k.id) && x.status !== 'missing') tl.push([x.date, `${k.name}: ${DOC_STATUS[x.status].label}`, 'file']); });
  if (d.hired) tl.push([d.hired, 'Hired' + (co ? ` — ${co.name}` : ''), 'check']);
  if (d.insurance.date) tl.push([d.insurance.date, `Insurance: ${INS[d.insurance.status].label}`, 'shield']);
  ents.forEach(e => tl.push([e.date, e.title, catOf(e.category).icon]));
  tl.sort((a, b) => b[0].localeCompare(a[0]));

  v.innerHTML = `
  <div class="toolbar">
    <button class="btn ghost sm" id="back">${icon('arrowL', 'sm')}Back</button><span class="spacer"></span>
    <button class="btn primary" id="editDrv">${icon('note')}Edit driver</button>
  </div>
  <div class="grid">
    <section class="card s12 profile">
      <div class="pf-main">
        <span class="avatar pf-avatar">${esc(initials(d.name))}</span>
        <div class="pf-id"><h2>${esc(d.name)}</h2>
          <div class="dc-selects">
            <label class="pill-select" style="--pc:${STAGES[d.stage].color}"><i></i><select data-qs="${esc(d.id)}" name="stage" aria-label="Hiring stage">${Object.entries(STAGES).map(([k, s]) => `<option value="${k}" ${d.stage === k ? 'selected' : ''}>${s.label}</option>`).join('')}</select></label>
            <label class="pill-select plain"><select data-qs="${esc(d.id)}" name="type" aria-label="Driver type">${Object.entries(DRIVER_TYPES).map(([k, t]) => `<option value="${k}" ${d.type === k ? 'selected' : ''}>${t.label}</option>`).join('')}</select></label>
            ${companySelect(d)}
            <span class="ins-badge ${d.insurance.status}">${icon(INS[d.insurance.status].icon, 'sm')}${INS[d.insurance.status].label}</span>
          </div></div>
        <div class="pf-score"><b>${p.done}<small>/${p.total}</small></b><span>documents done</span>
          <div class="meter ${p.done === p.total ? 'good' : ''}" style="width:140px"><span style="width:${p.pct}%"></span></div></div>
      </div>
      <div class="pf-facts">${facts.map(([ic, l, val]) => `<div>${icon(ic, 'sm')}<span>${l}</span><b>${val}</b></div>`).join('')}</div>
      ${al.length ? `<div class="alert-list" style="margin-top:14px">${al.map(a => `<div class="alert-item ${a.level}">${icon('alert', 'sm')}<span>${esc(a.text)}</span></div>`).join('')}</div>` : ''}
    </section>

    <section class="card s7">
      <div class="card-head"><div><h3>Hiring documents</h3><p>${p.done} of ${p.total} complete${p.issues ? ` · ${plural(p.issues, 'issue')}` : ''}</p></div><button class="btn ghost sm" id="editDocs">${icon('note', 'sm')}Update</button></div>
      <div class="doc-table">${DOCS.map(k => { const x = d.docs[k.id]; return `
        <div class="dt-row">
          <div class="dt-name"><b>${esc(k.name)}</b><small>${esc(k.full)}</small></div>
          <span class="doc-chip ${x.status}">${icon(DOC_STATUS[x.status].icon, 'sm')}${DOC_STATUS[x.status].label}</span>
          <div class="dt-date">${x.date ? `<small>${esc(k.date)}</small>${long(x.date)}` : '<small>&nbsp;</small>—'}</div>
          ${x.note ? `<div class="dt-note">${icon('note', 'sm')}${esc(x.note)}</div>` : ''}
        </div>`; }).join('')}</div>
    </section>

    <div class="s5 stack">
      <section class="card">
        <div class="card-head"><div><h3>Insurance</h3><p>Same record as the Insurance page</p></div></div>
        <div class="seg-ctl ins-seg wrap" id="pfIns">${Object.entries(INS).map(([k, x]) => `<label><input type="radio" name="pfins" value="${k}" ${d.insurance.status === k ? 'checked' : ''}><span class="is-${k}">${icon(x.icon, 'sm')}${x.short}</span></label>`).join('')}</div>
        <div class="ins-fields" style="margin-top:10px"><input class="input" data-if="policy" placeholder="Policy #" value="${esc(d.insurance.policy)}"><input class="input" type="date" data-if="date" value="${esc(d.insurance.date)}"></div>
        <textarea class="input" data-if="note" data-grow rows="2" style="margin-top:8px" placeholder="Insurance note…">${esc(d.insurance.note)}</textarea>
      </section>
      <section class="card">
        <div class="card-head"><div><h3>Driver notes</h3><p>Saved automatically</p></div></div>
        <textarea class="input" id="pfNotes" data-grow rows="4" placeholder="Interview notes, references, performance, conditions…">${esc(d.notes)}</textarea>
      </section>
    </div>

    <section class="card s7">
      <div class="card-head"><div><h3>Safety activities</h3><p>Activities linked to ${esc(d.name.split(' ')[0])}</p></div><button class="btn ghost sm" id="logFor2">${icon('plus', 'sm')}Log</button></div>
      ${ents.length ? `<div class="rows">${ents.map(e => entryRow(e, { notes: true })).join('')}</div>` : `<p class="muted-note" style="margin:0">No activities linked yet. Trainings, incident reviews, MVR reviews or coaching you log for this driver will appear here.</p>`}
    </section>

    <section class="card s5">
      <div class="card-head"><div><h3>Timeline</h3><p>Everything dated for this driver</p></div></div>
      ${tl.length ? `<ol class="timeline">${tl.map(([dt, text, ic]) => `<li>${icon(ic, 'sm')}<div><b>${esc(text)}</b><small>${long(dt)}</small></div></li>`).join('')}</ol>` : '<p class="muted-note" style="margin:0">No dated events yet.</p>'}
    </section>
  </div>`;

  wireAutoGrow(v);
  wireQuickSelects(v);
  wireEntryRows(v);
  $('#back', v).onclick = () => (history.length > 1 ? history.back() : (location.hash = '#/hiring'));
  $('#editDrv', v).onclick = $('#editDocs', v).onclick = () => driverForm(d);
  $('#logFor2', v).onclick = () => entryForm(null, { driverId: d.id });
  $$('#pfIns input', v).forEach(r => r.onchange = () => {
    d.insurance.status = r.value; if (!d.insurance.date) d.insurance.date = today();
    save(); toast(`Insurance: ${INS[r.value].label}`); const y = scrollY; render(); scrollTo(0, y);
  });
  $$('[data-if]', v).forEach(inp => inp.addEventListener(inp.type === 'date' ? 'change' : 'input', debounce(() => { d.insurance[inp.dataset.if] = inp.value.trim(); save(); }, 400)));
  $('#pfNotes', v).oninput = debounce(e => { d.notes = e.target.value; save(); }, 400);
}

// ---------- Activity log
const logFilter = { q: '', cat: 'all', status: 'all', scope: 'month', day: '' };
function viewLog(v) {
  const q = logFilter.q.toLowerCase();
  const list = state.entries.filter(e => {
    if (logFilter.day) { if (e.date !== logFilter.day) return false; }
    else if (logFilter.scope === 'month' && !e.date.startsWith(cur)) return false;
    if (logFilter.cat !== 'all' && e.category !== logFilter.cat) return false;
    if (logFilter.status !== 'all' && e.status !== logFilter.status) return false;
    if (q && ![e.title, e.site, e.notes, catOf(e.category).name].join(' ').toLowerCase().includes(q)) return false;
    return true;
  }).sort((a, b) => b.date.localeCompare(a.date) || (b.createdAt || '').localeCompare(a.createdAt || ''));

  const groups = {};
  list.forEach(e => (groups[e.date] = groups[e.date] || []).push(e));
  const hours = list.reduce((a, e) => a + num(e.hours), 0);

  v.innerHTML = `
  <div class="toolbar">
    <div class="search">${icon('search')}<input id="lq" placeholder="Search title, site, notes…" value="${esc(logFilter.q)}"></div>
    <select class="select" id="lcat"><option value="all">All categories</option>${CATS.map(c => `<option value="${c.id}" ${logFilter.cat === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select>
    <select class="select" id="lst"><option value="all">Any status</option>${Object.entries(STATUS).map(([k, s]) => `<option value="${k}" ${logFilter.status === k ? 'selected' : ''}>${s.label}</option>`).join('')}</select>
    <div class="seg-ctl">${[['month', 'This month'], ['all', 'All time']].map(([k, l]) => `<label><input type="radio" name="scope" value="${k}" ${logFilter.scope === k && !logFilter.day ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div>
  </div>
  ${logFilter.day ? `<div class="filter-chip">${icon('calendar', 'sm')} ${fmtDay(logFilter.day)} <button id="clearDay" aria-label="Clear day filter">${icon('x', 'sm')}</button></div>` : ''}
  <div class="card">
    <div class="card-head"><div><h3>${plural(list.length, 'activity', 'activities')}</h3><p>${fmtN(hours)} hours · ${list.filter(e => e.status === 'done').length} completed</p></div>
      <button class="btn ghost sm" id="csv">${icon('download', 'sm')}Export CSV</button></div>
    ${list.length ? Object.entries(groups).map(([d, es]) => `<div class="day-group"><div class="day-head"><span>${fmtDay(d)}</span><span>${plural(es.length, 'item')}</span></div><div class="rows">${es.map(e => entryRow(e, { notes: true })).join('')}</div></div>`).join('')
      : empty('list', 'No activities found', state.entries.length ? 'Try another filter or month.' : 'Log your first inspection, training or audit.', `<button class="btn primary" id="emptyAdd">${icon('plus')}Log activity</button>`)}
  </div>`;

  $('#lq', v).oninput = debounce(e => { logFilter.q = e.target.value; render(); setTimeout(() => { const i = $('#lq'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }); }, 200);
  $('#lcat', v).onchange = e => { logFilter.cat = e.target.value; render(); };
  $('#lst', v).onchange = e => { logFilter.status = e.target.value; render(); };
  $$('input[name=scope]', v).forEach(r => r.onchange = () => { logFilter.scope = r.value; logFilter.day = ''; render(); });
  const cd = $('#clearDay', v); if (cd) cd.onclick = () => { logFilter.day = ''; render(); };
  const ea = $('#emptyAdd', v); if (ea) ea.onclick = () => entryForm();
  $('#csv', v).onclick = () => exportCSV(list);
  wireEntryRows(v);
}

function exportCSV(list) {
  const cols = ['date', 'title', 'category', 'status', 'site', 'hours', 'people', 'findings', 'priority', 'notes'];
  const q = s => `"${String(s ?? '').replace(/"/g, '""')}"`;
  const rows = [cols.join(',')].concat(list.map(e => cols.map(c => q(c === 'category' ? catOf(e.category).name : c === 'status' ? STATUS[e.status].label : e[c])).join(',')));
  download(`safety-activities-${logFilter.day || (logFilter.scope === 'month' ? cur : 'all')}.csv`, '﻿' + rows.join('\r\n'), 'text/csv');
}
function download(name, text, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function entryForm(existing, preset = {}) {
  const isNew = !existing;
  const t = today();
  const e = existing ? { ...existing } : { id: uid(), date: t.startsWith(cur) ? t : `${cur}-01`, category: 'inspection', status: 'done', title: '', site: '', hours: '', people: '', findings: '', priority: 'medium', notes: '', driverId: '', ...preset };
  const sites = [...new Set(state.entries.map(x => x.site).filter(Boolean))].slice(0, 40);
  openModal(`<form id="entForm" novalidate>
    <div class="modal-head"><h2>${isNew ? 'Log activity' : 'Edit activity'}</h2><button type="button" class="icon-btn bare" data-close aria-label="Close">${icon('x')}</button></div>
    <div class="modal-body"><div class="form-grid">
      <label class="f span-2"><span>What did you do?</span><input class="input" name="title" required maxlength="160" value="${esc(e.title)}" placeholder="e.g. Pre-trip inspection audit — Yard 2"></label>
      <div class="f span-2"><span>Category</span><div class="cat-pick">${CATS.map(c => `<label><input type="radio" name="category" value="${c.id}" ${e.category === c.id ? 'checked' : ''}><span style="--cc:${c.color}">${catIco(c)}${esc(c.short)}</span></label>`).join('')}</div></div>
      <label class="f"><span>Date</span><input class="input" type="date" name="date" required value="${esc(e.date)}"></label>
      <div class="f"><span>Status</span><div class="seg-ctl">${Object.entries(STATUS).map(([k, s]) => `<label><input type="radio" name="status" value="${k}" ${e.status === k ? 'checked' : ''}><span>${s.label}</span></label>`).join('')}</div></div>
      <label class="f"><span>Location / terminal</span><input class="input" name="site" list="siteList" maxlength="80" value="${esc(e.site)}" placeholder="e.g. Main terminal"><datalist id="siteList">${sites.map(s => `<option value="${esc(s)}">`).join('')}</datalist></label>
      <label class="f"><span>Hours spent</span><input class="input" type="number" name="hours" min="0" step="0.25" value="${esc(e.hours)}" placeholder="0"></label>
      <label class="f"><span>People trained / involved</span><input class="input" type="number" name="people" min="0" step="1" value="${esc(e.people)}" placeholder="0"></label>
      <label class="f"><span>Hazards / findings</span><input class="input" type="number" name="findings" min="0" step="1" value="${esc(e.findings)}" placeholder="0"></label>
      <div class="f span-2"><span>Priority</span><div class="seg-ctl">${[['low', 'Low'], ['medium', 'Medium'], ['high', 'High']].map(([k, l]) => `<label><input type="radio" name="priority" value="${k}" ${e.priority === k ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div></div>
      <label class="f span-2"><span>Related driver (optional)</span><select class="select" name="driverId" style="width:100%"><option value="">— None —</option>${[...state.drivers].sort((a, b) => a.name.localeCompare(b.name)).map(d => `<option value="${esc(d.id)}" ${e.driverId === d.id ? 'selected' : ''}>${esc(d.name)}${companyOf(d) ? ' · ' + esc(companyOf(d).name) : ''}</option>`).join('')}</select></label>
      <label class="f span-2"><span>Notes</span><textarea class="input" data-grow name="notes" rows="3" placeholder="Details, observations, follow-ups…">${esc(e.notes)}</textarea></label>
    </div></div>
    <div class="modal-foot">
      ${isNew ? '' : `<button type="button" class="btn ghost danger" id="delEnt">${icon('trash')}Delete</button><button type="button" class="btn ghost" id="dupEnt">${icon('copy')}Duplicate</button>`}
      <span class="spacer"></span>
      <button type="button" class="btn ghost" data-close>Cancel</button>
      <button class="btn primary" type="submit">${icon('check')}Save</button>
    </div></form>`, {
    onMount(bd, close) {
      const f = $('#entForm', bd);
      wireAutoGrow(bd);
      f.onsubmit = ev => {
        ev.preventDefault();
        if (!f.title.value.trim()) { f.title.focus(); f.title.style.borderColor = 'var(--critical)'; return; }
        if (!f.date.value) { f.date.focus(); return; }
        const out = {
          ...e, title: f.title.value.trim(), category: f.category.value, date: f.date.value, status: f.status.value,
          site: f.site.value.trim(), hours: f.hours.value, people: f.people.value, findings: f.findings.value,
          priority: f.priority.value, driverId: f.driverId.value, notes: f.notes.value.trim(), updatedAt: new Date().toISOString(),
        };
        const i = state.entries.findIndex(x => x.id === e.id);
        if (i > -1) state.entries[i] = out; else state.entries.push({ ...out, createdAt: new Date().toISOString() });
        save(); close(); toast(isNew ? 'Activity logged' : 'Activity updated');
        if (!out.date.startsWith(cur) && route() !== 'log') cur = out.date.slice(0, 7);
        render();
      };
      const del = $('#delEnt', bd);
      if (del) del.onclick = async () => {
        if (await confirmDialog('Delete activity?', `“${e.title}” will be permanently removed.`)) {
          state.entries = state.entries.filter(x => x.id !== e.id); save(); close(); toast('Activity deleted'); render();
        }
      };
      const dup = $('#dupEnt', bd);
      if (dup) dup.onclick = () => { close(); entryForm(); setTimeout(() => {
        const f2 = $('#entForm'); if (!f2) return;
        f2.title.value = e.title; f2.site.value = e.site || ''; f2.hours.value = e.hours || ''; f2.notes.value = e.notes || '';
        $(`input[name=category][value="${e.category}"]`, f2).checked = true; autoGrow(f2.notes);
      }, 40); };
    },
  });
}

// ---------- Goals
function viewGoals(v) {
  const s = stats(cur);
  const g = state.goals[cur] || {};
  const notes = (state.goalNotes[cur] = state.goalNotes[cur] || {});
  const items = [...CATS.map(c => ({ id: c.id, name: c.name, icon: c.icon, color: c.color, done: s.byCat[c.id].done })),
    { id: 'hires', name: 'Drivers hired', icon: 'userPlus', color: 'var(--good)', done: s.hires }];
  v.innerHTML = `
  <div class="toolbar">
    <p class="muted-note" style="margin:0;flex:1">Set how many completed activities you aim for in each area. The progress score on the dashboard is the average achievement across goals you set (each capped at 100%).</p>
    <button class="btn ghost" id="copyPrev">${icon('copy')}Copy ${monthShort(addMonths(cur, -1))} goals</button>
  </div>
  <div class="goal-cards">${items.map(it => {
    const t = num(g[it.id]), met = t > 0 && it.done >= t;
    return `<div class="card goal-card" data-goal="${it.id}">
      <div class="gc-top"><span class="cat-ico" style="--cc:${it.color}">${icon(it.icon)}</span><b>${esc(it.name)}</b></div>
      <div class="gc-nums"><div class="big">${it.done}<small> / ${t || '—'}</small></div>
        <div class="stepper"><button type="button" data-step="-1" aria-label="Decrease">−</button><input type="number" min="0" max="999" value="${t || ''}" placeholder="0" aria-label="Target for ${esc(it.name)}"><button type="button" data-step="1" aria-label="Increase">+</button></div></div>
      <div class="meter ${met ? 'good' : ''}"><span style="width:${t ? Math.min(it.done / t, 1) * 100 : 0}%"></span></div>
      <div class="gc-foot ${met ? 'met' : ''}">${t ? (met ? icon('check', 'sm') + 'Goal achieved' : `${t - it.done} to go · ${pct(it.done / t * 100)}`) : 'No target — not counted in score'}</div>
      <textarea class="input goal-note" data-grow rows="1" placeholder="Note…">${esc(notes[it.id] || '')}</textarea>
    </div>`;
  }).join('')}</div>
  <div class="card" style="margin-top:16px"><label class="f"><span>Notes for ${monthLong(cur)} goals</span><textarea class="input" data-grow id="monthGoalNote" rows="2" placeholder="Why these targets, priorities for the month, management requests…">${esc(notes._month || '')}</textarea></label></div>`;

  wireAutoGrow(v);
  const setGoal = (id, val) => {
    const gg = (state.goals[cur] = state.goals[cur] || {});
    const n = Math.max(0, Math.min(999, Math.round(num(val))));
    if (n) gg[id] = n; else delete gg[id];
    save();
  };
  const refresh = debounce(() => { const y = scrollY; render(); scrollTo(0, y); }, 600);
  $$('[data-goal]', v).forEach(card => {
    const id = card.dataset.goal, inp = $('input', card);
    inp.oninput = () => { setGoal(id, inp.value); refresh(); };
    $$('[data-step]', card).forEach(b => b.onclick = () => { inp.value = Math.max(0, num(inp.value) + +b.dataset.step) || ''; setGoal(id, inp.value); refresh(); });
    const ta = $('.goal-note', card);
    ta.oninput = debounce(() => { notes[id] = ta.value; save(); }, 400);
  });
  const mg = $('#monthGoalNote', v);
  mg.oninput = debounce(() => { notes._month = mg.value; save(); }, 400);
  $('#copyPrev', v).onclick = () => {
    const prev = state.goals[addMonths(cur, -1)];
    if (!prev || !Object.keys(prev).length) { toast('No goals set last month', 'error'); return; }
    state.goals[cur] = { ...prev }; save(); toast('Goals copied'); render();
  };
}

// ---------- Report
function viewReport(v) {
  const s = stats(cur), p = stats(addMonths(cur, -1));
  const r = (state.reports[cur] = state.reports[cur] || {});
  const prof = state.profile;
  const top = CATS.map(c => [c, s.byCat[c.id].done]).sort((a, b) => b[1] - a[1])[0];
  const hiresM = hiresIn(cur);
  const appliedM = state.drivers.filter(d => d.applied && d.applied.startsWith(cur));
  const hl = [];
  if (s.total) hl.push(`Completed <b>${s.doneCount}</b> of ${plural(s.total, 'logged activity', 'logged activities')} (${pct(s.completion)}).`);
  if (s.targets.length) {
    const behind = s.targets.filter(t => t.d < t.t).map(t => `${t.id === 'hires' ? 'Drivers hired' : CAT[t.id].short} (${t.d}/${t.t})`);
    hl.push(`Achieved <b>${s.met} of ${s.targets.length}</b> monthly goals${behind.length ? ` — behind on ${esc(behind.join(', '))}` : ' — all goals met'}.`);
  }
  if (top && top[1]) hl.push(`Most active area: <b>${esc(top[0].name)}</b> with ${plural(top[1], 'completed activity', 'completed activities')}.`);
  if (s.people) hl.push(`Trained or reached <b>${fmtN(s.people)}</b> ${s.people === 1 ? 'person' : 'people'}.`);
  if (s.findings) hl.push(`Identified <b>${plural(s.findings, 'hazard/finding', 'hazards/findings')}</b>; ${plural(s.byCat.action.done, 'corrective action')} completed.`);
  if (appliedM.length || hiresM.length) hl.push(`Hiring: <b>${appliedM.length}</b> new ${appliedM.length === 1 ? 'application' : 'applications'}, <b>${hiresM.length}</b> ${hiresM.length === 1 ? 'driver' : 'drivers'} hired.`);
  if (p.doneCount || s.doneCount) {
    const d = s.doneCount - p.doneCount;
    hl.push(d === 0 ? `Same number of completed activities as ${monthLong(p.m)}.` : `${d > 0 ? 'Up' : 'Down'} <b>${Math.abs(d)}</b> completed activities vs. ${monthLong(p.m)}.`);
  }
  const noteFields = [['summary', 'Summary of the month', 'Overall safety performance, key events…'], ['achievements', 'Key achievements', 'What went well…'], ['challenges', 'Challenges & risks', 'Open hazards, recurring issues, resource needs…'], ['next', 'Plan for next month', 'Priorities, scheduled trainings, audits…']];
  const sorted = [...s.es].sort((a, b) => a.date.localeCompare(b.date));
  const hireRows = state.drivers.filter(d => (d.applied || '').startsWith(cur) || (d.hired || '').startsWith(cur));

  v.innerHTML = `
  <div class="toolbar no-print">
    ${r.auto ? `<span class="auto-note">${icon('spark', 'sm')}Written automatically${r.autoAt ? ' on ' + fmtDate(r.autoAt, { month: 'short', day: 'numeric', year: 'numeric' }) : ''} from your data — edit anything you like.</span>` : ''}
    <span class="spacer"></span>
    <button class="btn ghost" id="autoBtn">${icon('spark')}Auto-write report</button>
    <button class="btn ghost" id="printBtn">${icon('printer')}Print / save as PDF</button></div>
  <article class="card report">
    <div class="report-head">
      <div><div class="eyebrow">Monthly safety report</div><h2>${monthLong(cur)}</h2>
        <p>${esc([prof.name, prof.position, prof.company].filter(Boolean).join(' · ') || 'Safety department')}</p></div>
      <div class="report-score"><b>${Math.round(s.score)}%</b><span>Progress score${s.basis === 'goals' ? ' (goal attainment)' : s.basis === 'completion' ? ' (completion rate)' : ''}</span></div>
    </div>
    <div class="report-stats">
      <div><b>${s.doneCount}</b><span>Completed</span></div>
      <div><b>${s.progress + s.planned}</b><span>Open / planned</span></div>
      <div><b>${fmtN(s.hours)}</b><span>Hours</span></div>
      <div><b>${fmtN(s.people)}</b><span>People trained</span></div>
      <div><b>${fmtN(s.findings)}</b><span>Findings</span></div>
      <div><b>${hiresM.length}</b><span>Drivers hired</span></div>
    </div>
    <h3>Highlights</h3>
    ${hl.length ? `<ul class="highlights">${hl.map(h => `<li>${icon('check', 'sm')}<span>${h}</span></li>`).join('')}</ul>` : '<p class="muted-note">No activity recorded for this month.</p>'}
    <h3>Breakdown by category</h3>
    <div class="table-wrap"><table class="table"><thead><tr><th>Category</th><th class="num">Logged</th><th class="num">Completed</th><th class="num">Target</th><th class="num">Hours</th><th class="num">People</th><th class="num">Findings</th></tr></thead>
    <tbody>${CATS.map(c => { const b = s.byCat[c.id], t = num(s.goals[c.id]); return `<tr><td><span class="cat-cell"><i style="background:${c.color}"></i>${esc(c.name)}</span></td><td class="num">${b.count}</td><td class="num">${b.done}</td><td class="num">${t || '—'}</td><td class="num">${fmtN(b.hours)}</td><td class="num">${fmtN(b.people)}</td><td class="num">${fmtN(b.findings)}</td></tr>`; }).join('')}
    </tbody></table></div>
    <h3>Specialist notes</h3>
    <div class="notes-grid">${noteFields.map(([k, l, ph]) => `<label><span>${l}</span><textarea class="input" data-grow data-rep="${k}" rows="3" placeholder="${ph}">${esc(r[k] || '')}</textarea><div class="print-text" data-print="${k}">${esc(r[k] || '—')}</div></label>`).join('')}</div>
    ${hireRows.length ? `<h3>Driver hiring</h3>
    <div class="table-wrap"><table class="table"><thead><tr><th>Driver</th><th>Type</th><th>Status</th><th>Applied</th><th>Hired</th><th>Insurance</th><th class="num">Documents</th><th>Notes</th></tr></thead><tbody>
    ${hireRows.map(d => { const pr = docProgress(d); return `<tr><td>${esc(d.name)}</td><td>${DRIVER_TYPES[d.type].label}</td><td>${STAGES[d.stage].label}</td><td>${fmtDate(d.applied)}</td><td>${fmtDate(d.hired)}</td><td>${INS[d.insurance.status].short}</td><td class="num">${pr.done}/${pr.total}</td><td>${esc(d.notes)}</td></tr>`; }).join('')}
    </tbody></table></div>` : ''}
    <h3>Activity list</h3>
    ${sorted.length ? `<div class="table-wrap"><table class="table"><thead><tr><th>Date</th><th>Activity</th><th>Category</th><th>Status</th><th class="num">Hours</th><th>Notes</th></tr></thead><tbody>
    ${sorted.map(e => `<tr><td style="white-space:nowrap">${fmtDate(e.date)}</td><td>${esc(e.title)}${e.site ? `<br><small style="color:var(--muted)">${esc(e.site)}</small>` : ''}</td><td>${esc(catOf(e.category).short)}</td><td>${STATUS[e.status].label}</td><td class="num">${num(e.hours) ? fmtN(num(e.hours)) : ''}</td><td>${esc(e.notes)}</td></tr>`).join('')}
    </tbody></table></div>` : '<p class="muted-note">No activities.</p>'}
  </article>`;
  wireAutoGrow(v);
  $$('[data-rep]', v).forEach(ta => {
    ta.oninput = debounce(() => { r[ta.dataset.rep] = ta.value; r.auto = false; $(`[data-print="${ta.dataset.rep}"]`, v).textContent = ta.value || '—'; save(); }, 400);
  });
  $('#printBtn', v).onclick = () => print();
  $('#autoBtn', v).onclick = async () => {
    if (!reportIsEmpty(r) && !r.auto && !(await confirmDialog('Replace your notes?', 'Auto-write replaces the Summary, Achievements, Challenges and Plan sections with text generated from this month’s data.', 'Replace'))) return;
    Object.assign(r, writeReport(cur), { auto: true, autoAt: today() });
    save(); toast(`${monthLong(cur)} report written`);
    const y = scrollY; render(); scrollTo(0, y);
  };
}

// ---------- Automatic report writer
// Builds the four narrative sections of a monthly report from the month's data.
function writeReport(m) {
  const s = stats(m), p = stats(addMonths(m, -1));
  const next = addMonths(m, 1);
  const M = monthLong(m), P = monthLong(p.m);
  const LC = { inspection: 'vehicle & DOT inspections', training: 'driver training & safety meetings', compliance: 'DQ files & compliance', audit: 'audits & HOS / ELD review', admin: 'meetings & documentation', testing: 'the drug & alcohol program', action: 'corrective actions', incident: 'accident & incident reviews' };
  const name = c => LC[c] || CAT[c].name.toLowerCase();
  const list = (arr, max = 4) => arr.length <= max ? arr.join(', ') : `${arr.slice(0, max).join(', ')} and ${arr.length - max} more`;
  const bullet = a => a.map(x => `• ${x}`).join('\n');
  const goalName = id => id === 'hires' ? 'drivers hired' : name(id);

  const hiredM = hiresIn(m);
  const appliedM = state.drivers.filter(d => (d.applied || '').startsWith(m));
  const active = activeDrivers();
  const pipeline = active.filter(d => d.stage !== 'hired');
  const hiredUninsured = state.drivers.filter(d => d.stage === 'hired' && d.insurance.status !== 'insured');
  const checking = active.filter(d => d.insurance.status === 'checking');
  const alerts = state.drivers.flatMap(d => expiryAlerts(d).map(a => `${d.name} — ${a.text}`));
  const docIssues = active.flatMap(d => DOCS.filter(k => d.docs[k.id].status === 'issue').map(k => `${d.name} (${k.name})`));
  const ranked = CATS.map(c => [c, s.byCat[c.id].done]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]);
  const open = s.es.filter(e => e.status !== 'done');
  const highOpen = open.filter(e => e.priority === 'high');
  const incidents = s.es.filter(e => e.category === 'incident');
  const met = s.targets.filter(t => t.d >= t.t), behind = s.targets.filter(t => t.d < t.t);

  // Summary
  const sum = [];
  if (s.total) {
    sum.push(`In ${M}, the safety department logged ${plural(s.total, 'activity', 'activities')} and completed ${s.doneCount} (${pct(s.completion)}), spending ${fmtN(s.hours)} hours on safety work.`);
  } else {
    sum.push(`No safety activities were logged in ${M}.`);
  }
  if (s.basis === 'goals') sum.push(`The monthly progress score was ${Math.round(s.score)}%, with ${met.length} of ${plural(s.targets.length, 'goal')} achieved.`);
  if (p.doneCount || s.doneCount) {
    const d = s.doneCount - p.doneCount;
    sum.push(d === 0 ? `Completed activities were level with ${P}.` : `Completed activities were ${d > 0 ? 'up' : 'down'} ${Math.abs(d)} compared with ${P} (${p.doneCount} → ${s.doneCount}).`);
  }
  if (ranked.length) sum.push(`Most of the work focused on ${list(ranked.slice(0, 3).map(([c, n]) => `${name(c.id)} (${n})`), 3)}.`);
  if (s.people) sum.push(`${fmtN(s.people)} ${s.people === 1 ? 'person was' : 'people were'} trained or reached through safety sessions.`);
  if (s.findings) sum.push(`${plural(s.findings, 'hazard/finding was', 'hazards/findings were')} identified and ${plural(s.byCat.action.done, 'corrective action was', 'corrective actions were')} completed.`);
  if (appliedM.length || hiredM.length) sum.push(`On hiring, ${plural(appliedM.length, 'new application was', 'new applications were')} received and ${plural(hiredM.length, 'driver was', 'drivers were')} hired.`);
  if (active.length) sum.push(`At the end of the month ${active.filter(d => d.insurance.status === 'insured').length} of ${plural(active.length, 'active driver')} were insured.`);

  // Achievements
  const ach = [];
  met.forEach(t => ach.push(`Met the ${goalName(t.id)} target (${t.d} of ${t.t}).`));
  const tr = s.byCat.training;
  if (tr.done) ach.push(`Delivered ${plural(tr.done, 'training / safety meeting', 'trainings / safety meetings')}${tr.people ? `, reaching ${fmtN(tr.people)} ${tr.people === 1 ? 'person' : 'people'}` : ''}.`);
  const ins = s.byCat.inspection;
  if (ins.done) ach.push(`Completed ${plural(ins.done, 'vehicle / DOT inspection')}${ins.findings ? ` and documented ${plural(ins.findings, 'finding')}` : ''}.`);
  if (s.byCat.audit.done) ach.push(`Carried out ${plural(s.byCat.audit.done, 'audit')} (HOS / ELD / DQ).`);
  if (s.byCat.action.done) ach.push(`Closed ${plural(s.byCat.action.done, 'corrective action')}: ${list(s.done.filter(e => e.category === 'action').map(e => e.title), 3)}.`);
  if (s.byCat.testing.done) ach.push(`Completed ${plural(s.byCat.testing.done, 'drug & alcohol program task')}.`);
  if (hiredM.length) ach.push(`Hired ${list(hiredM.map(d => d.name + (companyOf(d) ? ` (${companyOf(d).name})` : '')), 5)}.`);
  const fullDocs = hiredM.filter(d => docProgress(d).done === docProgress(d).total);
  if (fullDocs.length) ach.push(`${plural(fullDocs.length, 'new hire has', 'new hires have')} a complete document file (CDL, med card, Clearinghouse, MVR, PSP, drug test, application, contract).`);
  if (p.doneCount && s.doneCount > p.doneCount) ach.push(`Increased completed activities by ${pct((s.doneCount - p.doneCount) / p.doneCount * 100)} over ${P}.`);
  if (!ach.length) ach.push('No completed activities or goals were recorded this month.');

  // Challenges & risks
  const ch = [];
  behind.forEach(t => ch.push(`Behind on ${goalName(t.id)}: ${t.d} of ${t.t} (${pct(t.d / t.t * 100)}) — ${t.t - t.d} short of target.`));
  if (open.length) ch.push(`${plural(open.length, 'activity remains', 'activities remain')} open (${s.progress} in progress, ${s.planned} planned)${highOpen.length ? `, including high-priority: ${list(highOpen.map(e => e.title), 3)}` : ''}.`);
  if (incidents.length) ch.push(`${plural(incidents.length, 'accident / incident was', 'accidents / incidents were')} reviewed: ${list(incidents.map(e => e.title), 3)}.`);
  if (s.findings > s.byCat.action.done) ch.push(`${s.findings - s.byCat.action.done} more findings were identified than corrective actions closed — follow-up is needed.`);
  if (alerts.length) ch.push(`Expiring or expired credentials: ${list(alerts, 4)}.`);
  if (hiredUninsured.length) ch.push(`${plural(hiredUninsured.length, 'hired driver is', 'hired drivers are')} not yet insured: ${list(hiredUninsured.map(d => d.name), 4)}.`);
  if (docIssues.length) ch.push(`Document issues flagged: ${list(docIssues, 4)}.`);
  if (pipeline.length) {
    const missing = pipeline.filter(d => docProgress(d).done < docProgress(d).total);
    if (missing.length) ch.push(`${plural(missing.length, 'driver in the hiring pipeline is', 'drivers in the hiring pipeline are')} still missing documents.`);
  }
  if (!ch.length) ch.push('No significant issues were recorded this month.');

  // Plan for next month
  const nx = [];
  const plannedNext = state.entries.filter(e => e.date.startsWith(next) && e.status !== 'done');
  if (plannedNext.length) nx.push(`Scheduled: ${list(plannedNext.map(e => `${e.title} (${fmtDate(e.date)})`), 4)}.`);
  if (open.length) nx.push(`Carry over and close open items: ${list(open.map(e => e.title), 4)}.`);
  behind.forEach(t => nx.push(`Catch up on ${goalName(t.id)} — ${t.t - t.d} still needed to reach this month's level.`));
  const ng = state.goals[next];
  if (ng && Object.keys(ng).length) nx.push(`Targets for ${monthLong(next)}: ${list(Object.entries(ng).map(([k, v]) => `${goalName(k)} ${v}`), 9)}.`);
  else if (s.targets.length) nx.push(`Set targets for ${monthLong(next)} (suggest keeping: ${list(s.targets.map(t => `${goalName(t.id)} ${Math.max(t.t, t.d)}`), 9)}).`);
  if (alerts.length) nx.push(`Renew expiring CDL / med cards: ${list(alerts.map(a => a.split(' — ')[0]), 5)}.`);
  if (hiredUninsured.length || checking.length) nx.push(`Follow up with insurance for ${list([...new Set([...hiredUninsured, ...checking].map(d => d.name))], 5)}.`);
  const pipeNames = pipeline.filter(d => docProgress(d).done < docProgress(d).total).map(d => d.name);
  if (pipeNames.length) nx.push(`Complete hiring files for ${list(pipeNames, 5)}.`);
  if (!nx.length) nx.push('Continue routine inspections, trainings and audits; set monthly targets on the Goals page.');

  return { summary: sum.join(' '), achievements: bullet(ach), challenges: bullet(ch), next: bullet(nx) };
}

function reportIsEmpty(r) { return !r || REPORT_KEYS.every(k => !(r[k] || '').trim()); }
const REPORT_KEYS = ['summary', 'achievements', 'challenges', 'next'];

// Write last month's report automatically once the month is over (only if you haven't written it).
function autoWritePastReports() {
  const last = addMonths(ym(new Date()), -1);
  const hasData = state.entries.some(e => e.date.startsWith(last)) || state.drivers.some(d => (d.applied || '').startsWith(last) || (d.hired || '').startsWith(last));
  if (!hasData || !reportIsEmpty(state.reports[last])) return;
  state.reports[last] = { ...writeReport(last), auto: true, autoAt: today() };
  save();
  setTimeout(() => toast(`${monthLong(last)} report was written automatically`), 800);
}

// ---------- Settings
function viewSettings(v) {
  const p = state.profile, st = state.settings;
  const theme = ls.get(THEME) || 'system';
  v.innerHTML = `<div class="grid">
    <section class="card s6">
      <div class="card-head"><div><h3>Profile</h3><p>Shown in the sidebar and on monthly reports</p></div></div>
      <div class="form-grid">
        <label class="f span-2"><span>Full name</span><input class="input" id="pName" value="${esc(p.name)}" placeholder="Your name"></label>
        <label class="f"><span>Position</span><input class="input" id="pPos" value="${esc(p.position)}"></label>
        <label class="f"><span>Company / department</span><input class="input" id="pCo" value="${esc(p.company)}" placeholder="e.g. Safety department"></label>
      </div>
    </section>
    <section class="card s6">
      <div class="card-head"><div><h3>Appearance & security</h3></div></div>
      <div class="set-row"><div><b>Theme</b><p>Follow the system or pick one</p></div>
        <div class="seg-ctl">${[['system', 'System'], ['light', 'Light'], ['dark', 'Dark']].map(([k, l]) => `<label><input type="radio" name="theme" value="${k}" ${theme === k ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div></div>
      <div class="set-row"><div><b>Auto-lock</b><p>Lock after a period of inactivity</p></div>
        <select class="select" id="autoLock">${[[5, '5 minutes'], [15, '15 minutes'], [30, '30 minutes'], [60, '1 hour'], [0, 'Never']].map(([k, l]) => `<option value="${k}" ${num(st.autoLock) === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
      <div class="set-row"><div><b>Lock now</b><p>Shortcut: Ctrl + L</p></div><button class="btn ghost" id="lockNow">${icon('lock')}Lock</button></div>
    </section>
    <section class="card s12">
      <div class="card-head"><div><h3>Backup & data</h3><p>Your data is stored in your private Turso database and syncs automatically. A backup file is a readable copy — keep it somewhere safe.</p></div></div>
      <div class="set-row"><div><b>Download backup</b><p>${plural(state.entries.length, 'activity', 'activities')}, ${plural(state.drivers.length, 'driver')}</p></div><button class="btn ghost" id="exp">${icon('download')}Download</button></div>
      <div class="set-row"><div><b>Restore from backup</b><p>Replaces the current data with the backup’s contents</p></div><label class="btn ghost">${icon('upload')}Choose file<input type="file" id="imp" accept=".json,application/json" hidden></label></div>
      <div class="set-row"><div><b>Demo data</b><p>Fill the app with sample activities and drivers to explore it</p></div><button class="btn ghost" id="demo">${icon('spark')}Load demo data</button></div>
      <div class="set-row"><div><b>Erase all data</b><p>Permanently delete every record from the database</p></div><button class="btn ghost danger" id="wipe">${icon('trash')}Erase</button></div>
    </section>
  </div>`;
  const bindP = (id, k) => { $(id, v).oninput = debounce(e => { p[k] = e.target.value.trim(); save(); renderNav(); }, 400); };
  bindP('#pName', 'name'); bindP('#pPos', 'position'); bindP('#pCo', 'company');
  $$('input[name=theme]', v).forEach(r => r.onchange = () => applyTheme(r.value));
  $('#autoLock', v).onchange = e => { st.autoLock = +e.target.value; save(); toast('Auto-lock updated'); };
  $('#lockNow', v).onclick = lock;
  $('#exp', v).onclick = async () => {
    try {
      await flush();
      const data = await api('/backup');
      download(`safety-progress-backup-${today()}.json`, JSON.stringify(data, null, 2), 'application/json');
      toast('Backup downloaded');
    } catch (err) { if (err instanceof AuthError) expired(); else toast(err.message, 'error'); }
  };
  $('#imp', v).onchange = async e => {
    const file = e.target.files[0]; e.target.value = '';
    if (!file) return;
    let data;
    try {
      const json = JSON.parse(await file.text());
      if (json.app !== 'safety-progress' || !json.data) throw new Error('not a backup');
      data = normalize(json.data);
    } catch (err) { console.error(err); toast('That file is not a Safety Progress backup.', 'error'); return; }
    if (!(await confirmDialog('Restore backup?', `This replaces all current data with ${plural(data.entries.length, 'activity', 'activities')} and ${plural(data.drivers.length, 'driver')} from ${file.name}.`, 'Restore'))) return;
    try {
      clearTimeout(syncTimer);
      await api('/restore', { method: 'POST', body: { app: 'safety-progress', data } });
      await loadFromServer(); toast('Backup restored'); render();
    } catch (err) { if (err instanceof AuthError) expired(); else toast(err.message, 'error'); }
  };
  $('#demo', v).onclick = loadDemo;
  $('#wipe', v).onclick = async () => {
    if (await confirmDialog('Erase all data?', 'All activities, drivers, goals and reports will be permanently deleted from this browser. Download a backup first if you might need them.', 'Erase everything')) {
      try {
        clearTimeout(syncTimer);
        const fresh = emptyState(); fresh.profile = state.profile; fresh.settings = state.settings;
        await api('/restore', { method: 'POST', body: { app: 'safety-progress', data: fresh } });
        await loadFromServer(); toast('All data erased'); render();
      } catch (err) { if (err instanceof AuthError) expired(); else toast(err.message, 'error'); }
    }
  };
}

// ---------------------------------------------------------------- demo data
async function loadDemo() {
  if ((state.entries.length || state.drivers.length) && !(await confirmDialog('Load demo data?', 'Sample activities and drivers will be added next to your existing records. You can erase everything later in Settings.', 'Add demo data'))) return;
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)];
  const T = {
    inspection: ['Pre-trip inspection spot check', 'DOT Level-style yard inspection', 'Trailer brake & tire check', 'Reefer unit safety inspection', 'DVIR review & follow-up'],
    training: ['Safety meeting: winter driving', 'New driver orientation', 'Defensive driving refresher', 'Hours-of-service training', 'Cargo securement training'],
    compliance: ['DQ file review', 'Annual MVR review', 'Updated driver qualification files', 'Insurance certificate update'],
    audit: ['ELD / HOS log audit', 'Fuel receipt vs. log audit', 'Monthly DQ file audit', 'IFTA records check'],
    admin: ['Safety committee meeting', 'Monthly KPI report to management', 'Updated accident register', 'Policy manual revision'],
    testing: ['Random drug test selection', 'Clearinghouse annual queries', 'Post-accident test coordination', 'Supervisor reasonable-suspicion training'],
    action: ['Installed backup camera on unit 214', 'Driver coaching after speeding alert', 'Replaced worn mud flaps', 'Fixed dock lighting'],
    incident: ['Backing incident review — dock 4', 'Near-miss: lane departure alert', 'Cargo damage claim investigation', 'Minor fender bender review'],
  };
  const sites = ['Main terminal', 'Yard 2', 'Chicago drop yard', 'Dallas terminal', 'Office'];
  const notes = ['', '', 'Follow up next week.', 'All drivers signed attendance sheet.', 'Two defects written up and repaired same day.', 'Shared findings with dispatch.'];
  const now = new Date(), nowM = ym(now);
  const weights = { inspection: 9, training: 4, compliance: 4, audit: 3, admin: 3, testing: 2, action: 3, incident: 1 };
  for (let k = -5; k <= 0; k++) {
    const m = addMonths(nowM, k), N = daysIn(m), lastDay = k === 0 ? now.getDate() : N;
    const goals = { inspection: 10, training: 4, compliance: 4, audit: 3, admin: 3, testing: 2, action: 3, hires: 3 };
    state.goals[m] = state.goals[m] || goals;
    CATS.forEach(c => {
      const n = Math.max(0, Math.round(weights[c.id] * (0.7 + Math.random() * 0.6) * (k === 0 ? lastDay / N : 1) + (k * 0.15)));
      for (let i = 0; i < n; i++) {
        const day = 1 + rnd(lastDay);
        const st = k === 0 && Math.random() < 0.2 ? (Math.random() < 0.5 ? 'progress' : 'planned') : 'done';
        state.entries.push({
          id: uid(), date: `${m}-${pad(day)}`, category: c.id, status: st, title: pick(T[c.id]), site: pick(sites),
          hours: String([0.5, 1, 1.5, 2, 3][rnd(5)]), people: c.id === 'training' ? String(4 + rnd(14)) : '', findings: ['inspection', 'audit', 'incident'].includes(c.id) ? String(rnd(4)) : '',
          priority: c.id === 'incident' ? 'high' : 'medium', notes: pick(notes), createdAt: new Date().toISOString(),
        });
      }
    });
    if (k === 0) for (let i = 0; i < 3; i++) {
      const day = Math.min(N, now.getDate() + 1 + rnd(Math.max(1, N - now.getDate())));
      if (day > now.getDate()) state.entries.push({ id: uid(), date: `${m}-${pad(day)}`, category: pick(['training', 'audit', 'inspection']), status: 'planned', title: 'Scheduled: ' + pick(T.training), site: 'Main terminal', hours: '', people: '', findings: '', priority: 'medium', notes: '', createdAt: new Date().toISOString() });
    }
  }
  const names = ['Michael Brooks', 'Daniel Reyes', 'Aziz Karimov', 'Robert Hall', 'Javier Morales', 'Kevin O’Neal', 'Sardor Tursunov', 'Chris Walker', 'Anthony Price', 'Bekzod Aliyev', 'Marcus Lee'];
  const stages = ['applicant', 'applicant', 'onboarding', 'onboarding', 'hired', 'hired', 'hired', 'hired', 'rejected', 'applicant', 'onboarding'];
  const demoCos = [['Blue Line Transport LLC', '3124587', '1123456'], ['Great Plains Freight Inc', '2987114', '1034982'], ['Lone Star Carriers', '3550291', '1209331']]
    .map(([name, dot, mc]) => ({ id: uid(), name, dot, mc, contact: '', phone: '', email: '', notes: '', createdAt: new Date().toISOString() }));
  state.companies.push(...demoCos);
  const firstDemoDriver = state.drivers.length;
  names.forEach((name, i) => {
    const stage = stages[i];
    const applied = ymd(new Date(now.getFullYear(), now.getMonth(), now.getDate() - rnd(150)));
    const hired = stage === 'hired' ? ymd(new Date(Math.min(Date.now(), dateObj(applied).getTime() + (7 + rnd(20)) * 86400000))) : '';
    const docs = {};
    DOCS.forEach(k => {
      let status = stage === 'hired' ? 'done' : stage === 'onboarding' ? pick(['done', 'done', 'pending', 'missing']) : stage === 'rejected' ? pick(['done', 'issue', 'missing']) : pick(['done', 'pending', 'missing', 'missing']);
      let date = '';
      if (k.id === 'cdl') date = ymd(new Date(now.getFullYear() + 1 + rnd(3), rnd(12), 1 + rnd(27)));
      if (k.id === 'med') date = ymd(new Date(now.getFullYear(), now.getMonth(), now.getDate() + (i % 4 === 0 ? 12 + rnd(15) : 60 + rnd(400))));
      if (!['cdl', 'med'].includes(k.id) && status === 'done') date = applied;
      if (k.id === 'contract' && stage !== 'hired' && status === 'done') status = 'pending';
      docs[k.id] = { status, date: status === 'missing' ? '' : date, note: status === 'issue' ? 'Needs review — see driver notes.' : status === 'pending' ? 'Requested, waiting for response.' : '' };
    });
    state.drivers.push(normDriver({
      id: uid(), name, phone: `(${200 + rnd(700)}) 555-${1000 + rnd(9000)}`, email: '', unit: stage === 'hired' ? String(100 + rnd(300)) : '',
      type: pick(['owner', 'company', 'company', 'lease']), stage, applied, hired,
      notes: stage === 'rejected' ? 'Did not meet experience requirement.' : stage === 'applicant' ? 'Phone screen done, interested in regional routes.' : '',
      docs, createdAt: new Date().toISOString(), companyId: stage === 'rejected' ? '' : demoCos[i % 3].id,
      insurance: stage === 'hired' ? { status: i === 4 ? 'checking' : 'insured', policy: 'POL-' + (10000 + rnd(89999)), date: hired, note: i === 4 ? 'Waiting on underwriter — MVR has 1 violation.' : '' }
        : stage === 'onboarding' ? { status: 'checking', policy: '', date: today(), note: 'Submitted to insurance agent.' } : { status: 'not', policy: '', date: '', note: '' },
    }));
  });
  const demoDrivers = state.drivers.slice(firstDemoDriver).filter(d => d.stage === 'hired');
  state.entries.filter(e => ['training', 'incident', 'compliance', 'action'].includes(e.category)).slice(-14)
    .forEach((e, i) => { if (demoDrivers.length) e.driverId = demoDrivers[i % demoDrivers.length].id; });
  await save();
  toast('Demo data loaded');
  render();
}

// ---------------------------------------------------------------- boot
function startApp() {
  $('#app').hidden = false;
  setSync('ok', 'All changes saved');
  cur = ym(new Date());
  lastAct = Date.now();
  if (!state.profile.name) state.profile.name = '';
  applyTheme(ls.get(THEME) || 'system');
  render();
  autoWritePastReports();
}

async function boot() {
  try {
    const { authenticated } = await api('/session');
    if (authenticated) {
      await loadFromServer();
      $('#login').hidden = true;
      startApp();
      return;
    }
  } catch (err) {
    if (!(err instanceof AuthError)) { showLogin('Cannot reach the server. Check your connection and reload.'); return; }
  }
  showLogin();
}

function initShell() {
  $('#lockBtn').innerHTML = icon('lock');
  $('#prevM').innerHTML = icon('chevL');
  $('#nextM').innerHTML = icon('chevR');
  $('#prevM').onclick = () => { cur = addMonths(cur, -1); logFilter.day = ''; render(); };
  $('#nextM').onclick = () => { cur = addMonths(cur, 1); logFilter.day = ''; render(); };
  $('#mLabel').onclick = () => { cur = ym(new Date()); logFilter.day = ''; render(); };
  $('#lockBtn').onclick = lock;
  $('#themeBtn').onclick = () => applyTheme(isDark() ? 'light' : 'dark');
  $('#addBtn').onclick = onAdd;
  addEventListener('hashchange', () => { if (state) { render(); scrollTo(0, 0); } });
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => { if (state) applyTheme(ls.get(THEME) || 'system'); });
  addEventListener('resize', debounce(() => { if (state && route() === 'dashboard' && !modals.length) render(); }, 200));
  addEventListener('scroll', () => $('.topbar').classList.toggle('scrolled', scrollY > 4), { passive: true });
  addEventListener('keydown', e => {
    if (!state) return;
    if (e.key === 'Escape' && modals.length) { modals[modals.length - 1](); return; }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'l') { e.preventDefault(); lock(); return; }
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);
    if (!typing && !modals.length && e.key.toLowerCase() === 'n' && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); onAdd(); }
  });
  addEventListener('visibilitychange', () => { if (document.hidden && state) flush(); });
  addEventListener('pagehide', () => {
    if (!state || !synced || syncing) return;
    const changes = computeChanges(clone(state));
    if (changes) api('/sync', { method: 'POST', body: changes, keepalive: true }).catch(() => {});
  });
  addEventListener('beforeunload', e => { if (hasUnsaved()) { e.preventDefault(); e.returnValue = ''; } });
  addEventListener('online', () => { if (state) flush(); });
}

initShell();
initLogin();
$('#themeBtn').innerHTML = icon(isDark() ? 'sun' : 'moon');
boot();
})();
