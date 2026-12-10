import { Injectable, computed, signal } from '@angular/core';
import { Lesson, Student, Submission, Teacher } from './models';

const TOKEN_KEY = 'almiftah.token';
const ROLE_KEY = 'almiftah.role';

export interface SessionStudent {
  id: string;
  name: string;
  phone: string;
  grade: string;
}

const emptyTeacher: Teacher = {
  name: '',
  title: '',
  subject: '',
  grade: '',
  phone: '',
  platformName: 'المفتاح',
};

@Injectable({ providedIn: 'root' })
export class Store {
  readonly teacher = signal<Teacher>(emptyTeacher);
  readonly students = signal<Student[]>([]);
  readonly lessons = signal<Lesson[]>([]);
  readonly submissions = signal<Submission[]>([]);
  readonly currentStudent = signal<SessionStudent | null>(null);
  readonly role = signal<'teacher' | 'student' | null>(null);
  readonly loading = signal(false);
  readonly error = signal('');
  readonly keys = signal<Record<string, number[]>>({});

  readonly ready = computed(() => this.role() !== null);

  private token = '';

  constructor() {
    const token = localStorage.getItem(TOKEN_KEY);
    const role = localStorage.getItem(ROLE_KEY) as 'teacher' | 'student' | null;
    if (token && role) {
      this.token = token;
      this.role.set(role);
    }
  }

