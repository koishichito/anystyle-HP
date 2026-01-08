import { useCallback, useEffect, useMemo, useState } from 'react';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';

const readInitialTheme = (): Theme => {
  // 1) If the document already has a class (set in index.html before paint), respect it.
  if (typeof document !== 'undefined') {
    const hasDark = document.documentElement.classList.contains('dark');
    // If the user explicitly stored a theme, prefer that.
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'light' || stored === 'dark') return stored;
    } catch {
      // ignore
    }
    return hasDark ? 'dark' : 'light';
  }
  return 'dark';
};

const applyThemeToDocument = (theme: Theme) => {
  document.documentElement.classList.toggle('dark', theme === 'dark');
  // Hint to the browser for form controls / scrollbars.
  document.documentElement.style.colorScheme = theme;
};

export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(readInitialTheme);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    applyThemeToDocument(theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  // Keep in sync if another tab changes theme.
  useEffect(() => {
    const handler = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return;
      if (e.newValue === 'light' || e.newValue === 'dark') {
        setTheme(e.newValue);
      }
    };
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const isDark = theme === 'dark';
  const label = useMemo(() => (isDark ? 'ダーク' : 'ライト'), [isDark]);

  return { theme, isDark, label, setTheme, toggleTheme };
};
