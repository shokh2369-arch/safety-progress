# Safety Progress

Private workspace for the logistics safety department. It covers the activity log, hiring (driver documents), insurance, companies, driver pages, goals, progress charts and a monthly report that can write itself.

- **Frontend:** `public/` (plain HTML/CSS/JS, no build step)
- **Backend:** `server/` (Node.js + Express)
- **Database:** [Turso](https://turso.tech) (libSQL / SQLite)

## 1. Create the Turso database

Install the Turso CLI (https://docs.turso.tech/cli/installation), then run:

```bash
turso auth login
turso db create safety-progress
turso db show safety-progress --url      # → TURSO_DATABASE_URL
turso db tokens create safety-progress   # → TURSO_AUTH_TOKEN
```

The server creates its tables automatically on first start.

## 2. Configure

```bash
npm install
cp .env.example .env
npm run hash-password        # type the login password → copy the PASSWORD_HASH line into .env
```

Fill `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` in `.env`. The password itself is never stored. The server only keeps a salted scrypt hash.

To change the password later, run `npm run hash-password` again, replace `PASSWORD_HASH`, and restart.

## 3. Run

```bash
npm start          # production
npm run dev        # restarts on file changes
```

Open http://localhost:3000.

For local testing without Turso, set `TURSO_DATABASE_URL=file:data/local.db` and leave the token empty.

## 4. Deploy

It runs on any Node.js 22+ host (Render, Railway, Fly.io, a VPS):

- Build command: `npm install`
- Start command: `npm start`
- Environment variables: `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN`, `PASSWORD_HASH`, `NODE_ENV=production`, `TRUST_PROXY=1`
- Always serve it over **HTTPS**. In production the session cookie is marked `Secure`.

## Security

- **Login:** the password is checked on the server against a scrypt hash. After 5 wrong attempts, login is blocked with increasing lockout times.
- **Sessions:** a random token in an `HttpOnly`, `SameSite=Strict` cookie. Only its SHA-256 hash is stored in the `sessions` table. Sessions slide to 12 hours, and the app also auto-locks after inactivity (Settings).
- **API protection:** every `/api` data route requires a session. Writes must be same-origin JSON.
- **Headers:** a strict Content-Security-Policy and the other usual security headers are set.
- **Input checks:** all input is validated, enums are whitelisted, lengths are capped, and SQL statements are parameterised.

## Data model

| Table | Contents |
|---|---|
| `companies` | name, DOT #, MC #, contact, phone, email, notes |
| `drivers` | profile, type (owner / company / lease), hiring stage, hire date, company, notes, insurance status / policy / date / note |
| `driver_documents` | one row per driver × document (CDL, med card, Clearinghouse, MVR, PSP, drug test, application, contract), with status, date and note |
| `activities` | the activity log, optionally linked to a driver |
| `goals` | monthly targets and notes per category (plus drivers hired) |
| `reports` | monthly report text (summary, achievements, challenges, next month's plan), including whether it was auto-written |
| `settings` | profile and preferences |
| `sessions` | login sessions (token hashes) |

## API

| Method | Path | |
|---|---|---|
| POST | `/api/login` | `{ password }` → sets session cookie |
| POST | `/api/logout` | |
| GET | `/api/session` | `{ authenticated }` |
| GET | `/api/state` | all data |
| POST | `/api/sync` | incremental changes (`upsert` / `delete` per collection, goals, reports, profile, settings) |
| GET | `/api/backup` | download everything as JSON |
| POST | `/api/restore` | replace everything from a backup |
| GET | `/api/health` | DB connectivity check |
| GET | `/health` | Lightweight keep-alive (no DB); self-pinged when `SELF_PING_URL` / `RENDER_EXTERNAL_URL` is set |
