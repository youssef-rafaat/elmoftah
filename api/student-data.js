const { sb, json, requireStudent } = require('./_lib');

module.exports = async (req, res) => {
  const session = requireStudent(req, res);
  if (!session) return;
  try {
    const [teachers, lessons, questions, subs] = await Promise.all([
      sb('teachers?select=*&limit=1'),
      sb('lessons?select=*&order=position.asc,created_at.asc'),
      sb('questions?select=id,lesson_id,kind,text,choices,position&order=position.asc'),
      sb(`submissions?student_id=eq.${session.sid}&select=id,lesson_id,kind,answers,score,total,submitted_at`),
    ]);

    // Correct answers are only revealed for lessons the student has already submitted.
    const keys = {};
    const done = [...new Set((subs || []).map((s) => `${s.lesson_id}|${s.kind}`))];
    if (done.length) {
      const ids = [...new Set((subs || []).map((s) => s.lesson_id))];
      const kq = await sb(
        `questions?select=id,lesson_id,kind,correct&order=position.asc&lesson_id=in.(${ids.join(',')})`,
      );
      for (const d of done) {
        const [lid, kind] = d.split('|');
        keys[d] = kq.filter((q) => q.lesson_id === lid && q.kind === kind).map((q) => q.correct);
      }
    }

    const t = teachers[0] || {};
    const teacher = {
      name: t.name || '',
      title: t.title || '',
      subject: t.subject || '',
      grade: t.grade || '',
      phone: t.phone || '',
      platformName: t.platform_name || 'المفتاح',
    };

    const byLesson = {};
    for (const q of questions) {
      (byLesson[q.lesson_id] = byLesson[q.lesson_id] || []).push({
        id: q.id,
        text: q.text,
        choices: q.choices,
        kind: q.kind,
      });
    }

    const mapped = lessons.map((l) => ({
      id: l.id,
      unit: l.unit,
      title: l.title,
      youtubeId: l.youtube_id,
      description: l.description,
      quiz: (byLesson[l.id] || []).filter((q) => q.kind === 'quiz').map(({ id, text, choices }) => ({ id, text, choices })),
      homework: (byLesson[l.id] || []).filter((q) => q.kind === 'homework').map(({ id, text, choices }) => ({ id, text, choices })),
    }));

    json(res, 200, { teacher, lessons: mapped, submissions: subs || [], keys });
  } catch (e) {
    json(res, 500, { error: 'server', detail: String(e.message || e) });
  }
};
