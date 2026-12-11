import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ThemeToggle } from '../shared/theme-toggle';

@Component({
  selector: 'app-landing',
  imports: [RouterLink, ThemeToggle],
  template: `
    <div class="min-h-screen bg-[#fbfaf8]">
      <header class="sticky top-0 z-40 border-b border-stone-200/70 bg-[#fbfaf8]/85 backdrop-blur-xl">
        <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <a routerLink="/" class="flex items-center gap-2.5">
            <span class="grid h-9 w-9 place-items-center rounded-xl bg-brand-500 text-white shadow-sm shadow-brand-500/30">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="15" r="4"/><path d="M10.8 12.2 20 3"/><path d="M16 4l4 4"/></svg>
            </span>
            <span class="text-lg font-extrabold tracking-tight">المفتاح</span>
          </a>

          <nav class="hidden items-center gap-6 text-[13px] font-bold text-stone-600 md:flex">
            @for (n of nav; track n.h) {
              <a [href]="n.h" class="transition hover:text-brand-600">{{ n.l }}</a>
            }
          </nav>

          <div class="flex items-center gap-2">
            <app-theme-toggle />
            <a routerLink="/login" class="btn-primary">دخول الطلاب</a>
          </div>
        </div>
      </header>

      <!-- hero -->
      <section class="relative overflow-hidden">
        <div class="pointer-events-none absolute -top-56 right-1/4 h-[520px] w-[760px] rounded-full bg-brand-200/45 blur-3xl"></div>
        <div class="pointer-events-none absolute -left-24 top-40 h-[320px] w-[320px] rounded-full bg-brand-100/50 blur-3xl"></div>

        <div class="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-10 lg:grid-cols-[1.02fr_1fr] lg:gap-14 lg:pb-24 lg:pt-16">
          <div class="animate-in">
            <span class="badge bg-brand-100 text-brand-700">
              <span class="h-1.5 w-1.5 rounded-full bg-brand-500"></span> منصة الدروس والاختبارات
            </span>
            <h1 class="mt-5 text-[2.1rem] font-extrabold leading-[1.28] tracking-tight text-stone-900 sm:text-[2.7rem]">
              دروسك، اختباراتك،<br />
              ونتايجك <span class="text-brand-600">في مكان واحد</span>
            </h1>
            <p class="mt-5 max-w-xl text-[15px] leading-8 text-stone-600">
              اتفرج على شرح الدرس جوّا المنصة، حل الاختبار والواجب، وسلّم مرة واحدة — درجتك ونموذج الإجابة بيظهروا على طول.
              من غير تسجيل، ومن غير أي تطبيق تتحمّله.
            </p>

            <div class="mt-8 flex flex-wrap items-center gap-3">
              <a routerLink="/login" class="btn-primary px-6 py-3.5 text-[15px]">
                ادخل بكودك
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 5l-7 7 7 7"/></svg>
              </a>
              <a href="#tour" class="btn-ghost px-6 py-3.5 text-[15px]">شوف المنصة من جوّه</a>
            </div>

            <div class="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-stone-200/70 pt-6">
              @for (s of stats; track s.t) {
                <div>
                  <div class="text-[15px] font-extrabold text-stone-900">{{ s.t }}</div>
                  <div class="mt-1 text-[11px] leading-5 text-stone-500">{{ s.d }}</div>
                </div>
              }
            </div>
          </div>

          <div class="relative animate-in">
            <div class="min-w-0 overflow-hidden rounded-[1.6rem] bg-white shadow-2xl shadow-stone-900/15 ring-1 ring-stone-900/5">
              <img
                src="/img/shot-hero.webp"
                width="1100"
                height="825"
                alt="لوحة الطالب جوّا منصة المفتاح — الدروس والوحدات وحالة كل درس"
                class="block h-auto w-full max-w-full" />
            </div>

            <span class="absolute -top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3.5 py-1.5 text-[11px] font-extrabold text-stone-900 shadow-lg shadow-amber-500/30">
              <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>
              شاشة حقيقية من جوّه المنصة
            </span>

            <div class="absolute -bottom-6 right-3 flex items-center gap-2.5 rounded-2xl border border-stone-200 bg-white px-3.5 py-2.5 shadow-xl shadow-stone-900/10">
              <span class="grid h-8 w-8 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>
              </span>
              <div class="text-right">
                <div class="text-xs font-extrabold text-stone-900">تصحيح فوري للاختبار والواجب</div>
                <div class="text-[10px] text-stone-500">بتشوف إجابتك والإجابة الصح لكل سؤال</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- how it works -->
      <section id="how" class="scroll-mt-24 border-y border-stone-200/70 bg-white">
        <div class="mx-auto max-w-6xl px-5 py-16">
          <div class="text-center">
            <span class="text-[11px] font-extrabold uppercase tracking-wider text-brand-600">إزاي بتشتغل</span>
            <h2 class="mt-2 text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl">من الكود لدرجتك في ٤ خطوات</h2>
            <p class="mx-auto mt-3 max-w-xl text-sm leading-7 text-stone-600">
              كل اللي محتاجه رقم موبايلك والكود اللي خدته من المدرس — والباقي على المنصة.
            </p>
          </div>

          <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            @for (s of steps; track s.n) {
              <div class="relative rounded-2xl border border-stone-200/80 bg-[#fbfaf8] p-5 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md">
                <span class="absolute left-4 top-4 text-[28px] font-extrabold leading-none text-stone-200">{{ s.n }}</span>
                <span class="grid h-9 w-9 place-items-center rounded-xl bg-brand-500 text-white">
                  <span class="text-[15px]">{{ s.i }}</span>
                </span>
                <h3 class="mt-4 text-sm font-extrabold text-stone-900">{{ s.t }}</h3>
                <p class="mt-1.5 text-[12px] leading-6 text-stone-600">{{ s.d }}</p>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- tour -->
      <section id="tour" class="scroll-mt-24">
        <div class="mx-auto max-w-6xl px-5 py-16">
          <div class="text-center">
            <span class="text-[11px] font-extrabold uppercase tracking-wider text-brand-600">من جوّه المنصة</span>
            <h2 class="mt-2 text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl">شوف المنصة قبل ما تدخل</h2>
            <p class="mx-auto mt-3 max-w-xl text-sm leading-7 text-stone-600">
              دي شاشات حقيقية من المنصة — نفس اللي هتشوفه بعد ما تدخل بكودك.
            </p>
          </div>

          <div class="mt-10 grid items-start gap-5 md:grid-cols-2">
            @for (c of tour; track c.t) {
              <figure
                class="overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-stone-900/5"
                [class.md:col-span-2]="c.wide">
                <div class="overflow-hidden border-b border-stone-200/70 bg-stone-100">
                  <img [src]="c.img" [alt]="c.alt" loading="lazy" class="block h-auto w-full max-w-full" />
                </div>
                <figcaption class="p-4">
                  <div class="flex items-center gap-2">
                    <span class="text-[15px]">{{ c.i }}</span>
                    <h3 class="text-sm font-extrabold text-stone-900">{{ c.t }}</h3>
                  </div>
                  <p class="mt-1.5 text-[12px] leading-6 text-stone-600">{{ c.d }}</p>
                </figcaption>
              </figure>
            }
          </div>

          <div class="mt-5 grid items-center gap-6 overflow-hidden rounded-2xl border border-stone-200/80 bg-white p-6 md:grid-cols-[1fr_auto] md:p-8">
            <div>
              <span class="badge bg-brand-100 text-brand-700">على الموبايل</span>
              <h3 class="mt-3 text-lg font-extrabold text-stone-900">نفس التجربة من الموبايل</h3>
              <p class="mt-2 max-w-lg text-[13px] leading-7 text-stone-600">
                المنصة بتفتح من متصفح الموبايل زي الكمبيوتر — الدروس، الاختبار، والواجب، ونتيجتك على طول.
              </p>
              <div class="mt-4 grid gap-2 text-[12px] font-semibold text-stone-700 sm:grid-cols-2">
                @for (f of mobile; track f) {
                  <div class="flex items-center gap-2">
                    <span class="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>
                    </span>
                    {{ f }}
                  </div>
                }
              </div>
            </div>
            <div class="mx-auto w-[190px] shrink-0 rounded-[2rem] border-[6px] border-stone-900 bg-stone-900 shadow-xl shadow-stone-900/20">
              <div class="overflow-hidden rounded-[1.5rem] bg-white">
                <img src="/img/phone-quiz.webp" width="585" height="1266" alt="الاختبار على الموبايل" loading="lazy" class="block h-auto w-full max-w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- who -->
      <section id="who" class="scroll-mt-24 border-y border-stone-200/70 bg-white">
        <div class="mx-auto max-w-6xl px-5 py-16">
          <div class="text-center">
            <span class="text-[11px] font-extrabold uppercase tracking-wider text-brand-600">الطالب والمدرس</span>
            <h2 class="mt-2 text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl">المنصة شغّالة للاتنين</h2>
            <p class="mx-auto mt-3 max-w-xl text-sm leading-7 text-stone-600">
              الطالب بيدخل بكوده ويحل، والمدرس بيرفع الدروس ويبني الاختبارات ويتابع النتايج.
            </p>
          </div>

          <div class="mt-10 grid gap-5 lg:grid-cols-2">
            @for (p of people; track p.t) {
              <div class="rounded-2xl border border-stone-200/80 bg-[#fbfaf8] p-6">
                <div class="flex items-center gap-3">
                  <span class="grid h-10 w-10 place-items-center rounded-xl bg-brand-500 text-white">
                    <span class="text-base">{{ p.i }}</span>
                  </span>
                  <div>
                    <h3 class="text-base font-extrabold text-stone-900">{{ p.t }}</h3>
                    <p class="text-[11px] text-stone-500">{{ p.s }}</p>
                  </div>
                </div>
                <ul class="mt-5 space-y-3">
                  @for (f of p.f; track f) {
                    <li class="flex items-start gap-2.5 text-[13px] leading-6 text-stone-700">
                      <span class="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-700">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>
                      </span>
                      {{ f }}
                    </li>
                  }
                </ul>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- faq -->
      <section id="faq" class="scroll-mt-24">
        <div class="mx-auto max-w-3xl px-5 py-16">
          <div class="text-center">
            <span class="text-[11px] font-extrabold uppercase tracking-wider text-brand-600">أسئلة شائعة</span>
            <h2 class="mt-2 text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl">كل اللي بيتسأل عنه</h2>
          </div>

          <div class="mt-8 space-y-3">
            @for (q of faq; track q.q) {
              <details class="group rounded-2xl border border-stone-200/80 bg-white px-5 py-4 transition open:shadow-sm">
                <summary class="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-extrabold text-stone-900">
                  {{ q.q }}
                  <span class="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-stone-100 text-stone-500 transition group-open:rotate-45 group-open:bg-brand-50 group-open:text-brand-600">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
                  </span>
                </summary>
                <p class="mt-3 text-[13px] leading-7 text-stone-600">{{ q.a }}</p>
              </details>
            }
          </div>
        </div>
      </section>

      <!-- cta -->
      <section class="mx-auto max-w-6xl px-5 pb-16">
        <div class="relative overflow-hidden rounded-3xl bg-stone-900 px-6 py-12 text-center sm:px-12">
          <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,#f97316_0%,transparent_45%),radial-gradient(circle_at_82%_85%,#c2410c_0%,transparent_45%)] opacity-45"></div>
          <div class="relative">
            <h2 class="text-2xl font-extrabold text-white sm:text-3xl">الكود معاك؟ يبقى جاهز</h2>
            <p class="mx-auto mt-3 max-w-md text-sm leading-7 text-stone-300">
              ادخل برقم موبايلك والكود اللي خدته من المدرس، وابدأ من أول درس.
            </p>
            <div class="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a routerLink="/login" class="btn bg-brand-500 px-6 py-3 text-white hover:bg-brand-600">دخول الطلاب</a>
              <a href="#tour" class="btn border border-white/15 bg-white/5 px-6 py-3 text-white hover:bg-white/10">شوف الشاشات</a>
            </div>
          </div>
        </div>
      </section>

      <footer class="border-t border-stone-200/70">
        <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-stone-500 sm:flex-row">
          <div class="flex items-center gap-2.5">
            <span class="grid h-7 w-7 place-items-center rounded-lg bg-brand-500 text-white">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="15" r="4"/><path d="M10.8 12.2 20 3"/><path d="M16 4l4 4"/></svg>
            </span>
            <span>المفتاح — منصة الدروس والاختبارات</span>
          </div>
          <div class="flex items-center gap-5 font-bold text-stone-600">
            <a href="#tour" class="hover:text-brand-600">المنصة</a>
            <a routerLink="/login" class="hover:text-brand-600">دخول الطلاب</a>
          </div>
        </div>
      </footer>
    </div>
  `,
})
export class Landing {
  nav = [
    { l: 'إزاي بتشتغل', h: '#how' },
    { l: 'المنصة', h: '#tour' },
    { l: 'للطالب والمدرس', h: '#who' },
    { l: 'أسئلة', h: '#faq' },
  ];

