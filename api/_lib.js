// Felles kode for API-et: database, økter og hjelpefunksjoner.
// Filer som starter med _ blir ikke egne endepunkter på Vercel.
import pg from 'pg';
import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';

const URL = process.env.DATABASE_URL || process.env.POSTGRES_URL || '';
const local = /localhost|127\.0\.0\.1/.test(URL);
let pool = globalThis.__fsPool;
if (!pool && URL) {
  pool = new pg.Pool({
    connectionString: URL,
    ssl: local ? false : { rejectUnauthorized: false },
    max: 3,
    idleTimeoutMillis: 10000,
    connectionTimeoutMillis: 10000
  });
  globalThis.__fsPool = pool;
}

export async function q(text, params) {
  if (!pool) throw Object.assign(new Error('DATABASE_URL mangler'), { status: 500, publicMsg: 'Databasen er ikke koblet til ennå.' });
  await ensureSchema();
  return pool.query(text, params);
}

// Tabellene lages automatisk første gang. Endringer her skal alltid være
// tilleggsendringer (IF NOT EXISTS), slik at data og innlogginger aldri forsvinner.
let schemaReady = globalThis.__fsSchema || null;
function ensureSchema() {
  if (schemaReady) return schemaReady;
  schemaReady = globalThis.__fsSchema = pool.query(`
    CREATE TABLE IF NOT EXISTS fs_grupper (
      id SERIAL PRIMARY KEY,
      kode TEXT UNIQUE NOT NULL,
      navn TEXT NOT NULL DEFAULT 'Min gruppe',
      opprettet TIMESTAMPTZ NOT NULL DEFAULT now()
    );
    CREATE TABLE IF NOT EXISTS fs_brukere (
      id SERIAL PRIMARY KEY,
      brukernavn TEXT UNIQUE NOT NULL,
      passord TEXT NOT NULL,
      rolle TEXT NOT NULL DEFAULT 'elev',
      gruppe_id INTEGER REFERENCES fs_grupper(id) ON DELETE SET NULL,
      feil_forsok INTEGER NOT NULL DEFAULT 0,
      laast_til TIMESTAMPTZ,
      opprettet TIMESTAMPTZ NOT NULL DEFAULT now(),
      sist_inne TIMESTAMPTZ
    );
    CREATE TABLE IF NOT EXISTS fs_okter (
      token_hash TEXT PRIMARY KEY,
      bruker_id INTEGER NOT NULL REFERENCES fs_brukere(id) ON DELETE CASCADE,
      utloper TIMESTAMPTZ NOT NULL
    );
    CREATE TABLE IF NOT EXISTS fs_fremdrift (
      bruker_id INTEGER PRIMARY KEY REFERENCES fs_brukere(id) ON DELETE CASCADE,
      data JSONB NOT NULL DEFAULT '{}'::jsonb,
      rev INTEGER NOT NULL DEFAULT 0,
      oppdatert TIMESTAMPTZ NOT NULL DEFAULT now()
    );
    CREATE INDEX IF NOT EXISTS fs_okter_bruker ON fs_okter(bruker_id);
    CREATE INDEX IF NOT EXISTS fs_brukere_gruppe ON fs_brukere(gruppe_id);
  `).catch(e => { schemaReady = globalThis.__fsSchema = null; throw e; });
  return schemaReady;
}

const COOKIE = 'fs_okt';
const DAGER = 180;
const sha = s => crypto.createHash('sha256').update(s).digest('hex');

export function readCookie(req, name) {
  const h = req.headers.cookie || '';
  for (const part of h.split(';')) {
    const i = part.indexOf('=');
    if (i > 0 && part.slice(0, i).trim() === name) return decodeURIComponent(part.slice(i + 1).trim());
  }
  return null;
}
function secure(req) {
  const proto = req.headers['x-forwarded-proto'];
  return proto ? proto.includes('https') : !/localhost|127\.0\.0\.1/.test(req.headers.host || '');
}
export async function startSession(req, res, brukerId) {
  const token = crypto.randomBytes(32).toString('base64url');
  await q('INSERT INTO fs_okter (token_hash, bruker_id, utloper) VALUES ($1,$2, now() + interval \'' + DAGER + ' days\')', [sha(token), brukerId]);
  await q('DELETE FROM fs_okter WHERE utloper < now()');
  res.setHeader('Set-Cookie', `${COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${DAGER * 86400}${secure(req) ? '; Secure' : ''}`);
}
export async function endSession(req, res) {
  const t = readCookie(req, COOKIE);
  if (t) await q('DELETE FROM fs_okter WHERE token_hash=$1', [sha(t)]);
  res.setHeader('Set-Cookie', `${COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure(req) ? '; Secure' : ''}`);
}
export async function currentUser(req) {
  const t = readCookie(req, COOKIE);
  if (!t) return null;
  const r = await q(`SELECT b.id, b.brukernavn, b.rolle, b.gruppe_id, g.kode AS gruppekode, g.navn AS gruppenavn
    FROM fs_okter o JOIN fs_brukere b ON b.id=o.bruker_id LEFT JOIN fs_grupper g ON g.id=b.gruppe_id
    WHERE o.token_hash=$1 AND o.utloper > now()`, [sha(t)]);
  return r.rows[0] || null;
}

export async function body(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') { try { return JSON.parse(req.body); } catch { return {}; } }
  const chunks = []; let n = 0;
  for await (const c of req) { n += c.length; if (n > 600000) throw Object.assign(new Error('for stor'), { status: 413, publicMsg: 'For mye data.' }); chunks.push(c); }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'); } catch { return {}; }
}

export function send(res, status, obj) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(obj));
}

// Pakker inn et endepunkt: metode-sjekk, feilhåndtering og like-opphav-sjekk.
export function handler(methods, fn) {
  return async (req, res) => {
    try {
      if (!methods.includes(req.method)) return send(res, 405, { feil: 'Ikke tillatt.' });
      if (req.method !== 'GET') {
        const origin = req.headers.origin;
        if (origin) {
          let host; try { host = new globalThis.URL(origin).host; } catch { host = ''; }
          if (host !== req.headers.host) return send(res, 403, { feil: 'Ugyldig forespørsel.' });
        }
      }
      await fn(req, res);
    } catch (e) {
      console.error(e);
      send(res, e.status || 500, { feil: e.publicMsg || 'Noe gikk galt på serveren. Prøv igjen om litt.' });
    }
  };
}

export const normName = s => String(s || '').trim().toLowerCase();
export const validName = s => /^[a-zæøå0-9._-]{3,24}$/.test(s);
export const hash = p => bcrypt.hash(String(p), 10);
export const check = (p, h) => bcrypt.compare(String(p), h);
export function gruppekode() {
  const ord = ['STOVNER', 'LINJE5', 'PACHO', 'KING', 'NUNO', 'BALL', 'MÅL', 'BEKK'];
  return ord[crypto.randomInt(ord.length)].replace('Å', 'A') + '-' + String(crypto.randomInt(1000, 10000));
}
export function nyttPassord() {
  const ord = ['ball', 'mal', 'skudd', 'pasning', 'trening', 'kamp', 'bane', 'drakt'];
  return ord[crypto.randomInt(ord.length)] + crypto.randomInt(100, 1000);
}
