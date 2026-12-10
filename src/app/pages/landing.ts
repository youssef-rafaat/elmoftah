import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-landing',
  imports: [RouterLink],
  template: `
    <div class="min-h-screen bg-[#fbfaf8]">
      <!-- nav -->
      <header class="sticky top-0 z-30 border-b border-stone-200/70 bg-[#fbfaf8]/85 backdrop-blur">
        <div class="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <a routerLink="/" class="flex items-center gap-2.5">
            <span class="grid h-9 w-9 place-items-center rounded-xl bg-brand-500 text-white shadow-sm shadow-brand-500/30">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v14"/><path d="M9 19v-8h6v8"/></svg>
            </span>
            <span class="text-lg font-extrabold tracking-tight">المفتاح</span>
          </a>
          <nav class="hidden items-center gap-7 text-sm font-semibold text-stone-600 md:flex">
            <a href="#features" class="hover:text-brand-600">المزايا</a>
            <a href="#how" class="hover:text-brand-600">إزاي بتشتغل</a>
            <a href="#sides" class="hover:text-brand-600">للمدرس والطالب</a>
          </nav>
          <div class="flex items-center gap-2">
            <a routerLink="/login" class="btn-ghost">دخول الطالب</a>
            <a routerLink="/login" class="btn-primary">دخول المدرس</a>
          </div>
        </div>
      </header>

      <!-- hero -->
      <section class="relative overflow-hidden">
        <div class="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-brand-200/40 blur-3xl"></div>
        <div class="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-14 lg:grid-cols-2 lg:pt-20">
          <div class="animate-in">
            <span class="badge bg-brand-100 text-brand-700">منصة أونلاين كاملة · للمدرس والطالب</span>
            <h1 class="mt-5 text-4xl font-extrabold leading-[1.25] tracking-tight text-stone-900 md:text-5xl">
              شرحك، اختبارك، ونتايج طلابك<br />
              في <span class="text-brand-600">منصة واحدة باسمك</span>
            </h1>
            <p class="mt-5 max-w-lg text-[15px] leading-8 text-stone-600">
              المدرس يرفع شرحه من يوتيوب، يعمل اختبار وواجب، ويشوف مين حل ومين لأ.
              والطالب يدخل بكوده، يتفرج، يحل، ويشوف نتيجته على طول.
            </p>
            <div class="mt-8 flex flex-wrap items-center gap-3">
              <a routerLink="/login" class="btn-primary px-6 py-3 text-[15px]">جرّب المنصة دلوقتي</a>
              <a href="#how" class="btn-ghost px-6 py-3 text-[15px]">شوف إزاي بتشتغل</a>
            </div>
            <div class="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-stone-500">
              <div><span class="text-lg font-extrabold text-stone-900">1</span> كود لكل طالب</div>
              <div><span class="text-lg font-extrabold text-stone-900">0</span> ورق ولا تصحيح</div>
              <div><span class="text-lg font-extrabold text-stone-900">∞</span> دروس واختبارات</div>
            </div>
          </div>

          <!-- mock -->
          <div class="animate-in relative">
            <div class="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-brand-200/60 to-transparent blur-xl"></div>
            <div class="relative rounded-[1.75rem] border border-stone-200 bg-white p-4 shadow-xl shadow-stone-900/5">
              <div class="flex items-center justify-between border-b border-stone-100 pb-3">
                <div class="flex items-center gap-2 text-xs font-bold text-stone-500">
                  <span class="h-2.5 w-2.5 rounded-full bg-brand-500"></span> منصة أ. أحمد سمير
                </div>
                <span class="badge bg-emerald-50 text-emerald-700">الثالث الثانوي</span>
              </div>
              <div class="mt-3 aspect-video overflow-hidden rounded-xl bg-stone-900">
                <div class="relative grid h-full place-items-center">
                  <div class="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#fdba74_0%,transparent_45%),radial-gradient(circle_at_75%_70%,#ea580c_0%,transparent_40%)] opacity-40"></div>
                  <div class="relative grid h-14 w-14 place-items-center rounded-full bg-white/95 text-brand-600 shadow-lg">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                  </div>
                  <span class="absolute bottom-3 right-3 rounded-md bg-black/60 px-2 py-1 text-[10px] font-bold text-white">YouTube · 18:42</span>
                </div>
              </div>
              <div class="mt-3 space-y-2">
                @for (row of mockRows; track row.t) {
                  <div class="flex items-center justify-between rounded-lg border border-stone-100 px-3 py-2">
                    <span class="text-xs font-semibold text-stone-700">{{ row.t }}</span>
                    <span class="badge" [class]="row.done ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'">
                      {{ row.done ? 'حل' : 'لسه' }}
                    </span>
                  </div>
                }
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- features -->
      <section id="features" class="mx-auto max-w-6xl px-5 py-16">
        <div class="max-w-2xl">
          <span class="badge bg-stone-900 text-white">المزايا</span>
          <h2 class="mt-4 text-3xl font-extrabold tracking-tight text-stone-900">كل اللي المدرس محتاجه، بدون ورق</h2>
          <p class="mt-3 text-stone-600">مش بس صفحة دروس — منصة كاملة فيها إدارة طلاب، اختبارات، تصحيح تلقائي، وتقارير.</p>
        </div>
        <div class="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          @for (f of features; track f.t) {
            <div class="card p-5 transition hover:-translate-y-0.5 hover:shadow-md">
              <div class="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-xl">{{ f.icon }}</div>
              <h3 class="mt-4 font-bold text-stone-900">{{ f.t }}</h3>
              <p class="mt-1.5 text-sm leading-7 text-stone-600">{{ f.d }}</p>
            </div>
          }
        </div>
      </section>

      <!-- sides -->
      <section id="sides" class="mx-auto max-w-6xl px-5 pb-16">
        <div class="grid gap-5 lg:grid-cols-2">
          <div class="card overflow-hidden">
            <div class="bg-stone-900 px-6 py-5 text-white">
              <span class="badge bg-white/10 text-white">ناحية المدرس</span>
              <h3 class="mt-3 text-xl font-extrabold">لوحة تحكم كاملة</h3>
            </div>
            <ul class="space-y-3 p-6 text-sm text-stone-700">
              @for (x of teacherList; track x) {
                <li class="flex gap-3"><span class="mt-0.5 text-brand-500">✓</span><span>{{ x }}</span></li>
              }
            </ul>
          </div>
          <div class="card overflow-hidden">
            <div class="bg-brand-500 px-6 py-5 text-white">
              <span class="badge bg-white/20 text-white">ناحية الطالب</span>
              <h3 class="mt-3 text-xl font-extrabold">تجربة بسيطة من الموبايل</h3>
            </div>
            <ul class="space-y-3 p-6 text-sm text-stone-700">
              @for (x of studentList; track x) {
                <li class="flex gap-3"><span class="mt-0.5 text-brand-500">✓</span><span>{{ x }}</span></li>
              }
            </ul>
          </div>
        </div>
      </section>

      <!-- how -->
      <section id="how" class="border-y border-stone-200/70 bg-white">
        <div class="mx-auto max-w-6xl px-5 py-16">
          <h2 class="text-3xl font-extrabold tracking-tight text-stone-900">إزاي بتشتغل؟</h2>
          <div class="mt-9 grid gap-6 md:grid-cols-3">
            @for (s of steps; track s.n) {
              <div class="relative rounded-2xl border border-stone-200 p-6">
                <span class="absolute -top-4 right-6 grid h-9 w-9 place-items-center rounded-xl bg-brand-500 text-sm font-extrabold text-white">{{ s.n }}</span>
                <h3 class="mt-3 font-bold text-stone-900">{{ s.t }}</h3>
                <p class="mt-2 text-sm leading-7 text-stone-600">{{ s.d }}</p>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- cta -->
      <section class="mx-auto max-w-6xl px-5 py-16">
        <div class="relative overflow-hidden rounded-3xl bg-stone-900 px-8 py-12 text-center">
          <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#ea580c_0%,transparent_45%),radial-gradient(circle_at_80%_80%,#f97316_0%,transparent_40%)] opacity-40"></div>
          <div class="relative">
            <h2 class="text-3xl font-extrabold text-white">ابدأ بمنصة باسمك النهاردة</h2>
            <p class="mx-auto mt-3 max-w-xl text-sm leading-7 text-stone-300">
              جرّب النسخة التجريبية: ادخل كمدرس عشان تشوف لوحة التحكم، أو ادخل كطالب بالكود.
            </p>
            <div class="mt-7 flex flex-wrap justify-center gap-3">
              <a routerLink="/login" class="btn bg-brand-500 px-6 py-3 text-white hover:bg-brand-600">دخول المدرس</a>
              <a routerLink="/login" class="btn border border-white/20 px-6 py-3 text-white hover:bg-white/10">دخول الطالب</a>
            </div>
          </div>
        </div>
      </section>

      <footer class="border-t border-stone-200/70">
        <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-7 text-xs text-stone-500 sm:flex-row">
          <span>المفتاح — منصة تعليمية للمدرس والطالب</span>
          <span>نسخة تجريبية · البيانات محفوظة على جهازك</span>
        </div>
      </footer>
    </div>
  `,
})
export class Landing {
  mockRows = [
    { t: 'الدرس ١ · الشحنة وقانون كولوم', done: true },
    { t: 'واجب الدرس ١', done: true },
    { t: 'الدرس ٢ · المجال الكهربي', done: false },
  ];

