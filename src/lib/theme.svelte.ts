import { browser } from '$app/env';

export const THEME_STORAGE_KEY = 'unstable-smp-theme';

class ThemeStore {
  theme = $state<'dark' | 'light'>('dark');
  #started = false;

  start() {
    if (!browser || this.#started) return;
    this.#started = true;

    let saved: string | null = null;
    try {
      saved = localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
      /* Private mode or blocked storage: keep the dark default. */
    }
    this.theme = saved === 'light' ? 'light' : 'dark';
    this.#apply();
  }

  toggle() {
    this.set(this.theme === 'dark' ? 'light' : 'dark');
  }

  set(theme: 'dark' | 'light') {
    this.theme = theme;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      /* Preference simply won't survive a reload. */
    }
    this.#apply();
  }

  #apply() {
    if (!browser) return;
    document.documentElement.classList.toggle('dark', this.theme === 'dark');
    document.documentElement.style.colorScheme = this.theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', this.theme === 'dark' ? '#080e0b' : '#f3f5ef');
  }
}

export const themeStore = new ThemeStore();
