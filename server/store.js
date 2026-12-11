import { db } from './db.js';
import * as C from './constants.js';

export class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

// ---------------------------------------------------------------- validation helpers
const NOTE = 5000;
const now = () => new Date().toISOString();
const str = (v, max = 200) => (v == null ? '' : String(v).slice(0, max));
const date = v => (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : '');
const pick = (v, list, def) => (list.includes(v) ? v : def);
const numOrNull = (v, int = false) => {
  if (v === '' || v == null) return null;
  const n = Number(v);
  if (!Number.isFinite(n) || n < 0 || n > 100000) return null;
  return int ? Math.round(n) : Math.round(n * 100) / 100;
};
const iso = v => (typeof v === 'string' && v.length <= 40 ? v : null);
const arr = v => (Array.isArray(v) ? v : []);
const obj = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
function id(v) {
  const s = String(v ?? '');
  if (!/^[A-Za-z0-9_-]{1,64}$/.test(s)) throw new HttpError(400, 'Invalid id');
  return s;
}
function month(v) {
  if (!/^\d{4}-\d{2}$/.test(v)) throw new HttpError(400, 'Invalid month');
  return v;
}
const optId = v => (v ? id(v) : null);

// ---------------------------------------------------------------- statement builders
function companyStmt(c) {
  return {
    sql: `INSERT INTO companies (id, name, dot, mc, contact, phone, email, notes, created_at, updated_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          ON CONFLICT(id) DO UPDATE SET name = excluded.name, dot = excluded.dot, mc = excluded.mc, contact = excluded.contact,
            phone = excluded.phone, email = excluded.email, notes = excluded.notes, updated_at = excluded.updated_at`,
    args: [id(c.id), str(c.name, 120) || 'Untitled company', str(c.dot, 20), str(c.mc, 20), str(c.contact, 80), str(c.phone, 40), str(c.email, 120), str(c.notes, NOTE), iso(c.createdAt) || now(), now()],
  };
}

function driverStmts(d) {
  const did = id(d.id);
  const ins = obj(d.insurance);
  const docs = obj(d.docs);
  return [
    {
      sql: `INSERT INTO drivers (id, name, phone, email, unit, type, stage, applied, hired, company_id, notes, ins_status, ins_policy, ins_date, ins_note, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON CONFLICT(id) DO UPDATE SET name = excluded.name, phone = excluded.phone, email = excluded.email, unit = excluded.unit,
              type = excluded.type, stage = excluded.stage, applied = excluded.applied, hired = excluded.hired, company_id = excluded.company_id,
              notes = excluded.notes, ins_status = excluded.ins_status, ins_policy = excluded.ins_policy, ins_date = excluded.ins_date,
              ins_note = excluded.ins_note, updated_at = excluded.updated_at`,
      args: [did, str(d.name, 120) || 'Unnamed driver', str(d.phone, 40), str(d.email, 120), str(d.unit, 40),
        pick(d.type, C.DRIVER_TYPES, 'company'), pick(d.stage, C.STAGES, 'applicant'), date(d.applied), date(d.hired), optId(d.companyId),
        str(d.notes, NOTE), pick(ins.status, C.INSURANCE, 'not'), str(ins.policy, 60), date(ins.date), str(ins.note, NOTE), iso(d.createdAt) || now(), now()],
    },
    ...C.DOCS.map(k => {
      const x = obj(docs[k]);
      return {
        sql: `INSERT INTO driver_documents (driver_id, doc, status, date, note) VALUES (?, ?, ?, ?, ?)
              ON CONFLICT(driver_id, doc) DO UPDATE SET status = excluded.status, date = excluded.date, note = excluded.note`,
        args: [did, k, pick(x.status, C.DOC_STATUS, 'missing'), date(x.date), str(x.note, NOTE)],
      };
    }),
  ];
}

