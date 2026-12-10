import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Lesson, Question } from '../core/models';
import { Store } from '../core/store.service';
import { uid } from '../core/seed';

const blankQuestion = (): Question => ({ id: uid('q'), text: '', choices: ['', '', '', ''], correct: 0 });

@Component({
  selector: 'app-t-lessons',
  imports: [FormsModule],
  template: `
    @if (!editing()) {
      <div class="animate-in">
        <div class="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 class="text-2xl font-extrabold tracking-tight">الدروس</h1>
            <p class="mt-1 text-sm text-stone-600">{{ store.lessons().length }} درس · فيديو من يوتيوب + اختبار + واجب</p>
          </div>
          <button class="btn-primary" (click)="newLesson()">+ درس جديد</button>
        </div>

        <div class="mt-6 space-y-3">
          @for (l of store.lessons(); track l.id) {
            <div class="card p-4">
              <div class="flex flex-wrap items-start gap-4">
                <div class="relative h-16 w-28 shrink-0 overflow-hidden rounded-xl bg-stone-900">
                  <img [src]="thumb(l.youtubeId)" alt="" class="h-full w-full object-cover opacity-80" />
                  <span class="absolute inset-0 grid place-items-center text-white">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                  </span>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="text-[11px] font-semibold text-brand-600">{{ l.unit }}</div>
                  <div class="mt-0.5 text-sm font-extrabold text-stone-900">{{ l.title }}</div>
                  <div class="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-stone-500">
                    <span>اختبار: {{ l.quiz.length }} أسئلة</span>
                    <span>واجب: {{ l.homework.length }} أسئلة</span>
                    <span>حلّه: {{ solvers(l.id) }} طالب</span>
                  </div>
                </div>
                <div class="flex shrink-0 gap-2">
                  <button class="btn-ghost !px-3 !py-1.5 text-xs" (click)="edit(l)">تعديل</button>
                  <button class="btn !bg-red-50 !px-3 !py-1.5 text-xs !text-red-700 hover:!bg-red-100" (click)="remove(l)">حذف</button>
                </div>
              </div>
            </div>
          } @empty {
            <div class="card p-10 text-center text-sm text-stone-500">مفيش دروس. ابدأ بدرس جديد.</div>
          }
        </div>
      </div>
    } @else {
      <div class="animate-in">
        <div class="flex items-center justify-between">
          <div>
            <button class="text-xs font-bold text-stone-500 hover:text-brand-600" (click)="editing.set(null)">→ رجوع للدروس</button>
            <h1 class="mt-2 text-2xl font-extrabold tracking-tight">{{ isNew() ? 'درس جديد' : 'تعديل الدرس' }}</h1>
          </div>
          <button class="btn-primary" [class.opacity-50]="!valid() || saving()" [disabled]="!valid() || saving()" (click)="save()">{{ saving() ? 'بيتحفظ…' : 'حفظ الدرس' }}</button>
        </div>

        <div class="mt-5 grid gap-4 lg:grid-cols-3">
          <div class="card space-y-4 p-5 lg:col-span-2">
            <div>
              <label class="label">الوحدة</label>
              <input class="input" [(ngModel)]="draft.unit" list="units" placeholder="مثال: الوحدة الأولى: الكهربية الساكنة" />
              <datalist id="units">
                @for (u of unitNames(); track u) { <option [value]="u"></option> }
              </datalist>
            </div>
            <div>
              <label class="label">عنوان الدرس</label>
              <input class="input" [(ngModel)]="draft.title" placeholder="مثال: قانون كولوم" />
            </div>
            <div>
              <label class="label">لينك فيديو يوتيوب</label>
              <input class="input" [ngModel]="videoInput" (ngModelChange)="onVideo($event)" dir="ltr" placeholder="https://www.youtube.com/watch?v=..." />
              <p class="mt-1.5 text-[11px] text-stone-500">
                الشرح بيتعرض جوّا المنصة.
                @if (draft.youtubeId) { <span class="font-bold text-emerald-600">الفيديو اتظبط ✓</span> }
              </p>
            </div>
            <div>
              <label class="label">وصف قصير</label>
              <textarea class="input min-h-20" [(ngModel)]="draft.description" placeholder="الدرس بيتكلم عن إيه؟"></textarea>
            </div>
          </div>

          <div class="card overflow-hidden">
            <div class="border-b border-stone-100 px-4 py-3 text-xs font-extrabold text-stone-700">معاينة الفيديو</div>
            <div class="aspect-video bg-stone-900">
              @if (draft.youtubeId) {
                <div class="relative h-full w-full">
                  <img [src]="thumb(draft.youtubeId)" alt="" class="h-full w-full object-cover opacity-90" />
                  <span class="absolute inset-0 grid place-items-center">
                    <span class="grid h-11 w-11 place-items-center rounded-full bg-white/95 text-brand-600 shadow-lg">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                    </span>
                  </span>
                </div>
              } @else {
                <div class="grid h-full place-items-center text-[11px] text-stone-400">حط لينك يوتيوب</div>
              }
            </div>
            <div class="px-4 py-2 text-[11px] leading-5 text-stone-500">الطالب بيتفرج على الفيديو جوّا المنصة.</div>
          </div>
        </div>

        <div class="mt-4 grid gap-4 lg:grid-cols-2">
          @for (block of blocks; track block.key) {
            <div class="card p-5">
              <div class="flex items-center justify-between">
                <h2 class="text-sm font-extrabold">{{ block.label }}</h2>
                <button class="text-[11px] font-bold text-brand-600 hover:underline" (click)="addQ(block.key)">+ سؤال</button>
              </div>
              <div class="mt-3 space-y-3">
                @for (q of list(block.key); track q.id; let qi = $index) {
                  <div class="rounded-xl border border-stone-200 p-3">
                    <div class="flex items-start gap-2">
                      <span class="mt-2 text-[11px] font-extrabold text-stone-400">{{ qi + 1 }}</span>
                      <input class="input !py-2 text-xs" [ngModel]="q.text" (ngModelChange)="setQ(block.key, qi, 'text', $event)" placeholder="نص السؤال" />
                      <button class="mt-1 text-[11px] font-bold text-red-600" (click)="removeQ(block.key, qi)">حذف</button>
                    </div>
                    <div class="mt-2 grid gap-1.5 pr-5 sm:grid-cols-2">
                      @for (c of q.choices; track $index; let ci = $index) {
                        <div class="flex items-center gap-1.5">
                          <input type="radio" [name]="q.id" [checked]="q.correct === ci" (change)="setCorrect(block.key, qi, ci)" class="accent-brand-500" />
                          <input class="input !py-1.5 text-[11px]" [ngModel]="q.choices[ci]" (ngModelChange)="setChoice(block.key, qi, ci, $event)" [placeholder]="'اختيار ' + (ci + 1)" />
                        </div>
                      }
                    </div>
                  </div>
                } @empty {
                  <p class="py-4 text-center text-[11px] text-stone-500">مفيش أسئلة لسه.</p>
                }
              </div>
            </div>
          }
        </div>
      </div>
    }
  `,
})
export class TLessons {
  store = inject(Store);
  editing = signal<Lesson | null>(null);
  isNew = signal(false);
  saving = signal(false);
  videoInput = '';
  draft: Lesson = this.blank();