  stats = [
    { t: 'فيديو الشرح', d: 'جوّا كل درس' },
    { t: 'اختبار + واجب', d: 'تصحيح تلقائي' },
    { t: 'نتيجة فورية', d: 'مع نموذج الإجابة' },
  ];

  steps = [
    { n: '01', i: '🔑', t: 'ادخل بكودك', d: 'رقم موبايلك والكود اللي خدته من المدرس — من غير تسجيل ولا SMS.' },
    { n: '02', i: '🎬', t: 'اتفرج على الدرس', d: 'فيديو الشرح شغّال جوّا المنصة، وتحتيه الاختبار والواجب على طول.' },
    { n: '03', i: '📝', t: 'حل وسلّم', d: 'اختار إجاباتك وسلّم مرة واحدة، والتصحيح بيحصل لوحده.' },
    { n: '04', i: '📊', t: 'شوف نتيجتك', d: 'درجتك ونموذج الإجابة بيظهروا على طول، وكل نتايجك في صفحة «نتايحي».' },
  ];

  tour: { i: string; t: string; d: string; img: string; alt: string; wide?: boolean }[] = [
    {
      i: '📝',
      t: 'الاختبار والواجب',
      d: 'سؤال وراه اختيارات، وزر تسليم واحد — والتصحيح بيحصل لوحده على طول.',
      img: '/img/shot-quiz.webp',
      alt: 'شاشة الطالب جوّه الاختبار — الأسئلة والاختيارات وزر التسليم',
      wide: true,
    },
    {
      i: '📈',
      t: 'نتايحي',
      d: 'كل اللي حلّته — الدرس، النوع، الدرجة، والتاريخ — في صفحة واحدة.',
      img: '/img/shot-results.webp',
      alt: 'صفحة نتايحي — جدول بكل الاختبارات والواجبات ودرجاتها',
    },
    {
      i: '✅',
      t: 'النتيجة ونموذج الإجابة',
      d: 'درجتك، وإجابتك جنب الإجابة الصح سؤال بسؤال.',
      img: '/img/shot-result.webp',
      alt: 'صفحة النتيجة — الدرجة ونموذج الإجابة',
    },
    {
      i: '📚',
      t: 'لوحة الطالب',
      d: 'دروسك مرتّبة بالوحدات، ومع كل درس حالة الاختبار والواجب ودرجته.',
      img: '/img/shot-student.webp',
      alt: 'لوحة الطالب — الدروس والوحدات وحالة كل درس',
    },
    {
      i: '👩‍🏫',
      t: 'لوحة المدرس',
      d: 'آخر التسليمات، متوسط الدرجات، ونسبة الحل لكل درس.',
      img: '/img/card-teacher.webp',
      alt: 'لوحة المدرس — الإحصائيات وآخر التسليمات',
    },
  ];

