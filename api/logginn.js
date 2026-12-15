import { handler, body, send, q, normName, check, startSession } from './_lib.js';
import bcrypt from 'bcryptjs';
const DUMMY = bcrypt.hashSync('ingen-bruker', 10);

export default handler(['POST'], async (req, res) => {
  const b = await body(req);
  const navn = normName(b.brukernavn), pass = String(b.passord || '');
  const r = await q('SELECT id, passord, rolle, feil_forsok, laast_til FROM fs_brukere WHERE brukernavn=$1', [navn]);
  const u = r.rows[0];
  const generisk = () => send(res, 401, { feil: 'Feil brukernavn eller passord.' });
  if (!u) { await check(pass, DUMMY); return generisk(); }
  if (u.laast_til && new Date(u.laast_til) > new Date()) return send(res, 429, { feil: 'For mange forsøk. Vent fem minutter, eller spør læreren om et nytt passord.' });
  if (!(await check(pass, u.passord))) {
    const n = u.feil_forsok + 1;
    await q('UPDATE fs_brukere SET feil_forsok=$2, laast_til = CASE WHEN $3 THEN now() + interval \'5 minutes\' ELSE NULL END WHERE id=$1', [u.id, n >= 10 ? 0 : n, n >= 10]);
    return generisk();
  }
  await q('UPDATE fs_brukere SET feil_forsok=0, laast_til=NULL, sist_inne=now() WHERE id=$1', [u.id]);
  await startSession(req, res, u.id);
  send(res, 200, { ok: true, rolle: u.rolle });
});
