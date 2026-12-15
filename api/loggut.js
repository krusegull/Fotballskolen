import { handler, send, endSession } from './_lib.js';
export default handler(['POST'], async (req, res) => { await endSession(req, res); send(res, 200, { ok: true }); });
