import { handler, send, q, currentUser } from './_lib.js';

// Hvem er logget inn, og hva har de lagret?
export default handler(['GET'], async (req, res) => {
  const u = await currentUser(req);
  if (!u) return send(res, 401, { feil: 'Ikke logget inn.' });
  const f = await q('SELECT data, rev FROM fs_fremdrift WHERE bruker_id=$1', [u.id]);
  await q('UPDATE fs_brukere SET sist_inne=now() WHERE id=$1', [u.id]);
  send(res, 200, {
    bruker: { brukernavn: u.brukernavn, rolle: u.rolle, gruppekode: u.rolle === 'laerer' ? u.gruppekode : undefined },
    data: f.rows[0] ? f.rows[0].data : {}, rev: f.rows[0] ? f.rows[0].rev : 0
  });
});