  blocks = [
    { key: 'quiz' as const, label: 'أسئلة الاختبار' },
    { key: 'homework' as const, label: 'أسئلة الواجب' },
  ];

  unitNames = computed(() => [...new Set(this.store.lessons().map((l) => l.unit))]);

  private blank(): Lesson {
    return { id: uid('ls'), unit: '', title: '', youtubeId: '', description: '', quiz: [], homework: [] };
  }

  valid = computed(() => {
    const d = this.draft;
    return !!(d.unit.trim() && d.title.trim() && d.youtubeId && d.quiz.length && d.homework.length);
  });

  thumb(id: string) {
    return `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;
  }

  previewUrl() {
    return `https://www.youtube.com/embed/${this.draft.youtubeId}?rel=0`;
  }

  solvers(id: string) {
    return new Set(this.store.submissions().filter((s) => s.lessonId === id).map((s) => s.studentId)).size;
  }

  list(kind: 'quiz' | 'homework') {
    return this.draft[kind];
  }

  newLesson() {
    this.draft = this.blank();
    this.draft.quiz = [blankQuestion()];
    this.draft.homework = [blankQuestion()];
    this.videoInput = '';
    this.isNew.set(true);
    this.editing.set(this.draft);
  }

  edit(l: Lesson) {
    this.draft = JSON.parse(JSON.stringify(l));
    this.videoInput = `https://www.youtube.com/watch?v=${l.youtubeId}`;
    this.isNew.set(false);
    this.editing.set(this.draft);
  }

  async save() {
    this.draft.youtubeId = this.parseId(this.videoInput) || this.draft.youtubeId;
    const payload: Lesson = {
      ...this.draft,
      id: this.isNew() ? `new-${Date.now()}` : this.draft.id,
    };
    this.saving.set(true);
    try {
      await this.store.saveLesson(payload);
      this.editing.set(null);
    } finally {
      this.saving.set(false);
    }
  }

  remove(l: Lesson) {
    if (confirm(`تحذف درس «${l.title}» وكل تسليماته؟`)) this.store.removeLesson(l.id);
  }

  parseId(url: string) {
    const m = url.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([A-Za-z0-9_-]{6,})/);
    return m ? m[1] : url.trim().length === 11 ? url.trim() : '';
  }

  addQ(kind: 'quiz' | 'homework') {
    this.draft[kind] = [...this.draft[kind], blankQuestion()];
  }

  removeQ(kind: 'quiz' | 'homework', i: number) {
    this.draft[kind] = this.draft[kind].filter((_, x) => x !== i);
  }

  setQ(kind: 'quiz' | 'homework', i: number, field: 'text', v: string) {
    this.draft[kind] = this.draft[kind].map((q, x) => (x === i ? { ...q, [field]: v } : q));
  }

  setChoice(kind: 'quiz' | 'homework', i: number, ci: number, v: string) {
    this.draft[kind] = this.draft[kind].map((q, x) =>
      x === i ? { ...q, choices: q.choices.map((c, y) => (y === ci ? v : c)) } : q,
    );
  }

  setCorrect(kind: 'quiz' | 'homework', i: number, ci: number) {
    this.draft[kind] = this.draft[kind].map((q, x) => (x === i ? { ...q, correct: ci } : q));
  }

  onVideo(v: string) {
    this.videoInput = v;
    const id = this.parseId(v);
    if (id) this.draft.youtubeId = id;
  }
}
