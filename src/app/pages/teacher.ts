import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '../core/store.service';
import { TLessons } from './t-lessons';
import { TStudents } from './t-students';
import { TResults } from './t-results';
import { TSettings } from './t-settings';
import { ThemeToggle } from '../shared/theme-toggle';

type Tab = 'dash' | 'lessons' | 'students' | 'results' | 'settings';

@Component({
  selector: 'app-teacher',
  imports: [TLessons, TStudents, TResults, TSettings, ThemeToggle],
  template: `
    <div class="min-h-screen bg-[#fbfaf8] lg:flex">
      <!-- sidebar -->
      <aside class="border-b border-stone-200 bg-white lg:min-h-screen lg:w-64 lg:shrink-0 lg:border-b-0 lg:border-l">
        <div class="flex items-center justify-between px-5 py-4 lg:block">
          <div class="flex items-center gap-2.5">
            <span class="grid h-9 w-9 place-items-center rounded-xl bg-brand-500 text-white">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v14"/><path d="M9 19v-8h6v8"/></svg>
            </span>
            <div class="leading-tight">
              <div class="text-sm font-extrabold">{{ store.teacher().platformName }}</div>
              <div class="text-[11px] text-stone-500">{{ store.teacher().name }}</div>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <app-theme-toggle />
            <button class="text-[11px] font-bold text-stone-500 hover:text-brand-600 lg:hidden" (click)="logout()">خروج</button>
          </div>
        </div>

        <nav class="flex gap-1 overflow-x-auto px-3 pb-3 lg:mt-2 lg:flex-col lg:overflow-visible lg:px-3">
          @for (t of tabs; track t.k) {
            <button
              class="flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-bold transition lg:w-full"
              [class]="tab() === t.k ? 'bg-brand-50 text-brand-700' : 'text-stone-600 hover:bg-stone-50'"
              (click)="tab.set(t.k)">
              <span class="text-base">{{ t.i }}</span> {{ t.l }}
            </button>
          }
        </nav>

        <div class="hidden px-4 pb-6 lg:block">
          <div class="mt-6 rounded-2xl bg-stone-900 p-4 text-white">
            <div class="text-xs font-bold">الطلاب على المنصة</div>
            <div class="mt-1 text-2xl font-extrabold">{{ store.students().length }}</div>
            <button class="mt-3 w-full rounded-lg bg-white/10 py-2 text-[11px] font-bold hover:bg-white/20" (click)="tab.set('students')">إدارة الطلاب</button>
          </div>
          <button class="mt-3 w-full text-[11px] font-bold text-stone-400 hover:text-stone-700" (click)="logout()">خروج</button>
        </div>
      </aside>

      <!-- content -->
      <main class="min-w-0 flex-1 px-5 py-6 lg:px-8">
        @switch (tab()) {
          @case ('dash') {
            <div class="animate-in">
              <div class="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h1 class="text-2xl font-extrabold tracking-tight">أهلاً {{ store.teacher().name }}</h1>
                  <p class="mt-1 text-sm text-stone-600">نظرة سريعة على منصتك النهاردة.</p>
                </div>
                <div class="flex gap-2">
                  <button class="btn-ghost" (click)="tab.set('students')">إضافة طالب</button>
                  <button class="btn-primary" (click)="tab.set('lessons')">إضافة درس</button>
                </div>
              </div>

              <div class="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                @for (s of stats(); track s.l) {
                  <div class="card p-4">
                    <div class="flex items-center justify-between">
                      <span class="text-[11px] font-semibold text-stone-500">{{ s.l }}</span>
                      <span class="text-base">{{ s.i }}</span>
                    </div>
                    <div class="mt-2 text-2xl font-extrabold text-stone-900">{{ s.v }}</div>
                    <div class="mt-0.5 text-[11px] text-stone-400">{{ s.h }}</div>
                  </div>
                }
              </div>

              <div class="mt-6 grid gap-4 lg:grid-cols-5">
                <div class="card p-5 lg:col-span-3">
                  <div class="flex items-center justify-between">
                    <h2 class="text-sm font-extrabold">آخر التسليمات</h2>
                    <button class="text-[11px] font-bold text-brand-600 hover:underline" (click)="tab.set('results')">كل النتايج</button>
                  </div>
                  <div class="mt-3 divide-y divide-stone-100">
                    @for (s of recent(); track s.id) {
                      <div class="flex items-center gap-3 py-2.5">
                        <span class="grid h-8 w-8 place-items-center rounded-full bg-brand-50 text-[11px] font-extrabold text-brand-700">{{ initial(s.studentName) }}</span>
                        <div class="min-w-0 flex-1">
                          <div class="truncate text-xs font-bold text-stone-800">{{ s.studentName }}</div>
                          <div class="truncate text-[11px] text-stone-500">{{ s.lessonTitle }} · {{ s.kind === 'quiz' ? 'اختبار' : 'واجب' }}</div>
                        </div>
                        <span class="badge" [class]="s.score === s.total ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'">{{ s.score }}/{{ s.total }}</span>
                      </div>
                    } @empty {
                      <p class="py-6 text-center text-xs text-stone-500">لسه مفيش تسليمات.</p>
                    }
                  </div>
                </div>

                <div class="card p-5 lg:col-span-2">
                  <h2 class="text-sm font-extrabold">نسبة الحل لكل درس</h2>
                  <div class="mt-4 space-y-3.5">
                    @for (l of coverage(); track l.id) {
                      <div>
                        <div class="flex items-center justify-between text-[11px] font-semibold">
                          <span class="truncate pl-2 text-stone-700">{{ l.title }}</span>
                          <span class="shrink-0 text-stone-500">{{ l.done }}/{{ l.total }}</span>
                        </div>
                        <div class="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-stone-100">
                          <div class="h-full rounded-full bg-brand-500" [style.width.%]="l.pct"></div>
                        </div>
                      </div>
                    }
                  </div>
                </div>
              </div>
            </div>
          }
          @case ('lessons') { <app-t-lessons /> }
          @case ('students') { <app-t-students /> }
          @case ('results') { <app-t-results /> }
          @case ('settings') { <app-t-settings /> }
        }
      </main>
    </div>
  `,
})
export class TeacherPage {
  store = inject(Store);
  private router = inject(Router);
  tab = signal<Tab>('dash');