  private async api(path: string, init: RequestInit = {}) {
    const res = await fetch(`/api/${path}`, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...(this.token ? { Authorization: `Bearer ${this.token}` } : {}),
        ...(init.headers || {}),
      },
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(data.error || `http_${res.status}`);
      (err as any).status = res.status;
      (err as any).data = data;
      throw err;
    }
    return data;
  }

  private persist(token: string, role: 'teacher' | 'student') {
    this.token = token;
    this.role.set(role);
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(ROLE_KEY, role);
  }

  async loginStudent(phone: string, code: string): Promise<{ ok: boolean; error?: string }> {
    try {
      const data = await this.api('student-login', {
        method: 'POST',
        body: JSON.stringify({ phone, code }),
      });
      this.persist(data.token, 'student');
      this.currentStudent.set(data.student);
      await this.refresh();
      return { ok: true };
    } catch (e: any) {
      if (e.message === 'bad_credentials') return { ok: false, error: 'الرقم أو الكود مش صح. راجع المدرس.' };
      if (e.message === 'inactive') return { ok: false, error: 'حسابك مش مفعّل. كلّم المدرس.' };
      return { ok: false, error: 'مش عارفين نوصل للسيرفر. جرّب تاني.' };
    }
  }

  async loginTeacher(password: string): Promise<{ ok: boolean; error?: string }> {
    try {
      const data = await this.api('teacher-login', {
        method: 'POST',
        body: JSON.stringify({ password }),
      });
      this.persist(data.token, 'teacher');
      await this.refresh();
      return { ok: true };
    } catch (e: any) {
      if (e.message === 'bad_credentials') return { ok: false, error: 'الباسورد غلط.' };
      return { ok: false, error: 'مش عارفين نوصل للسيرفر. جرّب تاني.' };
    }
  }

  logout() {
    this.token = '';
    this.role.set(null);
    this.currentStudent.set(null);
    this.teacher.set(emptyTeacher);
    this.students.set([]);
    this.lessons.set([]);
    this.submissions.set([]);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ROLE_KEY);
  }

  async refresh() {
    if (!this.role()) return;
    this.loading.set(true);
    try {
      if (this.role() === 'student') {
        const data = await this.api('student-data');
        this.teacher.set(data.teacher);
        this.lessons.set(data.lessons);
        this.submissions.set(
          (data.submissions || []).map((s: any) => ({
            id: s.id,
            studentId: this.currentStudent()?.id ?? '',
            lessonId: s.lesson_id,
            kind: s.kind,
            answers: s.answers,
            score: s.score,
            total: s.total,
            submittedAt: s.submitted_at,
          })),
        );
        this.keys.set(data.keys || {});
      } else {
        const data = await this.api('teacher-data');
        this.teacher.set(data.teacher);
        this.students.set(
          (data.students || []).map((s: any) => ({
            id: s.id,
            name: s.name,
            phone: s.phone,
            code: s.code,
            grade: s.grade,
            active: s.active,
            createdAt: s.created_at,
          })),
        );
        this.lessons.set(
          (data.lessons || []).map((l: any) => ({
            id: l.id,
            unit: l.unit,
            title: l.title,
            youtubeId: l.youtubeId,
            description: l.description,
            quiz: l.quiz || [],
            homework: l.homework || [],
          })),
        );
        this.submissions.set(data.submissions || []);
        const keys: Record<string, number[]> = {};
        for (const l of data.lessons || []) {
          for (const kind of ['quiz', 'homework'] as const) {
            keys[`${l.id}|${kind}`] = (l[kind] || []).map((q: any) => q.correct);
          }
        }
        this.keys.set(keys);
      }
      this.error.set('');
    } catch (e: any) {
      if (e.status === 401) this.logout();
      else this.error.set('مش عارفين نحمّل البيانات.');
    } finally {
      this.loading.set(false);
    }
  }

  // ---------- student ----------
  submissionFor(lessonId: string, kind: 'quiz' | 'homework', studentId?: string) {
    const sid = studentId ?? this.currentStudent()?.id;
    return this.submissions().find((s) => s.lessonId === lessonId && s.kind === kind && s.studentId === sid);
  }

  correctFor(lessonId: string, kind: 'quiz' | 'homework'): number[] {
    return this.keys()[`${lessonId}|${kind}`] || [];
  }

  async submit(lessonId: string, kind: 'quiz' | 'homework', answers: number[]): Promise<boolean> {
    try {
      const data = await this.api('student-submit', {
        method: 'POST',
        body: JSON.stringify({ lessonId, kind, answers }),
      });
      await this.refresh();
      if (data.key) {
        this.keys.set({ ...this.keys(), [`${lessonId}|${kind}`]: data.key.map((k: any) => k.correct) });
      }
      return true;
    } catch {
      await this.refresh();
      return false;
    }
  }

  // ---------- teacher ----------
  async saveLesson(lesson: Lesson) {
    await this.api('teacher-lesson', {
      method: 'POST',
      body: JSON.stringify({ action: 'save', lesson }),
    });
    await this.refresh();
  }

  async removeLesson(id: string) {
    await this.api('teacher-lesson', {
      method: 'POST',
      body: JSON.stringify({ action: 'delete', lessonId: id }),
    });
    await this.refresh();
  }

  async addStudent(s: Omit<Student, 'id' | 'createdAt'>): Promise<{ ok: boolean; error?: string }> {
    try {
      await this.api('teacher-student', {
        method: 'POST',
        body: JSON.stringify({ action: 'add', student: s }),
      });
      await this.refresh();
      return { ok: true };
    } catch (e: any) {
      if (e.message === 'duplicate_phone') return { ok: false, error: 'الرقم ده متسجل قبل كده.' };
      return { ok: false, error: 'مش عارفين نضيف الطالب.' };
    }
  }

  async updateStudent(id: string, patch: Partial<Student>) {
    await this.api('teacher-student', {
      method: 'POST',
      body: JSON.stringify({ action: 'update', studentId: id, patch }),
    });
    await this.refresh();
  }

  async removeStudent(id: string) {
    await this.api('teacher-student', {
      method: 'POST',
      body: JSON.stringify({ action: 'remove', studentId: id }),
    });
    await this.refresh();
  }

  async saveTeacher(t: Teacher) {
    await this.api('teacher-settings', {
      method: 'POST',
      body: JSON.stringify({ teacher: t }),
    });
    await this.refresh();
  }

  // ---------- helpers ----------
  studentById(id: string) {
    return this.students().find((s) => s.id === id);
  }

  lessonById(id: string) {
    return this.lessons().find((l) => l.id === id);
  }

  percent(score: number, total: number) {
    return total ? Math.round((score / total) * 100) : 0;
  }
}