function entryStmt(e) {
  const d = date(e.date);
  if (!d) throw new HttpError(400, 'Activity is missing a valid date');
  return {
    sql: `INSERT INTO activities (id, date, category, status, title, site, hours, people, findings, priority, driver_id, notes, created_at, updated_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          ON CONFLICT(id) DO UPDATE SET date = excluded.date, category = excluded.category, status = excluded.status, title = excluded.title,
            site = excluded.site, hours = excluded.hours, people = excluded.people, findings = excluded.findings, priority = excluded.priority,
            driver_id = excluded.driver_id, notes = excluded.notes, updated_at = excluded.updated_at`,
    args: [id(e.id), d, pick(e.category, C.CATEGORIES, 'admin'), pick(e.status, C.ENTRY_STATUS, 'done'), str(e.title, 160) || 'Untitled activity',
      str(e.site, 80), numOrNull(e.hours), numOrNull(e.people, true), numOrNull(e.findings, true), pick(e.priority, C.PRIORITY, 'medium'),
      optId(e.driverId), str(e.notes, NOTE), iso(e.createdAt) || now(), now()],
  };
}

function goalStmts(m, targets, notes) {
  m = month(m);
  targets = obj(targets); notes = obj(notes);
  const stmts = [{ sql: 'DELETE FROM goals WHERE month = ?', args: [m] }];
  for (const key of [...C.GOAL_KEYS, '_month']) {
    const t = key === '_month' ? null : numOrNull(targets[key], true);
    const n = str(notes[key], NOTE);
    if ((t && t > 0) || n) stmts.push({ sql: 'INSERT INTO goals (month, key, target, note) VALUES (?, ?, ?, ?)', args: [m, key, t && t > 0 ? Math.min(t, 999) : null, n] });
  }
  return stmts;
}

function reportStmt(m, r) {
  m = month(m); r = obj(r);
  const f = C.REPORT_FIELDS.map(k => str(r[k], 20000));
  if (f.every(x => !x.trim())) return { sql: 'DELETE FROM reports WHERE month = ?', args: [m] };
  return {
    sql: `INSERT INTO reports (month, summary, achievements, challenges, next_plan, auto, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)
          ON CONFLICT(month) DO UPDATE SET summary = excluded.summary, achievements = excluded.achievements, challenges = excluded.challenges,
            next_plan = excluded.next_plan, auto = excluded.auto, updated_at = excluded.updated_at`,
    args: [m, ...f, r.auto ? 1 : 0, now()],
  };
}

const cleanProfile = p => ({ name: str(obj(p).name, 80), position: str(obj(p).position, 80), company: str(obj(p).company, 120) });
const cleanSettings = s => ({ autoLock: pick(Number(obj(s).autoLock), C.AUTO_LOCK, 15) });
const settingStmt = (key, value) => ({
  sql: 'INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
  args: [key, JSON.stringify(value)],
});

// ---------------------------------------------------------------- read
export async function loadState() {
  const [co, dr, docs, en, go, rep, set] = await db.batch([
    'SELECT * FROM companies ORDER BY name',
    'SELECT * FROM drivers ORDER BY name',
    'SELECT * FROM driver_documents',
    'SELECT * FROM activities ORDER BY date, created_at',
    'SELECT * FROM goals',
    'SELECT * FROM reports',
    'SELECT * FROM settings',
  ], 'read');

  const docsBy = {};
  for (const r of docs.rows) (docsBy[r.driver_id] ||= {})[r.doc] = { status: r.status, date: r.date, note: r.note };

  const goals = {}, goalNotes = {};
  for (const r of go.rows) {
    if (r.target != null && r.key !== '_month') (goals[r.month] ||= {})[r.key] = Number(r.target);
    if (r.note) (goalNotes[r.month] ||= {})[r.key] = r.note;
  }
  const reports = {};
  for (const r of rep.rows) reports[r.month] = { summary: r.summary, achievements: r.achievements, challenges: r.challenges, next: r.next_plan, auto: !!r.auto, autoAt: r.auto ? String(r.updated_at).slice(0, 10) : '' };

  const kv = Object.fromEntries(set.rows.map(r => { try { return [r.key, JSON.parse(r.value)]; } catch { return [r.key, null]; } }));
  const s = v => (v == null ? '' : String(v));

  return {
    version: 3,
    companies: co.rows.map(r => ({ id: r.id, name: r.name, dot: r.dot, mc: r.mc, contact: r.contact, phone: r.phone, email: r.email, notes: r.notes, createdAt: r.created_at })),
    drivers: dr.rows.map(r => ({
      id: r.id, name: r.name, phone: r.phone, email: r.email, unit: r.unit, type: r.type, stage: r.stage, applied: r.applied, hired: r.hired,
      companyId: r.company_id || '', notes: r.notes, createdAt: r.created_at,
      insurance: { status: r.ins_status, policy: r.ins_policy, date: r.ins_date, note: r.ins_note },
      docs: docsBy[r.id] || {},
    })),
    entries: en.rows.map(r => ({
      id: r.id, date: r.date, category: r.category, status: r.status, title: r.title, site: r.site,
      hours: s(r.hours), people: s(r.people), findings: s(r.findings), priority: r.priority, driverId: r.driver_id || '', notes: r.notes, createdAt: r.created_at,
    })),
    goals, goalNotes, reports,
    profile: { name: '', position: 'Safety Specialist', company: '', ...obj(kv.profile) },
    settings: { autoLock: 15, ...obj(kv.settings) },
  };
}

