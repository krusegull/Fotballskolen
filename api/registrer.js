import { handler, body, send, q, normName, validName, hash, startSession, gruppekode } from './_lib.js';

// Ny bruker. Elever trenger gruppekoden fra læreren. Lærere trenger lærerkoden (LAERERKODE).
export default handler(['POST'], async (req, res) => {
  const b = await body(req);
  const navn = normName(b.brukernavn), pass = String(b.passord || ''), kode = String(b.kode || '').trim().toUpperCase();
  if (!validName(navn)) return send(res, 400, { feil: 'Brukernavnet må ha 3–24 tegn: bokstaver, tall, punktum eller bindestrek. Ingen mellomrom.' });
  if (pass.length < 4 || pass.length > 72) return send(res, 400, { feil: 'Passordet må ha minst 4 tegn.' });
  if (!kode) return send(res, 400, { feil: 'Skriv koden du har fått av læreren.' });
  const laererkode = String(process.env.LAERERKODE || '').trim().toUpperCase();
  let rolle = 'elev', gruppeId = null;
  if (laererkode && kode === laererkode) {
    rolle = 'laerer';
  } else {
    const g = await q('SELECT id FROM fs_grupper WHERE kode=$1', [kode]);
    if (!g.rows[0]) return send(res, 400, { feil: 'Fant ingen gruppe med den koden. Sjekk koden og prøv igjen.' });
    gruppeId = g.rows[0].id;
  }
  const finnes = await q('SELECT 1 FROM fs_brukere WHERE brukernavn=$1', [navn]);
  if (finnes.rows[0]) return send(res, 409, { feil: 'Brukernavnet er tatt. Velg et annet.' });
  if (rolle === 'laerer') {
    for (let i = 0; i < 8 && !gruppeId; i++) {
      const r = await q('INSERT INTO fs_grupper (kode, navn) VALUES ($1,$2) ON CONFLICT (kode) DO NOTHING RETURNING id', [gruppekode(), 'Gruppa til ' + navn]);
      if (r.rows[0]) gruppeId = r.rows[0].id;
    }
  }
  let r;
  try {
    r = await q('INSERT INTO fs_brukere (brukernavn, passord, rolle, gruppe_id, sist_inne) VALUES ($1,$2,$3,$4, now()) RETURNING id', [navn, await hash(pass), rolle, gruppeId]);
  } catch (e) {
    if (e.code === '23505') return send(res, 409, { feil: 'Brukernavnet er tatt. Velg et annet.' });
    throw e;
  }
  await q('INSERT INTO fs_fremdrift (bruker_id) VALUES ($1) ON CONFLICT DO NOTHING', [r.rows[0].id]);
  await startSession(req, res, r.rows[0].id);
  send(res, 200, { ok: true, rolle });
});
