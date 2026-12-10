const { sb, json, requireTeacher } = require('./_lib');

module.exports = async (req, res) => {
  if (!requireTeacher(req, res)) return;
  try {
    const [teachers, students, lessons, questions, subs] = await Promise.all([
      sb('teachers?select=*&limit=1'),
      sb('students?select=*&order=created_at.desc'),
      sb('lessons?select=*&order=position.asc,created_at.asc'),
      sb('questions?select=*&order=position.asc'),
      sb('submissions?select=*&order=submitted_at.desc'),
    ]);

    const t = teachers[0] || {};
    const teacher = {
      name: t.name || '',
      title: t.title || '',
      subject: t.subject || '',
      grade: t.grade || '',
      phone: t.phone || '',
      platformName: t.platform_name || 'المفتاح',
    };

    const mapped = lessons.map((l) => ({
      id: l.id,
      unit: l.unit,
      title: l.title,
      youtubeId: l.youtube_id,
      description: l.description,
      quiz: questions.filter((q) => q.lesson_id === l.id && q.kind === 'quiz'),
      homework: questions.filter((q) => q.lesson_id === l.id && q.kind === 'homework'),
    }));

    json(res, 200, {
      teacher,
      students: students || [],
      lessons: mapped,
      submissions: (subs || []).map((s) => ({
        id: s.id,
        studentId: s.student_id,
        lessonId: s.lesson_id,
        kind: s.kind,
        answers: s.answers,
        score: s.score,
        total: s.total,
        submittedAt: s.submitted_at,
      })),
    });
  } catch (e) {
    json(res, 500, { error: 'server', detail: String(e.message || e) });
  }
};
