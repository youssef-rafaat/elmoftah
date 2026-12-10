import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Store } from '../core/store.service';

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const makeCode = () =>
  Array.from({ length: 6 }, () => CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join('');

@Component({
  selector: 'app-t-students',
  imports: [FormsModule],
  template: `
    <div class="animate-in">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 class="text-2xl font-extrabold tracking-tight">الطلاب</h1>
          <p class="mt-1 text-sm text-stone-600">{{ store.students().length }} طالب · {{ activeCount() }} مفعّل</p>
        </div>
        <button class="btn-primary" (click)="showForm.set(!showForm())">+ طالب جديد</button>
      </div>

      @if (showForm()) {
        <div class="card mt-4 p-5">
          <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label class="label">الاسم</label>
              <input class="input" [(ngModel)]="name" placeholder="اسم الطالب" />
            </div>
            <div>
              <label class="label">الموبايل</label>
              <input class="input" [(ngModel)]="phone" dir="ltr" placeholder="01xxxxxxxxx" />
            </div>
            <div>
              <label class="label">الصف</label>
              <input class="input" [(ngModel)]="grade" [placeholder]="store.teacher().grade" />
            </div>
            <div>
              <label class="label">الكود</label>
              <div class="flex gap-2">
                <input class="input tracking-widest" [(ngModel)]="code" dir="ltr" />
                <button class="btn-ghost shrink-0 !px-3" (click)="code = makeCode()" title="كود جديد">↻</button>
              </div>
            </div>
          </div>
          @if (err()) {
            <p class="mt-3 rounded-lg bg-red-50 px-3 py-2 text-[11px] font-bold text-red-700">{{ err() }}</p>
          }
          <div class="mt-4 flex gap-2">
            <button class="btn-primary" [disabled]="!canAdd()" [class.opacity-50]="!canAdd()" (click)="add()">إضافة</button>
            <button class="btn-ghost" (click)="showForm.set(false)">إلغاء</button>
          </div>
        </div>
      }

      <div class="mt-5 flex flex-wrap items-center gap-3">
        <input class="input max-w-xs" [(ngModel)]="search" placeholder="ابحث بالاسم أو الرقم" />
        <span class="text-[11px] text-stone-500">اضغط على الكود عشان تنقله.</span>
      </div>

      <div class="card mt-4 overflow-x-auto">
        <table class="w-full min-w-[640px] text-right text-sm">
          <thead class="bg-stone-50 text-[11px] font-bold text-stone-500">
            <tr>
              <th class="px-4 py-3">الطالب</th>
              <th class="px-4 py-3">الموبايل</th>
              <th class="px-4 py-3">الكود</th>
              <th class="px-4 py-3">حل</th>
              <th class="px-4 py-3">الحالة</th>
              <th class="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            @for (s of filtered(); track s.id) {
              <tr class="border-t border-stone-100">
                <td class="px-4 py-3">
                  <div class="flex items-center gap-2.5">
                    <span class="grid h-8 w-8 place-items-center rounded-full bg-brand-50 text-[11px] font-extrabold text-brand-700">{{ s.name.charAt(0) }}</span>
                    <span class="font-bold text-stone-900">{{ s.name }}</span>
                  </div>
                </td>
                <td class="px-4 py-3 text-xs text-stone-600" dir="ltr">{{ s.phone }}</td>
                <td class="px-4 py-3">
                  <button class="rounded-lg bg-stone-100 px-2 py-1 text-[11px] font-extrabold tracking-widest text-stone-700 hover:bg-stone-200" (click)="copy(s.code)" dir="ltr">{{ s.code }}</button>
                </td>
                <td class="px-4 py-3 text-xs font-semibold text-stone-700">{{ subsCount(s.id) }} تسليم</td>
                <td class="px-4 py-3">
                  <button class="badge" [class]="s.active ? 'bg-emerald-50 text-emerald-700' : 'bg-stone-100 text-stone-500'" (click)="toggle(s.id, s.active)">
                    {{ s.active ? 'مفعّل' : 'موقوف' }}
                  </button>
                </td>
                <td class="px-4 py-3 text-left">
                  <button class="text-[11px] font-bold text-red-600 hover:underline" (click)="remove(s.id, s.name)">حذف</button>
                </td>
              </tr>
            } @empty {
              <tr><td colspan="6" class="px-4 py-10 text-center text-sm text-stone-500">مفيش نتايج للبحث.</td></tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
})
export class TStudents {
  store = inject(Store);
  showForm = signal(false);
  search = '';
  name = '';
  phone = '';
  grade = '';
  code = makeCode();

  makeCode = makeCode;

  activeCount = computed(() => this.store.students().filter((s) => s.active).length);

  filtered = computed(() => {
    const q = this.search.trim();
    const list = this.store.students();
    if (!q) return list;
    return list.filter((s) => s.name.includes(q) || s.phone.includes(q));
  });

  canAdd = computed(() => !!(this.name.trim() && this.phone.trim() && this.code.trim()));

  subsCount(id: string) {
    return this.store.submissions().filter((s) => s.studentId === id).length;
  }

  err = signal('');

  async add() {
    this.err.set('');
    const res = await this.store.addStudent({
      name: this.name.trim(),
      phone: this.phone.trim(),
      code: this.code.trim().toUpperCase(),
      grade: this.grade.trim() || this.store.teacher().grade,
      active: true,
    });
    if (!res.ok) {
      this.err.set(res.error || 'مش عارفين نضيف الطالب.');
      return;
    }
    this.name = '';
    this.phone = '';
    this.grade = '';
    this.code = makeCode();
    this.showForm.set(false);
  }

  toggle(id: string, active: boolean) {
    this.store.updateStudent(id, { active: !active });
  }

  remove(id: string, name: string) {
    if (confirm(`تحذف الطالب «${name}» وكل نتايجه؟`)) this.store.removeStudent(id);
  }

  copy(code: string) {
    navigator.clipboard?.writeText(code);
  }
}
