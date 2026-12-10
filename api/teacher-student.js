const { sb, json, body, requireTeacher } = require('./_lib');

module.exports = async (req, res) => {
  if (!requireTeacher(req, res)) return;
  try {
    const { action, student, studentId, patch } = await body(req);

    if (action === 'add') {
      if (!student || !student.name || !student.phone || !student.code) {
        return json(res, 400, { error: 'missing' });
      }
      const rows = await sb('students', {
        method: 'POST',
        body: {
          name: student.name,
          phone: String(student.phone).trim(),
          code: String(student.code).trim().toUpperCase(),
          grade: student.grade || '',
          active: student.active !== false,
        },
      });
      return json(res, 200, { student: rows[0] });
    }

    if (action === 'update') {
      if (!studentId || !patch) return json(res, 400, { error: 'missing' });
      const allowed = {};
      for (const k of ['name', 'phone', 'code', 'grade', 'active']) {
        if (patch[k] !== undefined) allowed[k] = k === 'code' ? String(patch[k]).toUpperCase() : patch[k];
      }
      const rows = await sb(`students?id=eq.${studentId}`, { method: 'PATCH', body: allowed });
      return json(res, 200, { student: rows[0] });
    }

    if (action === 'remove') {
      if (!studentId) return json(res, 400, { error: 'missing' });
      await sb(`students?id=eq.${studentId}`, { method: 'DELETE', prefer: 'return=minimal' });
      return json(res, 200, { ok: true });
    }

    json(res, 400, { error: 'unknown_action' });
  } catch (e) {
    const dup = String(e.message || '').includes('duplicate key');
    json(res, dup ? 409 : 500, { error: dup ? 'duplicate_phone' : 'server', detail: String(e.message || e) });
  }
};
