import { createClient } from '@libsql/client';

const url = process.env.TURSO_DATABASE_URL;
if (!url) {
  console.error('Missing TURSO_DATABASE_URL. Copy .env.example to .env and fill it in.');
  process.exit(1);
}

export const db = createClient({ url, authToken: process.env.TURSO_AUTH_TOKEN || undefined });

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS companies (
    id          TEXT PRIMARY KEY,
    name        TEXT NOT NULL,
    dot         TEXT NOT NULL DEFAULT '',
    mc          TEXT NOT NULL DEFAULT '',
    contact     TEXT NOT NULL DEFAULT '',
    phone       TEXT NOT NULL DEFAULT '',
    email       TEXT NOT NULL DEFAULT '',
    notes       TEXT NOT NULL DEFAULT '',
    created_at  TEXT NOT NULL,
    updated_at  TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS drivers (
    id          TEXT PRIMARY KEY,
    name        TEXT NOT NULL,
    phone       TEXT NOT NULL DEFAULT '',
    email       TEXT NOT NULL DEFAULT '',
    unit        TEXT NOT NULL DEFAULT '',
    type        TEXT NOT NULL DEFAULT 'company',
    stage       TEXT NOT NULL DEFAULT 'applicant',
    applied     TEXT NOT NULL DEFAULT '',
    hired       TEXT NOT NULL DEFAULT '',
    company_id  TEXT,
    notes       TEXT NOT NULL DEFAULT '',
    ins_status  TEXT NOT NULL DEFAULT 'not',
    ins_policy  TEXT NOT NULL DEFAULT '',
    ins_date    TEXT NOT NULL DEFAULT '',
    ins_note    TEXT NOT NULL DEFAULT '',
    created_at  TEXT NOT NULL,
    updated_at  TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS idx_drivers_company ON drivers(company_id)`,
  `CREATE TABLE IF NOT EXISTS driver_documents (
    driver_id   TEXT NOT NULL,
    doc         TEXT NOT NULL,
    status      TEXT NOT NULL DEFAULT 'missing',
    date        TEXT NOT NULL DEFAULT '',
    note        TEXT NOT NULL DEFAULT '',
    PRIMARY KEY (driver_id, doc)
  )`,
  `CREATE TABLE IF NOT EXISTS activities (
    id          TEXT PRIMARY KEY,
    date        TEXT NOT NULL,
    category    TEXT NOT NULL,
    status      TEXT NOT NULL,
    title       TEXT NOT NULL,
    site        TEXT NOT NULL DEFAULT '',
    hours       REAL,
    people      INTEGER,
    findings    INTEGER,
    priority    TEXT NOT NULL DEFAULT 'medium',
    driver_id   TEXT,
    notes       TEXT NOT NULL DEFAULT '',
    created_at  TEXT NOT NULL,
    updated_at  TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS idx_activities_date ON activities(date)`,
  `CREATE INDEX IF NOT EXISTS idx_activities_driver ON activities(driver_id)`,
  `CREATE TABLE IF NOT EXISTS goals (
    month   TEXT NOT NULL,
    key     TEXT NOT NULL,
    target  INTEGER,
    note    TEXT NOT NULL DEFAULT '',
    PRIMARY KEY (month, key)
  )`,
  `CREATE TABLE IF NOT EXISTS reports (
    month         TEXT PRIMARY KEY,
    summary       TEXT NOT NULL DEFAULT '',
    achievements  TEXT NOT NULL DEFAULT '',
    challenges    TEXT NOT NULL DEFAULT '',
    next_plan     TEXT NOT NULL DEFAULT '',
    auto          INTEGER NOT NULL DEFAULT 0,
    updated_at    TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS settings (
    key    TEXT PRIMARY KEY,
    value  TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS sessions (
    token_hash  TEXT PRIMARY KEY,
    created_at  INTEGER NOT NULL,
    expires_at  INTEGER NOT NULL,
    user_agent  TEXT NOT NULL DEFAULT ''
  )`,
];

export async function migrate() {
  await db.batch(SCHEMA, 'write');
}