  constructor() {
    if (this.store.role() !== 'teacher') {
      this.router.navigateByUrl('/login');
      return;
    }
    this.store.refresh();
  }

  tabs: { k: Tab; l: string; i: string }[] = [
    { k: 'dash', l: 'الرئيسية', i: '📊' },
    { k: 'lessons', l: 'الدروس', i: '🎬' },
    { k: 'students', l: 'الطلاب', i: '👥' },
    { k: 'results', l: 'النتايج', i: '✅' },
    { k: 'settings', l: 'الإعدادات', i: '⚙️' },
  ];

  stats = computed(() => {
    const st = this.store.students();
    const subs = this.store.submissions();
    const totalQ = subs.reduce((a, s) => a + s.total, 0);
    const totalS = subs.reduce((a, s) => a + s.score, 0);
    return [
      { l: 'الطلاب', v: st.length, h: `${st.filter((s) => s.active).length} مفعّل`, i: '👥' },
      { l: 'الدروس', v: this.store.lessons().length, h: 'فيديو + اختبار + واجب', i: '🎬' },
      { l: 'التسليمات', v: subs.length, h: 'اختبارات وواجبات', i: '📝' },
      { l: 'متوسط الدرجات', v: totalQ ? Math.round((totalS / totalQ) * 100) + '%' : '—', h: 'على كل التسليمات', i: '📈' },
    ];
  });

  recent = computed(() =>
    [...this.store.submissions()]
      .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))
      .slice(0, 5)
      .map((s) => ({
        ...s,
        studentName: this.store.studentById(s.studentId)?.name ?? '—',
        lessonTitle: this.store.lessonById(s.lessonId)?.title ?? '—',
      })),
  );

  coverage = computed(() => {
    const students = this.store.students().filter((s) => s.active);
    return this.store.lessons().map((l) => {
      const done = new Set(
        this.store
          .submissions()
          .filter((s) => s.lessonId === l.id)
          .map((s) => s.studentId),
      );
      const total = students.length || 1;
      return { id: l.id, title: l.title, done: done.size, total: students.length, pct: Math.round((done.size / total) * 100) };
    });
  });

  initial(n: string) {
    return n.trim().charAt(0);
  }

  logout() {
    this.store.logout();
    this.router.navigateByUrl('/');
  }
}
