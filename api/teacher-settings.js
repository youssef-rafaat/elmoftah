const { sb, json, body, requireTeacher } = require('./_lib');

module.exports = async (req, res) => {
  if (!requireTeacher(req, res)) return;
  try {
    const { teacher } = await body(req);
    if (!teacher) return json(res, 400, { error: 'missing' });
    const rows = await sb('teachers?select=id&limit=1');
    const row = {
      name: teacher.name || '',
      title: teacher.title || '',
      subject: teacher.subject || '',
      grade: teacher.grade || '',
      phone: teacher.phone || '',
      platform_name: teacher.platformName || 'المفتاح',
    };
    if (rows.length) {
      await sb(`teachers?id=eq.${rows[0].id}`, { method: 'PATCH', prefer: 'return=minimal', body: row });
    } else {
      await sb('teachers', { method: 'POST', prefer: 'return=minimal', body: row });
    }
    json(res, 200, { ok: true });
  } catch (e) {
    json(res, 500, { error: 'server', detail: String(e.message || e) });
  }
};
