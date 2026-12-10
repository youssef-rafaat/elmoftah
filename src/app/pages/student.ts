import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { Lesson, Question, Submission } from '../core/models';
import { Store } from '../core/store.service';
import { ThemeToggle } from '../shared/theme-toggle';

type View = 'home' | 'lesson' | 'results';

@Component({
  selector: 'app-student',
  imports: [FormsModule, DatePipe, ThemeToggle],
  template: `
    <div class="min-h-screen bg-[#fbfaf8]">
      <header class="sticky top-0 z-30 border-b border-stone-200/70 bg-white/90 backdrop-blur">
        <div class="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
          <div class="flex items-center gap-2.5">
            <span class="grid h-9 w-9 place-items-center rounded-xl bg-brand-500 text-white">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v14"/><path d="M9 19v-8h6v8"/></svg>
            </span>
            <div class="leading-tight">
              <div class="text-sm font-extrabold">{{ store.teacher().platformName }} · {{ store.teacher().name }}</div>
              <div class="text-[11px] text-stone-500">{{ store.teacher().subject }} — {{ store.teacher().grade }}</div>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <div class="hidden text-left sm:block">
              <div class="text-xs font-bold">{{ student()?.name }}</div>
              <div class="text-[11px] text-stone-500" dir="ltr">{{ student()?.phone }}</div>
            </div>
            <app-theme-toggle />
            <button class="btn-ghost !px-3 !py-2 text-xs" (click)="logout()">خروج</button>
          </div>
        </div>
      </header>

      <main class="mx-auto max-w-5xl px-5 py-7">
        <!-- home -->
        @if (view() === 'home') {
          <div class="animate-in">
            <h1 class="text-2xl font-extrabold tracking-tight">أهلاً {{ student()?.name }}</h1>
            <p class="mt-1 text-sm text-stone-600">دروسك واختباراتك كلها هنا.</p>

            <div class="mt-6 grid gap-3 sm:grid-cols-3">
              @for (s of stats(); track s.l) {
                <div class="card p-4">
                  <div class="text-[11px] font-semibold text-stone-500">{{ s.l }}</div>
                  <div class="mt-1 text-2xl font-extrabold text-stone-900">{{ s.v }}</div>
                </div>
              }
            </div>

            <div class="mt-8 flex items-center justify-between">
              <h2 class="text-lg font-extrabold">الدروس</h2>
              <button class="text-xs font-bold text-brand-600 hover:underline" (click)="view.set('results')">نتايحي</button>
            </div>

            <div class="mt-3 space-y-6">
              @for (unit of units(); track unit.name) {
                <div>
                  <div class="mb-2 text-xs font-bold text-stone-500">{{ unit.name }}</div>
                  <div class="space-y-2">
                    @for (l of unit.lessons; track l.id) {
                      <button class="card flex w-full items-center gap-4 p-3.5 text-right transition hover:border-brand-300 hover:shadow-sm" (click)="open(l)">
                        <span class="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                        </span>
                        <span class="min-w-0 flex-1">
                          <span class="block truncate text-sm font-bold text-stone-900">{{ l.title }}</span>
                          <span class="mt-0.5 block truncate text-[11px] text-stone-500">{{ l.description }}</span>
                        </span>
                        <span class="flex shrink-0 items-center gap-1.5">
                          <span class="badge" [class]="badgeClass(l, 'quiz')">{{ label(l, 'quiz') }}</span>
                          <span class="badge" [class]="badgeClass(l, 'homework')">{{ label(l, 'homework') }}</span>
                        </span>
                      </button>
                    }
                  </div>
                </div>
              }
            </div>
          </div>
        }

        <!-- lesson -->
        @if (view() === 'lesson' && current()) {
          <div class="animate-in">
            <button class="mb-4 text-xs font-bold text-stone-500 hover:text-brand-600" (click)="view.set('home')">→ رجوع للدروس</button>
            <div class="text-xs font-semibold text-brand-600">{{ current()!.unit }}</div>
            <h1 class="mt-1 text-2xl font-extrabold tracking-tight">{{ current()!.title }}</h1>
            <p class="mt-1 text-sm leading-7 text-stone-600">{{ current()!.description }}</p>

            <div class="mt-5 overflow-hidden rounded-2xl border border-stone-200 bg-black">
              <div class="aspect-video">
                <iframe
                  class="h-full w-full"
                  [src]="videoUrl()"
                  title="شرح الدرس"
                  frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowfullscreen></iframe>
              </div>
            </div>

            <div class="mt-6 flex gap-2 rounded-xl bg-stone-100 p-1">
              @for (t of tabs; track t.k) {
                <button
                  class="flex-1 rounded-lg px-3 py-2 text-sm font-bold transition"
                  [class]="tab() === t.k ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500 hover:text-stone-700'"
                  (click)="tab.set(t.k); resetAnswers()">
                  {{ t.l }}
                </button>
              }
            </div>

            <div class="mt-4">
              @if (lastResult(); as res) {
                <div class="card p-5">
                  <div class="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div class="text-xs font-semibold text-stone-500">{{ tab() === 'quiz' ? 'نتيجة الاختبار' : 'نتيجة الواجب' }}</div>
                      <div class="mt-1 text-3xl font-extrabold text-stone-900">{{ res.score }} <span class="text-base font-bold text-stone-400">من {{ res.total }}</span></div>
                    </div>
                    <span class="badge" [class]="res.score === res.total ? 'bg-emerald-50 text-emerald-700' : res.score * 2 >= res.total ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-700'">
                      {{ res.score === res.total ? 'كامل' : res.score * 2 >= res.total ? 'كويس' : 'محتاج مراجعة' }}
                    </span>
                  </div>
                  <div class="mt-4 space-y-3">
                    @for (q of questions(); track q.id; let i = $index) {
                      <div class="rounded-xl border p-3.5" [class]="isRight(i, res) ? 'border-emerald-200 bg-emerald-50/40' : 'border-red-200 bg-red-50/40'">
                        <div class="text-sm font-bold text-stone-900">{{ i + 1 }}. {{ q.text }}</div>
                        <div class="mt-2 grid gap-1.5 text-xs sm:grid-cols-2">
                          <div class="rounded-lg bg-white px-2.5 py-1.5">
                            <span class="text-stone-500">إجابتك:</span>
                            <span [class]="isRight(i, res) ? 'font-bold text-emerald-700' : 'font-bold text-red-700'">{{ q.choices[res.answers[i]] ?? 'مش جاوبت' }}</span>
                          </div>
                          @if (correct().length) {
                            <div class="rounded-lg bg-white px-2.5 py-1.5">
                              <span class="text-stone-500">الصح:</span>
                              <span class="font-bold text-emerald-700">{{ q.choices[correct()[i]] }}</span>
                            </div>
                          }
                        </div>
                      </div>
                    }
                  </div>
                </div>
              } @else {
                <div class="space-y-3">
                  @for (q of questions(); track q.id; let i = $index) {
                    <div class="card p-4">
                      <div class="text-sm font-bold text-stone-900">{{ i + 1 }}. {{ q.text }}</div>
                      <div class="mt-3 grid gap-2 sm:grid-cols-2">
                        @for (c of q.choices; track $index; let ci = $index) {
                          <button
                            class="flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-right text-xs font-semibold transition"
                            [class]="answers()[i] === ci ? 'border-brand-500 bg-brand-50 text-brand-800' : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300'"
                            (click)="pick(i, ci)">
                            <span class="grid h-4 w-4 shrink-0 place-items-center rounded-full border-2" [class]="answers()[i] === ci ? 'border-brand-500 bg-brand-500 text-white' : 'border-stone-300'">
                              @if (answers()[i] === ci) { <span class="text-[9px] leading-none">✓</span> }
                            </span>
                            <span class="flex-1">{{ c }}</span>
                          </button>
                        }
                      </div>
                    </div>
                  }
                  <div class="flex items-center justify-between gap-3">
                    <p class="text-[11px] text-stone-500">محاولة واحدة بس — راجع إجاباتك قبل التسليم.</p>
                    <button class="btn-primary" [disabled]="!complete()" [class.opacity-50]="!complete()" (click)="submit()">سلّم</button>
                  </div>
                </div>
              }
            </div>
          </div>
        }

        <!-- results -->
        @if (view() === 'results') {
          <div class="animate-in">
            <button class="mb-4 text-xs font-bold text-stone-500 hover:text-brand-600" (click)="view.set('home')">→ رجوع</button>
            <h1 class="text-2xl font-extrabold tracking-tight">نتايحي</h1>
            <div class="card mt-4 overflow-hidden">
              <table class="w-full text-right text-sm">
                <thead class="bg-stone-50 text-[11px] font-bold text-stone-500">
                  <tr><th class="px-4 py-3">الدرس</th><th class="px-4 py-3">النوع</th><th class="px-4 py-3">الدرجة</th><th class="px-4 py-3">التاريخ</th></tr>
                </thead>
                <tbody>
                  @for (s of mySubs(); track s.id) {
                    <tr class="border-t border-stone-100">
                      <td class="px-4 py-3 font-semibold">{{ lessonTitle(s.lessonId) }}</td>
                      <td class="px-4 py-3 text-stone-600">{{ s.kind === 'quiz' ? 'اختبار' : 'واجب' }}</td>
                      <td class="px-4 py-3"><span class="font-extrabold text-stone-900">{{ s.score }}</span> <span class="text-stone-400">/ {{ s.total }}</span></td>
                      <td class="px-4 py-3 text-xs text-stone-500">{{ s.submittedAt | date: 'd MMM' }}</td>
                    </tr>
                  } @empty {
                    <tr><td colspan="4" class="px-4 py-8 text-center text-sm text-stone-500">لسه محلتش حاجة.</td></tr>
                  }
                </tbody>
              </table>
            </div>
          </div>
        }
      </main>
    </div>
  `,
})
export class StudentPage {
  store = inject(Store);
  private router = inject(Router);
  private sanitizer = inject(DomSanitizer);