  features = [
    { icon: '🎬', t: 'شرح بالفيديو', d: 'حط لينك يوتيوب والشرح يشتغل جوّا المنصة نفسها — من غير ما الطالب يسيب الصفحة.' },
    { icon: '📝', t: 'اختبار وواجب', d: 'أسئلة اختيار من متعدد، تصحيح تلقائي، ومحاولة واحدة لكل طالب.' },
    { icon: '👥', t: 'إدارة الطلاب', d: 'ضيف الطلاب، ادي كل واحد كود، وقفل أو افتح حسابه في ثانية.' },
    { icon: '📊', t: 'مين حل ومين لأ', d: 'شوف لكل درس مين سلّم ومين لسه، ونتايج كل طالب.' },
    { icon: '⚡', t: 'نتيجة فورية', d: 'الطالب يشوف درجته ونموذج الإجابة لحظة ما يسلّم.' },
    { icon: '🏷️', t: 'باسم المدرس', d: 'اسمك، مادتك، وصفتك على المنصة — مش اسم حد تاني.' },
  ];

  teacherList = [
    'رفع الدروس وشرحها بفيديو يوتيوب مدمج',
    'بناء اختبار وواجب لكل درس بأسئلة واختيارات',
    'قائمة الطلاب وأكوادهم وتفعيل/إيقاف الحساب',
    'شاشة «مين حل ومين لأ» لكل درس',
    'نتايج الطلاب ومتوسطاتهم في مكان واحد',
    'ضبط اسم المدرس وبيانات المنصة',
  ];

  studentList = [
    'دخول برقم الموبايل والكود — بدون تسجيل معقّد',
    'كل الدروس مرتّبة بالوحدات',
    'فيديو الشرح شغال جوّا المنصة',
    'يحل الاختبار والواجب مرة واحدة',
    'درجته ونموذج الإجابة على طول',
    'صفحة نتايج بكل اللي حلّه',
  ];

  steps = [
    { n: 1, t: 'المدرس يجهّز', d: 'يضيف الدرس بلينك يوتيوب، ويحط أسئلة الاختبار والواجب.' },
    { n: 2, t: 'الطالب يدخل بكوده', d: 'برقمه والكود اللي خده من المدرس، يشوف دروسه ويحل.' },
    { n: 3, t: 'النتيجة تظهر', d: 'الطالب يشوف درجته، والمدرس يشوف مين حل ومين لأ ونتايج الكل.' },
  ];
}
