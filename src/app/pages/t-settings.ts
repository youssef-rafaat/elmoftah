import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Store } from '../core/store.service';

@Component({
  selector: 'app-t-settings',
  imports: [FormsModule],
  template: `
    <div class="animate-in max-w-2xl">
      <h1 class="text-2xl font-extrabold tracking-tight">إعدادات المنصة</h1>
      <p class="mt-1 text-sm text-stone-600">البيانات دي بتظهر للطالب في المنصة.</p>

      <div class="card mt-5 space-y-4 p-5">
        <div class="grid gap-3 sm:grid-cols-2">
          <div>
            <label class="label">اسم المدرس</label>
            <input class="input" [(ngModel)]="f.name" />
          </div>
          <div>
            <label class="label">الصفة</label>
            <input class="input" [(ngModel)]="f.title" placeholder="مدرس الفيزياء" />
          </div>
          <div>
            <label class="label">المادة</label>
            <input class="input" [(ngModel)]="f.subject" />
          </div>
          <div>
            <label class="label">الصف</label>
            <input class="input" [(ngModel)]="f.grade" />
          </div>
          <div>
            <label class="label">رقم الموبايل</label>
            <input class="input" [(ngModel)]="f.phone" dir="ltr" />
          </div>
          <div>
            <label class="label">اسم المنصة</label>
            <input class="input" [(ngModel)]="f.platformName" />
          </div>
        </div>
        <div class="flex items-center gap-2">
          <button class="btn-primary" (click)="save()">حفظ</button>
          @if (saved()) { <span class="text-xs font-bold text-emerald-600">اتحفظ ✓</span> }
        </div>
      </div>

      <div class="card mt-4 p-5">
        <h2 class="text-sm font-extrabold">بيانات النسخة التجريبية</h2>
        <p class="mt-1 text-xs leading-6 text-stone-600">
          النسخة دي بتحفظ البيانات على جهازك (localStorage). ترجيع البيانات بيمسح كل اللي ضفته ويرجّع الدروس والطلاب الأصليين.
        </p>
        <button class="btn mt-3 border border-red-200 bg-red-50 text-red-700 hover:bg-red-100" (click)="reset()">ترجيع البيانات الأصلية</button>
      </div>
    </div>
  `,
})
export class TSettings {
  store = inject(Store);
  private router = inject(Router);
  saved = signal(false);
  f = { ...this.store.teacher() };

  save() {
    this.store.updateTeacher(this.f);
    this.saved.set(true);
    setTimeout(() => this.saved.set(false), 2000);
  }

  reset() {
    if (!confirm('ترجّع البيانات الأصلية وتمسح اللي ضفته؟')) return;
    this.store.reset();
    this.router.navigateByUrl('/teacher');
  }
}
