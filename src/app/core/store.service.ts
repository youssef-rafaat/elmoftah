import { Injectable, computed, signal } from '@angular/core';
import { Lesson, Question, Student, Submission, Teacher } from './models';
import { seedLessons, seedStudents, seedSubmissions, seedTeacher, uid } from './seed';

const KEY = 'menhag.v1';

interface State {
  teacher: Teacher;
  students: Student[];
  lessons: Lesson[];
  submissions: Submission[];
  session: { role: 'teacher' | 'student'; studentId?: string } | null;
}

function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw) as State;
      if (s && s.lessons && s.students) return s;
    }
  } catch {}
  return {
    teacher: seedTeacher,
    students: seedStudents,
    lessons: seedLessons,
    submissions: seedSubmissions,
    session: null,
  };
}

@Injectable({ providedIn: 'root' })
export class Store {
  readonly state = signal<State>(load());
  readonly teacher = computed(() => this.state().teacher);
  readonly students = computed(() => this.state().students);
  readonly lessons = computed(() => this.state().lessons);
  readonly submissions = computed(() => this.state().submissions);
  readonly session = computed(() => this.state().session);
  readonly currentStudent = computed(() => {
    const id = this.state().session?.studentId;
    return id ? this.state().students.find((s) => s.id === id) ?? null : null;
  });

  private save(next: State) {
    this.state.set(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
  }

  private patch(p: Partial<State>) {
    this.save({ ...this.state(), ...p });
  }

  reset() {
    localStorage.removeItem(KEY);
    this.save({
      teacher: seedTeacher,
      students: seedStudents,
      lessons: seedLessons,
      submissions: seedSubmissions,
      session: null,
    });
  }

  // ---------- auth ----------
  loginTeacher() {
    this.patch({ session: { role: 'teacher' } });
  }

  loginStudent(phone: string, code: string): { ok: boolean; error?: string } {
    const st = this.state().students.find(
      (s) => s.phone.trim() === phone.trim() && s.code.trim().toUpperCase() === code.trim().toUpperCase(),
    );
    if (!st) return { ok: false, error: 'الرقم أو الكود مش صح. راجع المدرس.' };
    if (!st.active) return { ok: false, error: 'حسابك مش مفعّل. كلّم المدرس.' };
    this.patch({ session: { role: 'student', studentId: st.id } });
    return { ok: true };
  }

  logout() {
    this.patch({ session: null });
  }

  // ---------- teacher: students ----------
  addStudent(s: Omit<Student, 'id' | 'createdAt'>) {
    const student: Student = { ...s, id: uid('st'), createdAt: new Date().toISOString() };
    this.patch({ students: [student, ...this.state().students] });
  }

  updateStudent(id: string, p: Partial<Student>) {
    this.patch({ students: this.state().students.map((s) => (s.id === id ? { ...s, ...p } : s)) });
  }

  removeStudent(id: string) {
    this.patch({
      students: this.state().students.filter((s) => s.id !== id),
      submissions: this.state().submissions.filter((s) => s.studentId !== id),
    });
  }

  // ---------- teacher: lessons ----------
  saveLesson(l: Lesson) {
    const exists = this.state().lessons.some((x) => x.id === l.id);
    this.patch({
      lessons: exists ? this.state().lessons.map((x) => (x.id === l.id ? l : x)) : [l, ...this.state().lessons],
    });
  }

  removeLesson(id: string) {
    this.patch({
      lessons: this.state().lessons.filter((l) => l.id !== id),
      submissions: this.state().submissions.filter((s) => s.lessonId !== id),
    });
  }

  updateTeacher(p: Partial<Teacher>) {
    this.patch({ teacher: { ...this.state().teacher, ...p } });
  }

  // ---------- student ----------
  submissionFor(lessonId: string, kind: 'quiz' | 'homework', studentId: string) {
    return this.state().submissions.find(
      (s) => s.lessonId === lessonId && s.kind === kind && s.studentId === studentId,
    );
  }

  submit(lessonId: string, kind: 'quiz' | 'homework', answers: number[]): Submission | null {
    const st = this.currentStudent();
    if (!st) return null;
    if (this.submissionFor(lessonId, kind, st.id)) return null;
    const lesson = this.state().lessons.find((l) => l.id === lessonId);
    if (!lesson) return null;
    const qs = kind === 'quiz' ? lesson.quiz : lesson.homework;
    const score = qs.reduce((acc, qq, i) => acc + (answers[i] === qq.correct ? 1 : 0), 0);
    const sub: Submission = {
      id: uid('sb'),
      studentId: st.id,
      lessonId,
      kind,
      answers,
      score,
      total: qs.length,
      submittedAt: new Date().toISOString(),
    };
    this.patch({ submissions: [sub, ...this.state().submissions] });
    return sub;
  }

  // ---------- helpers ----------
  studentById(id: string) {
    return this.state().students.find((s) => s.id === id);
  }

  lessonById(id: string) {
    return this.state().lessons.find((l) => l.id === id);
  }

  percent(score: number, total: number) {
    return total ? Math.round((score / total) * 100) : 0;
  }
}

export type { Question };
