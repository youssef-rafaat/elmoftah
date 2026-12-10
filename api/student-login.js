const { sb, sign, json, body } = require('./_lib');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return json(res, 405, { error: 'method' });
  try {
    const { phone, code } = await body(req);
    if (!phone || !code) return json(res, 400, { error: 'missing' });
    const rows = await sb(`students?phone=eq.${encodeURIComponent(String(phone).trim())}&select=*`);
    const st = rows && rows[0];
    if (!st) return json(res, 401, { error: 'bad_credentials' });
    if (String(st.code).trim().toUpperCase() !== String(code).trim().toUpperCase()) {
      return json(res, 401, { error: 'bad_credentials' });
    }
    if (!st.active) return json(res, 403, { error: 'inactive' });
    const token = sign({ role: 'student', sid: st.id });
    json(res, 200, {
      token,
      student: { id: st.id, name: st.name, phone: st.phone, grade: st.grade },
    });
  } catch (e) {
    json(res, 500, { error: 'server', detail: String(e.message || e) });
  }
};