  mobile = ['فيديو الشرح جوّا المنصة', 'اختبار وواجب لكل درس', 'نتيجة فورية بعد التسليم', 'كل نتايجك في صفحة واحدة'];

  people = [
    {
      i: '🎓',
      t: 'للطالب',
      s: 'من الكود للدرجة',
      f: [
        'دخول برقم الموبايل والكود — من غير تسجيل ولا SMS.',
        'فيديو الشرح شغّال جوّا المنصة.',
        'محاولة واحدة لكل اختبار وواجب، والتصحيح تلقائي.',
        'درجتك ونموذج الإجابة بيظهروا بعد التسليم على طول.',
        'كل اللي حلّته ودرجاته في صفحة «نتايحي».',
      ],
    },
    {
      i: '🧑‍🏫',
      t: 'للمدرس',
      s: 'دروسك وطلابك في لوحة واحدة',
      f: [
        'ارفع الدرس بلينك فيديو يوتيوب، ويتعرض جوّا المنصة.',
        'اعمل اختبار وواجب بأسئلة اختيار من متعدد لكل درس.',
        'أضف طلاب وكود دخول لكل واحد، ووقّف أي حساب وقت ما تحب.',
        'تابع مين حل ومين لأ في كل درس.',
        'شوف النتايج، متوسط كل طالب، وترتيب الطلاب.',
      ],
    },
  ];

  faq = [
    { q: 'نسيت الكود بتاعي، أعمل إيه؟', a: 'الكود بتاخده من المدرس. كلّمه وهو يقدر يرجّعه لك أو يعملك كود جديد من لوحة الطلاب.' },
    { q: 'أقدر أحل الاختبار أكتر من مرة؟', a: 'لأ، محاولة واحدة بس لكل اختبار وواجب — عشان كده راجع إجاباتك قبل ما تسلّم.' },
    { q: 'النتيجة بتظهر إمتى؟', a: 'على طول بعد التسليم، ومعاها نموذج الإجابة عشان تعرف غلطت في إيه وتراجع الدرس.' },
    { q: 'محتاج أحمّل تطبيق؟', a: 'لأ. المنصة بتفتح من المتصفح على الموبايل أو الكمبيوتر، بنفس التجربة.' },
    { q: 'المدرس بيعمل إيه في المنصة؟', a: 'بيرفع الدروس، بيعمل اختبار وواجب لكل درس، وبيتابع مين حل ومين لأ ونتايج كل طالب.' },
  ];
}
