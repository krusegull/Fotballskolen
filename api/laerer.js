import { handler, body, send, q, currentUser, hash, nyttPassord, normName } from './_lib.js';

// Lærerens oversikt: elevene i gruppa, svarene deres og noen få handlinger.
export default handler(['GET', 'POST'], async (req, res) => {
  const u = await currentUser(req);
  if (!u) return send(res, 401, { feil: 'Ikke logget inn.' });
  if (u.rolle !== 'laerer') return send(res, 403, { feil: 'Bare for lærere.' });
  if (req.method === 'GET') {
    const id = parseInt(new globalThis.URL(req.url, 'http://x').searchParams.get('id') || '0', 10);
    if (id) {
      const r = await q(`SELECT b.id, b.brukernavn, b.sist_inne, b.opprettet, f.data, f.oppdatert FROM fs_brukere b LEFT JOIN fs_fremdrift f ON f.bruker_id=b.id
        WHERE b.id=$1 AND b.gruppe_id=$2 AND b.rolle='elev'`, [id, u.gruppe_id]);
      if (!r.rows[0]) return send(res, 404, { feil: 'Fant ikke eleven.' });
      return send(res, 200, { elev: r.rows[0] });
    }
    const r = await q(`SELECT b.id, b.brukernavn, b.sist_inne, b.opprettet, f.oppdatert,
        f.data->'kort'->>'navn' AS navn, f.data->'st' AS st
      FROM fs_brukere b LEFT JOIN fs_fremdrift f ON f.bruker_id=b.id
      WHERE b.gruppe_id=$1 AND b.rolle='elev' ORDER BY b.sist_inne DESC NULLS LAST`, [u.gruppe_id]);
    return send(res, 200, { gruppe: { kode: u.gruppekode, navn: u.gruppenavn }, laerer: u.brukernavn, elever: r.rows });
  }
  const b = await body(req);
  const id = parseInt(b.id, 10);
  const own = async () => {
    const r = await q("SELECT id, brukernavn FROM fs_brukere WHERE id=$1 AND gruppe_id=$2 AND rolle='elev'", [id, u.gruppe_id]);
    return r.rows[0];
  };
  if (b.handling === 'nytt-passord') {
    const e = await own(); if (!e) return send(res, 404, { feil: 'Fant ikke eleven.' });
    const p = nyttPassord();
    await q('UPDATE fs_brukere SET passord=$2, feil_forsok=0, laast_til=NULL WHERE id=$1', [id, await hash(p)]);
    await q('DELETE FROM fs_okter WHERE bruker_id=$1', [id]);
    return send(res, 200, { ok: true, passord: p, brukernavn: e.brukernavn });
  }
  if (b.handling === 'slett') {
    const e = await own(); if (!e) return send(res, 404, { feil: 'Fant ikke eleven.' });
    if (normName(b.bekreft) !== e.brukernavn) return send(res, 400, { feil: 'Skriv brukernavnet for å bekrefte.' });
    await q('DELETE FROM fs_brukere WHERE id=$1', [id]);
    return send(res, 200, { ok: true });
  }
  if (b.handling === 'nullstill-fremdrift') {
    const e = await own(); if (!e) return send(res, 404, { feil: 'Fant ikke eleven.' });
    await q("UPDATE fs_fremdrift SET data='{}'::jsonb, rev=rev+1, oppdatert=now() WHERE bruker_id=$1", [id]);
    return send(res, 200, { ok: true });
  }
  if (b.handling === 'gruppenavn') {
    const navn = String(b.navn || '').trim().slice(0, 60);
    if (!navn) return send(res, 400, { feil: 'Skriv et navn.' });
    await q('UPDATE fs_grupper SET navn=$2 WHERE id=$1', [u.gruppe_id, navn]);
    return send(res, 200, { ok: true });
  }
  send(res, 400, { feil: 'Ukjent handling.' });
});