  view = signal<View>('home');
  tab = signal<'quiz' | 'homework'>('quiz');
  current = signal<Lesson | null>(null);
  answers = signal<number[]>([]);
  saving = signal(false);
  student = this.store.currentStudent;

  constructor() {
    if (this.store.role() !== 'student') {
      this.router.navigateByUrl('/login');
      return;
    }
    this.store.refresh();
  }

  tabs = [
    { k: 'quiz' as const, l: 'الاختبار' },
    { k: 'homework' as const, l: 'الواجب' },
  ];

  units = computed(() => {
    const map = new Map<string, Lesson[]>();
    for (const l of this.store.lessons()) {
      if (!map.has(l.unit)) map.set(l.unit, []);
      map.get(l.unit)!.push(l);
    }
    return [...map.entries()].map(([name, lessons]) => ({ name, lessons }));
  });

  stats = computed(() => {
    const subs = this.mySubs();
    const total = subs.reduce((a, s) => a + s.total, 0);
    const score = subs.reduce((a, s) => a + s.score, 0);
    return [
      { l: 'عدد الدروس', v: this.store.lessons().length },
      { l: 'اللي حلّيته', v: subs.length },
      { l: 'متوسط الدرجات', v: total ? Math.round((score / total) * 100) + '%' : '—' },
    ];
  });

