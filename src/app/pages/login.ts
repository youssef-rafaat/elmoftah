import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Store } from '../core/store.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  template: `
    <div class="grid min-h-screen lg:grid-cols-2">
      <!-- form side -->
      <div class="flex flex-col justify-center px-6 py-12 sm:px-14">
        <a routerLink="/" class="mb-10 inline-flex items-center gap-2.5 self-start">
          <span class="grid h-9 w-9 place-items-center rounded-xl bg-brand-500 text-white">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v14"/><path d="M9 19v-8h6v8"/></svg>
          </span>
          <span class="text-lg font-extrabold">المفتاح</span>
        </a>

        <h1 class="text-3xl font-extrabold tracking-tight text-stone-900">ادخل على المنصة</h1>
        <p class="mt-2 text-sm text-stone-600">الطالب يدخل برقمه والكود اللي خده من المدرس.</p>

        <div class="mt-8 max-w-md">
          <label class="label">رقم الموبايل</label>
          <input class="input" [(ngModel)]="phone" placeholder="01xxxxxxxxx" inputmode="numeric" dir="ltr" />
          <label class="label mt-4">الكود</label>
          <input class="input tracking-[0.35em] uppercase" [(ngModel)]="code" placeholder="ABC123" dir="ltr" maxlength="8" (keyup.enter)="submit()" />
          @if (error()) {
            <p class="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">{{ error() }}</p>
          }
          <button class="btn-primary mt-5 w-full py-3" (click)="submit()">دخول</button>

          <div class="my-7 flex items-center gap-3 text-[11px] font-semibold text-stone-400">
            <span class="h-px flex-1 bg-stone-200"></span> أو <span class="h-px flex-1 bg-stone-200"></span>
          </div>

          <button class="btn-dark w-full py-3" (click)="teacher()">دخول المدرس</button>
          <p class="mt-3 text-center text-[11px] leading-5 text-stone-500">
            نسخة تجريبية · دخول الطالب للتجربة: <span dir="ltr" class="font-bold">01099887766</span> — الكود <span dir="ltr" class="font-bold">7G8H9I</span>
          </p>
        </div>
      </div>

      <!-- art side -->
      <div class="relative hidden overflow-hidden bg-stone-900 lg:block">
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,#f97316_0%,transparent_45%),radial-gradient(circle_at_80%_75%,#c2410c_0%,transparent_40%)] opacity-70"></div>
        <div class="relative flex h-full flex-col justify-center px-14 text-white">
          <h2 class="text-3xl font-extrabold leading-snug">منصتك التعليمية<br />من أول درس لآخر نتيجة</h2>
          <p class="mt-4 max-w-sm text-sm leading-8 text-stone-300">
            فيديو الشرح، الاختبار، الواجب، والتصحيح — كله في مكان واحد، وكل ده باسم المدرس.
          </p>
          <div class="mt-10 space-y-3">
            @for (x of bullets; track x) {
              <div class="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm">
                <span class="grid h-7 w-7 place-items-center rounded-lg bg-brand-500 text-xs font-bold">✓</span>
                {{ x }}
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
})
export class Login {
  private store = inject(Store);
  private router = inject(Router);
  phone = '';
  code = '';
  error = signal('');

  bullets = ['فيديو الشرح مدمج من يوتيوب', 'تصحيح تلقائي ونتيجة فورية', 'متابعة مين حل ومين لأ'];

  submit() {
    const res = this.store.loginStudent(this.phone, this.code);
    if (!res.ok) {
      this.error.set(res.error ?? 'حصل خطأ');
      return;
    }
    this.router.navigateByUrl('/student');
  }

  teacher() {
    this.store.loginTeacher();
    this.router.navigateByUrl('/teacher');
  }
}
