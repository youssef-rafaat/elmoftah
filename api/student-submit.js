const { sb, json, body, requireStudent } = require('./_lib');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return json(res, 405, { error: 'method' });
  const session = requireStudent(req, res);
  if (!session) return;
  try {
    const { lessonId, kind, answers } = await body(req);
    if (!lessonId || (kind !== 'quiz' && kind !== 'homework') || !Array.isArray(answers)) {
      return json(res, 400, { error: 'missing' });
    }

    const existing = await sb(
      `submissions?student_id=eq.${session.sid}&lesson_id=eq.${lessonId}&kind=eq.${kind}&select=id,answers,score,total,submitted_at`,
    );
    if (existing && existing.length) {
      return json(res, 409, { error: 'already_submitted', submission: existing[0] });
    }

    const questions = await sb(
      `questions?lesson_id=eq.${lessonId}&kind=eq.${kind}&select=id,text,choices,correct&order=position.asc`,
    );
    if (!questions || !questions.length) return json(res, 404, { error: 'no_questions' });

    let score = 0;
    questions.forEach((q, i) => {
      if (Number(answers[i]) === Number(q.correct)) score += 1;
    });

    const rows = await sb('submissions', {
      method: 'POST',
      body: {
        student_id: session.sid,
        lesson_id: lessonId,
        kind,
        answers,
        score,
        total: questions.length,
      },
    });

    json(res, 200, {
      submission: rows[0],
      key: questions.map((q) => ({ id: q.id, correct: q.correct })),
    });
  } catch (e) {
    json(res, 500, { error: 'server', detail: String(e.message || e) });
  }
};
