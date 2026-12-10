import { Injectable, signal } from '@angular/core';

const KEY = 'elmoftah.theme';

@Injectable({ providedIn: 'root' })
export class Theme {
  readonly dark = signal<boolean>(false);

  constructor() {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {}
    this.dark.set(saved === 'dark');
    this.apply();
  }

  toggle() {
    this.dark.set(!this.dark());
    this.apply();
  }

  private apply() {
    const on = this.dark();
    document.documentElement.classList.toggle('dark', on);
    try {
      localStorage.setItem(KEY, on ? 'dark' : 'light');
    } catch {}
  }
}
