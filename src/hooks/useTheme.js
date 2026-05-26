import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'tavolo-theme';

// Reads the theme from <html>'s class on mount (the inline script in
// index.html already set it before paint), then exposes a toggle that flips
// both the DOM class and localStorage.
export default function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof document === 'undefined') return 'light';
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  });

  useEffect(() => {
    const html = document.documentElement;
    if (theme === 'dark') html.classList.add('dark');
    else html.classList.remove('dark');
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (_) { /* private mode etc. — survive without persistence */ }
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  }, []);

  return { theme, toggle, isDark: theme === 'dark' };
}