// ---------------------------------------------------------------- incremental sync
// payload: { companies|drivers|entries: { upsert: [], delete: [ids] }, goals: { 'YYYY-MM': { targets, notes } },
//            reports: { 'YYYY-MM': {...} }, profile, settings }
export async function applySync(p) {
  p = obj(p);
  const stmts = [];
  const coll = k => ({ upsert: arr(obj(p[k]).upsert), del: arr(obj(p[k]).delete).map(id) });
  const companies = coll('companies'), drivers = coll('drivers'), entries = coll('entries');

  companies.upsert.forEach(c => stmts.push(companyStmt(obj(c))));
  drivers.upsert.forEach(d => stmts.push(...driverStmts(obj(d))));
  entries.upsert.forEach(e => stmts.push(entryStmt(obj(e))));

  entries.del.forEach(x => stmts.push({ sql: 'DELETE FROM activities WHERE id = ?', args: [x] }));
  drivers.del.forEach(x => stmts.push(
    { sql: 'DELETE FROM driver_documents WHERE driver_id = ?', args: [x] },
    { sql: 'UPDATE activities SET driver_id = NULL WHERE driver_id = ?', args: [x] },
    { sql: 'DELETE FROM drivers WHERE id = ?', args: [x] },
  ));
  companies.del.forEach(x => stmts.push(
    { sql: 'UPDATE drivers SET company_id = NULL WHERE company_id = ?', args: [x] },
    { sql: 'DELETE FROM companies WHERE id = ?', args: [x] },
  ));

  for (const [m, g] of Object.entries(obj(p.goals))) stmts.push(...goalStmts(m, obj(g).targets, obj(g).notes));
  for (const [m, r] of Object.entries(obj(p.reports))) stmts.push(reportStmt(m, r));
  if (p.profile) stmts.push(settingStmt('profile', cleanProfile(p.profile)));
  if (p.settings) stmts.push(settingStmt('settings', cleanSettings(p.settings)));

  if (stmts.length > 20000) throw new HttpError(413, 'Too many changes in one request');
  if (stmts.length) await db.batch(stmts, 'write');
  return stmts.length;
}

// ---------------------------------------------------------------- full replace (restore / erase)
export async function replaceAll(data) {
  data = obj(data);
  const stmts = ['DELETE FROM driver_documents', 'DELETE FROM activities', 'DELETE FROM drivers', 'DELETE FROM companies', 'DELETE FROM goals', 'DELETE FROM reports', 'DELETE FROM settings'];
  arr(data.companies).forEach(c => stmts.push(companyStmt(obj(c))));
  arr(data.drivers).forEach(d => stmts.push(...driverStmts(obj(d))));
  arr(data.entries).forEach(e => stmts.push(entryStmt(obj(e))));
  const months = new Set([...Object.keys(obj(data.goals)), ...Object.keys(obj(data.goalNotes))]);
  months.forEach(m => stmts.push(...goalStmts(m, obj(data.goals)[m], obj(data.goalNotes)[m])));
  for (const [m, r] of Object.entries(obj(data.reports))) stmts.push(reportStmt(m, r));
  stmts.push(settingStmt('profile', cleanProfile(data.profile)), settingStmt('settings', cleanSettings(data.settings)));
  await db.batch(stmts, 'write');
}

export async function isEmpty() {
  const rs = await db.execute('SELECT (SELECT COUNT(*) FROM activities) + (SELECT COUNT(*) FROM drivers) + (SELECT COUNT(*) FROM companies) AS n');
  return Number(rs.rows[0].n) === 0;
}
