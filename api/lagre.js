import { handler, body, send, q, currentUser } from './_lib.js';

// Lagrer hele fremdriften til eleven. Siste lagring vinner.
export default handler(['POST'], async (req, res) => {
  const u = await currentUser(req);
  if (!u) return send(res, 401, { feil: 'Ikke logget inn.' });
  const b = await body(req);
  if (!b || typeof b.data !== 'object' || Array.isArray(b.data) || b.data === null) return send(res, 400, { feil: 'Mangler data.' });
  const json = JSON.stringify(b.data);
  if (json.length > 400000) return send(res, 413, { feil: 'For mye data.' });
  const r = await q(`INSERT INTO fs_fremdrift (bruker_id, data, rev, oppdatert) VALUES ($1, $2::jsonb, 1, now())
    ON CONFLICT (bruker_id) DO UPDATE SET data=EXCLUDED.data, rev=fs_fremdrift.rev+1, oppdatert=now() RETURNING rev`, [u.id, json]);
  send(res, 200, { ok: true, rev: r.rows[0].rev });
});
