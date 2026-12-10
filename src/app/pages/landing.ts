import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ThemeToggle } from '../shared/theme-toggle';

@Component({
  selector: 'app-landing',
  imports: [RouterLink, ThemeToggle],
  template: `
    <div class="min-h-screen bg-[#fbfaf8]">
      <header class="sticky top-0 z-30 border-b border-stone-200/70 bg-[#fbfaf8]/85 backdrop-blur">
        <div class="mx-auto flex max-w-5xl items-center justify-between px-5 py-3.5">
          <a routerLink="/" class="flex items-center gap-2.5">
            <span class="grid h-9 w-9 place-items-center rounded-xl bg-brand-500 text-white shadow-sm shadow-brand-500/30">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="15" r="4"/><path d="M10.8 12.2 20 3"/><path d="M16 4l4 4"/></svg>
            </span>
            <span class="text-lg font-extrabold tracking-tight">المفتاح</span>
          </a>
          <div class="flex items-center gap-2">
            <app-theme-toggle />
            <a routerLink="/login" class="btn-primary">دخول الطلاب</a>
          </div>
        </div>
      </header>

      <section class="relative overflow-hidden">
        <div class="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-brand-200/40 blur-3xl"></div>
        <div class="relative mx-auto max-w-5xl px-5 pb-14 pt-16 text-center">
          <span class="badge bg-brand-100 text-brand-700">منصة الدروس والاختبارات</span>
          <h1 class="mx-auto mt-5 max-w-2xl text-4xl font-extrabold leading-[1.3] tracking-tight text-stone-900 md:text-5xl">
            دروسك، اختباراتك، ونتايجك<br /><span class="text-brand-600">في مكان واحد</span>
          </h1>
          <p class="mx-auto mt-5 max-w-xl text-[15px] leading-8 text-stone-600">
            اتفرج على شرح الدرس جوّا المنصة، حل الاختبار والواجب، وشوف درجتك ونموذج الإجابة على طول.
          </p>
          <div class="mt-8 flex justify-center">
            <a routerLink="/login" class="btn-primary px-7 py-3.5 text-[15px]">ادخل بكودك</a>
          </div>

          <!-- mock lesson card -->
          <div class="mx-auto mt-12 max-w-2xl rounded-[1.5rem] border border-stone-200 bg-white p-4 text-right shadow-xl shadow-stone-900/5">
            <div class="flex items-center justify-between border-b border-stone-100 pb-3">
              <div class="flex items-center gap-2 text-xs font-bold text-stone-500">
                <span class="h-2.5 w-2.5 rounded-full bg-brand-500"></span> الدرس الأول · المتغيرات
              </div>
              <span class="badge bg-stone-100 text-stone-600">شرح بالفيديو</span>
            </div>
            <div class="mt-3 aspect-video overflow-hidden rounded-xl bg-stone-900">
              <div class="relative grid h-full place-items-center">
                <div class="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#fdba74_0%,transparent_45%),radial-gradient(circle_at_75%_70%,#ea580c_0%,transparent_40%)] opacity-40"></div>
                <div class="relative grid h-14 w-14 place-items-center rounded-full bg-white/95 text-brand-600 shadow-lg">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                </div>
              </div>
            </div>
            <div class="mt-3 grid gap-2 sm:grid-cols-2">
              <div class="flex items-center justify-between rounded-lg border border-stone-100 px-3 py-2 text-xs font-semibold">
                <span>الاختبار</span><span class="badge bg-stone-100 text-stone-600">اختيار من متعدد</span>
              </div>
              <div class="flex items-center justify-between rounded-lg border border-stone-100 px-3 py-2 text-xs font-semibold">
                <span>الواجب</span><span class="badge bg-stone-100 text-stone-600">اختيار من متعدد</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="mx-auto max-w-5xl px-5 py-14">
        <h2 class="text-center text-2xl font-extrabold tracking-tight text-stone-900">إزاي تستخدم المنصة</h2>
        <div class="mt-8 grid gap-4 md:grid-cols-3">
          @for (s of steps; track s.n) {
            <div class="card p-6">
              <span class="grid h-9 w-9 place-items-center rounded-xl bg-brand-500 text-sm font-extrabold text-white">{{ s.n }}</span>
              <h3 class="mt-4 font-bold text-stone-900">{{ s.t }}</h3>
              <p class="mt-1.5 text-sm leading-7 text-stone-600">{{ s.d }}</p>
            </div>
          }
        </div>
      </section>

      <section class="border-y border-stone-200/70 bg-white">
        <div class="mx-auto grid max-w-5xl gap-4 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
          @for (f of features; track f.t) {
            <div class="rounded-2xl border border-stone-200 p-5">
              <div class="text-xl">{{ f.icon }}</div>
              <h3 class="mt-3 text-sm font-bold text-stone-900">{{ f.t }}</h3>
              <p class="mt-1 text-[13px] leading-6 text-stone-600">{{ f.d }}</p>
            </div>
          }
        </div>
      </section>

      <section class="mx-auto max-w-5xl px-5 py-14">
        <div class="relative overflow-hidden rounded-3xl bg-stone-900 px-8 py-12 text-center">
          <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#ea580c_0%,transparent_45%),radial-gradient(circle_at_80%_80%,#f97316_0%,transparent_40%)] opacity-40"></div>
          <div class="relative">
            <h2 class="text-2xl font-extrabold text-white">الكود معاك؟ يبقى جاهز</h2>
            <p class="mx-auto mt-3 max-w-md text-sm leading-7 text-stone-300">ادخل برقم موبايلك والكود اللي خدته من المدرس.</p>
            <a routerLink="/login" class="btn mt-6 bg-brand-500 px-6 py-3 text-white hover:bg-brand-600">دخول الطلاب</a>
          </div>
        </div>
      </section>

      <footer class="border-t border-stone-200/70">
        <div class="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-stone-500 sm:flex-row">
          <span>المفتاح — منصة الدروس والاختبارات</span>
          <a routerLink="/login" class="font-bold text-stone-600 hover:text-brand-600">دخول</a>
        </div>
      </footer>
    </div>
  `,
})
export class Landing {
  steps = [
    { n: 1, t: 'ادخل بكودك', d: 'رقم موبايلك والكود اللي خدته من المدرس — من غير تسجيل.' },
    { n: 2, t: 'اتفرج على الدرس', d: 'فيديو الشرح شغال جوّا المنصة، تحتيه الاختبار والواجب.' },
    { n: 3, t: 'حل وشوف نتيجتك', d: 'النتيجة بتظهر على طول مع نموذج الإجابة.' },
  ];

  features = [
    { icon: '🎬', t: 'شرح بالفيديو', d: 'كل درس بفيديوه مجوّا المنصة.' },
    { icon: '📝', t: 'اختبار وواجب', d: 'أسئلة اختيار من متعدد لكل درس.' },
    { icon: '⚡', t: 'نتيجة فورية', d: 'درجتك ونموذج الإجابة بعد التسليم.' },
    { icon: '📊', t: 'نتايحي', d: 'كل اللي حلّته ودرجاته في صفحة واحدة.' },
  ];
}
