const crypto = require('crypto');
const { sb, sign, json, body } = require('./_lib');

function same(a, b) {
  const ab = Buffer.from(String(a));
  const bb = Buffer.from(String(b));
  return ab.length === bb.length && crypto.timingSafeEqual(ab, bb);
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return json(res, 405, { error: 'method' });
  try {
    const { password } = await body(req);
    const expected = process.env.TEACHER_PASSWORD || '';
    if (!password || !expected || !same(password, expected)) {
      return json(res, 401, { error: 'bad_credentials' });
    }
    json(res, 200, { token: sign({ role: 'teacher' }) });
  } catch (e) {
    json(res, 500, { error: 'server', detail: String(e.message || e) });
  }
};