  mySubs = computed(() => {
    const id = this.student()?.id;
    return id ? this.store.submissions().filter((s) => s.studentId === id) : [];
  });

  questions = computed<Question[]>(() => {
    const l = this.current();
    if (!l) return [];
    return this.tab() === 'quiz' ? l.quiz : l.homework;
  });

  videoUrl = computed<SafeResourceUrl>(() => {
    const id = this.current()?.youtubeId ?? '';
    return this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube.com/embed/${id}?rel=0`);
  });

  complete = computed(() => {
    const qs = this.questions();
    return qs.length > 0 && this.answers().filter((a) => a >= 0).length === qs.length;
  });

  correct = computed<number[]>(() => {
    const l = this.current();
    return l ? this.store.correctFor(l.id, this.tab()) : [];
  });

  lastResult = computed<Submission | null>(() => {
    const l = this.current();
    const st = this.student();
    if (!l || !st) return null;
    return this.store.submissionFor(l.id, this.tab(), st.id) ?? null;
  });

  open(l: Lesson) {
    this.current.set(l);
    this.tab.set('quiz');
    this.resetAnswers();
    this.view.set('lesson');
  }

  resetAnswers() {
    const sub = this.lastResult();
    this.answers.set(sub ? [...sub.answers] : this.questions().map(() => -1));
  }

  isRight(i: number, res: Submission) {
    const key = this.correct();
    if (!key.length) return true;
    return res.answers[i] === key[i];
  }

  pick(i: number, ci: number) {
    const next = [...this.answers()];
    next[i] = ci;
    this.answers.set(next);
  }

  async submit() {
    const l = this.current();
    if (!l || this.saving()) return;
    this.saving.set(true);
    await this.store.submit(l.id, this.tab(), this.answers());
    this.saving.set(false);
  }

  badgeClass(l: Lesson, kind: 'quiz' | 'homework') {
    const st = this.student();
    const sub = st ? this.store.submissionFor(l.id, kind, st.id) : null;
    return sub ? 'bg-emerald-50 text-emerald-700' : 'bg-stone-100 text-stone-500';
  }

  label(l: Lesson, kind: 'quiz' | 'homework') {
    const st = this.student();
    const sub = st ? this.store.submissionFor(l.id, kind, st.id) : null;
    const base = kind === 'quiz' ? 'اختبار' : 'واجب';
    return sub ? `${base} ${sub.score}/${sub.total}` : base;
  }

  lessonTitle(id: string) {
    return this.store.lessonById(id)?.title ?? '—';
  }

  logout() {
    this.store.logout();
    this.router.navigateByUrl('/');
  }
}
