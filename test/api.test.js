// API-test mot lokal server. Kjør: BASE=http://localhost:3000 node test/api.test.js
const BASE = process.env.BASE || 'http://localhost:3000';
let fails = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { fails++; console.log('FEIL:', m); } else console.log('ok  ', m); };
function client() {
  let cookie = '';
  return async (path, opts = {}) => {
    const r = await fetch(BASE + path, { method: opts.method || (opts.body ? 'POST' : 'GET'), headers: { 'Content-Type': 'application/json', Cookie: cookie, ...(opts.headers || {}) }, body: opts.body ? JSON.stringify(opts.body) : undefined });
    const sc = r.headers.get('set-cookie'); if (sc) cookie = sc.split(';')[0].endsWith('=') ? '' : sc.split(';')[0];
    let j = {}; try { j = await r.json(); } catch {}
    return { s: r.status, j, cookie: () => cookie };
  };
}
const rnd = Math.random().toString(36).slice(2, 7);
const L = client(), E1 = client(), E2 = client(), L2 = client(), X = client();
let r;
r = await L('/api/meg'); ok(r.s === 401, 'ikke innlogget gir 401');
r = await L('/api/registrer', { body: { brukernavn: 'laerer' + rnd, passord: 'hemmelig1', kode: 'feilkode' } }); ok(r.s === 400, 'feil kode avvises');
r = await L('/api/registrer', { body: { brukernavn: 'laerer' + rnd, passord: 'hemmelig1', kode: process.env.LAERERKODE.toLowerCase() } }); ok(r.s === 200 && r.j.rolle === 'laerer', 'lærer registreres med lærerkode (små bokstaver ok)');
r = await L('/api/meg'); const kode = r.j.bruker && r.j.bruker.gruppekode; ok(r.s === 200 && /^[A-Z0-9]+-\d{4}$/.test(kode || ''), 'lærer får gruppekode ' + kode);
r = await E1('/api/registrer', { body: { brukernavn: 'Adam ' + rnd, passord: 'ball', kode } }); ok(r.s === 400, 'mellomrom i brukernavn avvises');
r = await E1('/api/registrer', { body: { brukernavn: 'adam' + rnd, passord: 'ba', kode } }); ok(r.s === 400, 'for kort passord avvises');
r = await E1('/api/registrer', { body: { brukernavn: 'Adam' + rnd, passord: 'ball', kode: kode.toLowerCase() } }); ok(r.s === 200 && r.j.rolle === 'elev', 'elev registreres med gruppekode');
r = await E2('/api/registrer', { body: { brukernavn: 'adam' + rnd, passord: 'ball2', kode } }); ok(r.s === 409, 'opptatt brukernavn (uansett store/små bokstaver)');
r = await E1('/api/meg'); ok(r.s === 200 && r.j.bruker.rolle === 'elev' && !r.j.bruker.gruppekode, 'elev ser ikke gruppekode');
const data = { kort: { navn: 'Adam', nr: '4' }, st: { stovner: { i: 13, done: true }, rommen: { i: 3, done: false } }, svar: { 'stovner.drom': { t: 'Drømmen min er å bli proff <script>' } } };
r = await E1('/api/lagre', { body: { data } }); ok(r.s === 200 && r.j.rev >= 1, 'elev lagrer fremdrift');
r = await E1('/api/meg'); ok(r.j.data.svar['stovner.drom'].t.includes('proff'), 'fremdrift hentes igjen');
r = await E1('/api/laerer'); ok(r.s === 403, 'elev får ikke lærertilgang');
r = await E1('/api/lagre', { body: { data: 'tull' } }); ok(r.s === 400, 'ugyldig data avvises');
r = await E1('/api/lagre', { body: { data }, headers: { Origin: 'https://ond.example' } }); ok(r.s === 403, 'forespørsel fra annet nettsted avvises');
r = await L('/api/laerer'); const el = (r.j.elever || []).find(e => e.brukernavn === 'adam' + rnd);
ok(r.s === 200 && el && el.navn === 'Adam' && el.st.stovner.done, 'lærer ser eleven og fremdriften');
r = await L('/api/laerer?id=' + el.id); ok(r.s === 200 && r.j.elev.data.svar['stovner.drom'].t.includes('proff'), 'lærer leser elevens svar');
// annen lærer ser ikke eleven
r = await L2('/api/registrer', { body: { brukernavn: 'laerer2' + rnd, passord: 'hemmelig2', kode: process.env.LAERERKODE } }); ok(r.s === 200, 'lærer 2 registreres');
r = await L2('/api/laerer'); ok(r.s === 200 && !r.j.elever.some(e => e.id === el.id), 'lærer 2 ser ikke elever i andre grupper');
r = await L2('/api/laerer?id=' + el.id); ok(r.s === 404, 'lærer 2 kan ikke lese andre lærers elev');
r = await L2('/api/laerer', { body: { handling: 'nytt-passord', id: el.id } }); ok(r.s === 404, 'lærer 2 kan ikke endre andre lærers elev');
// innlogging
r = await X('/api/logginn', { body: { brukernavn: 'adam' + rnd, passord: 'feil' } }); ok(r.s === 401, 'feil passord avvises');
r = await X('/api/logginn', { body: { brukernavn: 'finnesikke' + rnd, passord: 'x' } }); ok(r.s === 401 && r.j.feil === 'Feil brukernavn eller passord.', 'ukjent bruker gir samme melding');
r = await X('/api/logginn', { body: { brukernavn: ' ADAM' + rnd + ' ', passord: 'ball' } }); ok(r.s === 200, 'innlogging med store bokstaver og mellomrom rundt');
r = await X('/api/meg'); ok(r.s === 200 && r.j.data.kort.navn === 'Adam', 'samme data på ny enhet');
// lærer nullstiller passord
r = await L('/api/laerer', { body: { handling: 'nytt-passord', id: el.id } }); const np = r.j.passord; ok(r.s === 200 && np, 'lærer lager nytt passord: ' + np);
r = await X('/api/meg'); ok(r.s === 401, 'gamle økter logges ut ved nytt passord');
r = await X('/api/logginn', { body: { brukernavn: 'adam' + rnd, passord: np } }); ok(r.s === 200, 'innlogging med nytt passord');
r = await X('/api/meg'); ok(r.j.data.kort.navn === 'Adam', 'data er der fortsatt etter nytt passord');
// utestengning etter 10 feil
const Y = client(); for (let i = 0; i < 10; i++) await Y('/api/logginn', { body: { brukernavn: 'adam' + rnd, passord: 'galt' + i } });
r = await Y('/api/logginn', { body: { brukernavn: 'adam' + rnd, passord: np } }); ok(r.s === 429, 'låst i 5 min etter 10 feil');
// utlogging
r = await L('/api/loggut', { body: {} }); ok(r.s === 200, 'utlogging'); r = await L('/api/meg'); ok(r.s === 401, 'utlogget');
r = await L('/api/logginn', { body: { brukernavn: 'laerer' + rnd, passord: 'hemmelig1' } }); ok(r.s === 200 && r.j.rolle === 'laerer', 'lærer logger inn igjen');
r = await L('/api/laerer', { body: { handling: 'slett', id: el.id, bekreft: 'feil' } }); ok(r.s === 400, 'sletting krever bekreftelse');
r = await L('/api/laerer', { body: { handling: 'slett', id: el.id, bekreft: 'adam' + rnd } }); ok(r.s === 200, 'lærer sletter elev');
r = await X('/api/meg'); ok(r.s === 401, 'slettet elev er logget ut');
r = await L('/api/laerer', { method: 'PUT' }); ok(r.s === 405, 'feil metode');
console.log(`\n${n - fails} av ${n} tester bestått`); process.exit(fails ? 1 : 0);
