import { Component, computed, inject, signal } from '@angular/core';
import { Store } from '../core/store.service';

@Component({
  selector: 'app-t-results',
  imports: [],
  template: `
    <div class="animate-in">
      <h1 class="text-2xl font-extrabold tracking-tight">النتايج ومين حل ومين لأ</h1>
      <p class="mt-1 text-sm text-stone-600">اختار درس وشوف حالة كل طالب فيه.</p>

      <div class="mt-5 flex flex-wrap gap-2">
        @for (l of store.lessons(); track l.id) {
          <button
            class="rounded-xl border px-3.5 py-2 text-xs font-bold transition"
            [class]="lessonId() === l.id ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300'"
            (click)="lessonId.set(l.id)">
            {{ l.title }}
          </button>
        }
      </div>

      <div class="mt-5 grid gap-3 sm:grid-cols-3">
        @for (s of summary(); track s.l) {
          <div class="card p-4">
            <div class="text-[11px] font-semibold text-stone-500">{{ s.l }}</div>
            <div class="mt-1 text-2xl font-extrabold text-stone-900">{{ s.v }}</div>
          </div>
        }
      </div>

      <div class="card mt-5 overflow-x-auto">
        <table class="w-full min-w-[640px] text-right text-sm">
          <thead class="bg-stone-50 text-[11px] font-bold text-stone-500">
            <tr>
              <th class="px-4 py-3">الطالب</th>
              <th class="px-4 py-3">الاختبار</th>
              <th class="px-4 py-3">الواجب</th>
              <th class="px-4 py-3">آخر تسليم</th>
            </tr>
          </thead>
          <tbody>
            @for (r of rows(); track r.id) {
              <tr class="border-t border-stone-100">
                <td class="px-4 py-3">
                  <div class="font-bold text-stone-900">{{ r.name }}</div>
                  <div class="text-[11px] text-stone-500" dir="ltr">{{ r.phone }}</div>
                </td>
                <td class="px-4 py-3" [innerHTML]="r.quiz"></td>
                <td class="px-4 py-3" [innerHTML]="r.hw"></td>
                <td class="px-4 py-3 text-xs text-stone-500">{{ r.last }}</td>
              </tr>
            } @empty {
              <tr><td colspan="4" class="px-4 py-10 text-center text-sm text-stone-500">مفيش طلاب مفعّلين.</td></tr>
            }
          </tbody>
        </table>
      </div>

      <h2 class="mt-8 text-lg font-extrabold">متوسط كل طالب</h2>
      <div class="card mt-3 overflow-x-auto">
        <table class="w-full min-w-[560px] text-right text-sm">
          <thead class="bg-stone-50 text-[11px] font-bold text-stone-500">
            <tr>
              <th class="px-4 py-3">الطالب</th>
              <th class="px-4 py-3">التسليمات</th>
              <th class="px-4 py-3">الدرجات</th>
              <th class="px-4 py-3">المتوسط</th>
            </tr>
          </thead>
          <tbody>
            @for (a of averages(); track a.id) {
              <tr class="border-t border-stone-100">
                <td class="px-4 py-3 font-bold text-stone-900">{{ a.name }}</td>
                <td class="px-4 py-3 text-xs text-stone-600">{{ a.count }}</td>
                <td class="px-4 py-3 text-xs text-stone-600">{{ a.score }} من {{ a.total }}</td>
                <td class="px-4 py-3">
                  <div class="flex items-center gap-2">
                    <div class="h-1.5 w-20 overflow-hidden rounded-full bg-stone-100">
                      <div class="h-full rounded-full" [class]="a.pct >= 70 ? 'bg-emerald-500' : a.pct >= 50 ? 'bg-amber-500' : 'bg-red-500'" [style.width.%]="a.pct"></div>
                    </div>
                    <span class="text-xs font-extrabold text-stone-800">{{ a.pct }}%</span>
                  </div>
                </td>
              </tr>
            } @empty {
              <tr><td colspan="4" class="px-4 py-8 text-center text-sm text-stone-500">لسه مفيش نتايج.</td></tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
})
export class TResults {
  store = inject(Store);
  lessonId = signal<string>(this.store.lessons()[0]?.id ?? '');

  private cell(studentId: string, kind: 'quiz' | 'homework') {
    const sub = this.store.submissionFor(this.lessonId(), kind, studentId);
    if (!sub) return '<span class="badge bg-stone-100 text-stone-500">لسه</span>';
    const good = sub.score === sub.total;
    const cls = good ? 'bg-emerald-50 text-emerald-700' : sub.score * 2 >= sub.total ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-700';
    return `<span class="badge ${cls}">${sub.score}/${sub.total}</span>`;
  }

  rows = computed(() =>
    this.store
      .students()
      .filter((s) => s.active)
      .map((s) => {
        const subs = this.store.submissions().filter((x) => x.studentId === s.id && x.lessonId === this.lessonId());
        const last = subs.sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))[0];
        return {
          id: s.id,
          name: s.name,
          phone: s.phone,
          quiz: this.cell(s.id, 'quiz'),
          hw: this.cell(s.id, 'homework'),
          last: last ? new Date(last.submittedAt).toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' }) : '—',
        };
      }),
  );

  summary = computed(() => {
    const active = this.store.students().filter((s) => s.active);
    const subs = this.store.submissions().filter((s) => s.lessonId === this.lessonId());
    const quizDone = new Set(subs.filter((s) => s.kind === 'quiz').map((s) => s.studentId)).size;
    const hwDone = new Set(subs.filter((s) => s.kind === 'homework').map((s) => s.studentId)).size;
    return [
      { l: 'حلّوا الاختبار', v: `${quizDone} من ${active.length}` },
      { l: 'سلّموا الواجب', v: `${hwDone} من ${active.length}` },
      { l: 'لسه ما حلوش', v: `${Math.max(0, active.length - Math.max(quizDone, hwDone))} طالب` },
    ];
  });

  averages = computed(() =>
    this.store
      .students()
      .map((s) => {
        const subs = this.store.submissions().filter((x) => x.studentId === s.id);
        const total = subs.reduce((a, x) => a + x.total, 0);
        const score = subs.reduce((a, x) => a + x.score, 0);
        return { id: s.id, name: s.name, count: subs.length, score, total, pct: total ? Math.round((score / total) * 100) : 0 };
      })
      .filter((a) => a.count > 0)
      .sort((a, b) => b.pct - a.pct),
  );
}
