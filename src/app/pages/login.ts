import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Store } from '../core/store.service';
import { ThemeToggle } from '../shared/theme-toggle';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink, ThemeToggle],
  template: `
    <div class="grid min-h-screen lg:grid-cols-2">
      <div class="flex flex-col justify-center px-6 py-12 sm:px-14">
        <div class="mb-10 flex items-center justify-between">
        <a routerLink="/" class="inline-flex items-center gap-2.5 self-start">
          <span class="grid h-9 w-9 place-items-center rounded-xl bg-brand-500 text-white">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="15" r="4"/><path d="M10.8 12.2 20 3"/><path d="M16 4l4 4"/></svg>
          </span>
          <span class="text-lg font-extrabold">المفتاح</span>
        </a>
        <app-theme-toggle />
        </div>

        <h1 class="text-3xl font-extrabold tracking-tight text-stone-900">ادخل على المنصة</h1>
        <p class="mt-2 text-sm text-stone-600">الطالب يدخل برقمه والكود اللي خده من المدرس.</p>

        <p class="mt-3 rounded-lg bg-stone-100 px-3 py-2 text-xs font-semibold text-stone-600">
          للتجربة: رقم <span dir="ltr">01000000001</span> والكود <span dir="ltr">DEMO01</span>
        </p>

        <div class="mt-8 max-w-md">
          @if (mode() === 'student') {
            <label class="label">رقم الموبايل</label>
            <input class="input" [(ngModel)]="phone" placeholder="01xxxxxxxxx" inputmode="numeric" dir="ltr" />
            <label class="label mt-4">الكود</label>
            <input class="input tracking-[0.35em] uppercase" [(ngModel)]="code" placeholder="ABC123" dir="ltr" maxlength="8" (keyup.enter)="submit()" />
            @if (error()) {
              <p class="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">{{ error() }}</p>
            }
            <button class="btn-primary mt-5 w-full py-3" [disabled]="busy() || !phone.trim() || !code.trim()" [class.opacity-60]="busy() || !phone.trim() || !code.trim()" (click)="submit()">
              {{ busy() ? 'بيدخل…' : 'دخول' }}
            </button>
            <button class="mt-4 w-full text-center text-[11px] font-bold text-stone-400 hover:text-stone-700" (click)="switchMode('teacher')">
              دخول المدرس
            </button>
          } @else {
            <label class="label">باسورد المدرس</label>
            <input class="input" type="password" [(ngModel)]="password" dir="ltr" (keyup.enter)="submitTeacher()" />
            @if (error()) {
              <p class="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">{{ error() }}</p>
            }
            <button class="btn-dark mt-5 w-full py-3" [disabled]="busy() || !password.trim()" [class.opacity-60]="busy() || !password.trim()" (click)="submitTeacher()">
              {{ busy() ? 'بيدخل…' : 'دخول لوحة المدرس' }}
            </button>
            <button class="mt-4 w-full text-center text-[11px] font-bold text-stone-400 hover:text-stone-700" (click)="switchMode('student')">
              رجوع لدخول الطالب
            </button>
          }
        </div>
      </div>

      <div class="relative hidden overflow-hidden bg-stone-900 lg:block">
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,#f97316_0%,transparent_45%),radial-gradient(circle_at_80%_75%,#c2410c_0%,transparent_40%)] opacity-70"></div>
        <div class="relative flex h-full flex-col justify-center px-14 text-white">
          <h2 class="text-3xl font-extrabold leading-snug">دروسك<br />واختباراتك<br />في مكان واحد</h2>
          <p class="mt-4 max-w-sm text-sm leading-8 text-stone-300">
            فيديو الشرح، الاختبار، الواجب، ونتيجتك — كلها جوّا المنصة.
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
  mode = signal<'student' | 'teacher'>('student');
  phone = '';
  code = '';
  password = '';
  error = signal('');
  busy = signal(false);

  bullets = ['فيديو الشرح جوّا المنصة', 'تصحيح تلقائي ونتيجة فورية', 'كل نتايجك في صفحة واحدة'];

  switchMode(m: 'student' | 'teacher') {
    this.mode.set(m);
    this.error.set('');
  }

  async submit() {
    if (this.busy()) return;
    if (!this.phone.trim() || !this.code.trim()) {
      this.error.set('اكتب رقم موبايلك والكود اللي خدته من المدرس.');
      return;
    }
    this.error.set('');
    this.busy.set(true);
    const res = await this.store.loginStudent(this.phone, this.code);
    this.busy.set(false);
    if (!res.ok) {
      this.error.set(res.error ?? 'حصل خطأ');
      return;
    }
    this.router.navigateByUrl('/student');
  }

  async submitTeacher() {
    if (this.busy()) return;
    if (!this.password.trim()) {
      this.error.set('اكتب باسورد المدرس.');
      return;
    }
    this.error.set('');
    this.busy.set(true);
    const res = await this.store.loginTeacher(this.password);
    this.busy.set(false);
    if (!res.ok) {
      this.error.set(res.error ?? 'حصل خطأ');
      return;
    }
    this.router.navigateByUrl('/teacher');
  }
}
