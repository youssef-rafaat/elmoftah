const { sb, json, body, requireTeacher } = require('./_lib');

async function replaceQuestions(lessonId, kind, list) {
  await sb(`questions?lesson_id=eq.${lessonId}&kind=eq.${kind}`, { method: 'DELETE', prefer: 'return=minimal' });
  if (!list || !list.length) return;
  await sb('questions', {
    method: 'POST',
    prefer: 'return=minimal',
    body: list.map((q, i) => ({
      lesson_id: lessonId,
      kind,
      text: q.text || '',
      choices: q.choices || [],
      correct: Number(q.correct) || 0,
      position: i,
    })),
  });
}

module.exports = async (req, res) => {
  if (!requireTeacher(req, res)) return;
  try {
    const { action, lesson, lessonId } = await body(req);

    if (action === 'delete') {
      if (!lessonId) return json(res, 400, { error: 'missing' });
      await sb(`submissions?lesson_id=eq.${lessonId}`, { method: 'DELETE', prefer: 'return=minimal' });
      await sb(`questions?lesson_id=eq.${lessonId}`, { method: 'DELETE', prefer: 'return=minimal' });
      await sb(`lessons?id=eq.${lessonId}`, { method: 'DELETE', prefer: 'return=minimal' });
      return json(res, 200, { ok: true });
    }

    if (action !== 'save' || !lesson) return json(res, 400, { error: 'missing' });

    const row = {
      unit: lesson.unit || '',
      title: lesson.title || '',
      youtube_id: lesson.youtubeId || '',
      description: lesson.description || '',
    };

    let id = lesson.id;
    if (id && !String(id).startsWith('new-')) {
      await sb(`lessons?id=eq.${id}`, { method: 'PATCH', prefer: 'return=minimal', body: row });
    } else {
      const ex = await sb('lessons?select=position&order=position.desc&limit=1');
      const nextPos = ((ex && ex[0] && ex[0].position) || 0) + 1;
      const created = await sb('lessons', { method: 'POST', body: { ...row, position: nextPos } });
      id = created[0].id;
    }

    await replaceQuestions(id, 'quiz', lesson.quiz);
    await replaceQuestions(id, 'homework', lesson.homework);

    json(res, 200, { ok: true, id });
  } catch (e) {
    json(res, 500, { error: 'server', detail: String(e.message || e) });
  }
};
