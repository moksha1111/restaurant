import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import useTheme from '../hooks/useTheme';
import { Button } from './ui/primitives';

// Same fixed-top glass-pill nav pattern used across aero/vex/vr — re-themed
// for warm restaurant palette and routed through the shared Button primitive
// for the "Reserve" CTA.
export default function Nav() {
  const { isDark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const links = [
    { label: 'Menu', href: '#features' },
    { label: 'Cellar', href: '#features' },
    { label: 'Voices', href: '#testimonials' },
    { label: 'Visit', href: '#footer' },
  ];

  const shellLight = scrolled
    ? 'bg-cream/85 border-warmline shadow-glass'
    : 'bg-cream/50 border-warmline/60';
  const shellDark = scrolled
    ? 'dark:bg-ink/70 dark:border-char'
    : 'dark:bg-char/30 dark:border-char/60';

  return (
    <nav className="fixed top-4 inset-x-4 z-50">
      <div
        className={
          'mx-auto max-w-6xl flex items-center justify-between rounded-full px-4 sm:px-5 py-2.5 backdrop-blur-md border transition-colors duration-300 ' +
          shellLight +
          ' ' +
          shellDark
        }
      >
        <a href="#hero" className="flex items-center gap-2" aria-label="Tavolo home">
          <Monogram />
          <span className="font-display text-xl font-semibold tracking-tight text-ink dark:text-cream">
            Tavolo
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-1 text-[13px]">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="px-3 py-1.5 rounded-full text-smoke dark:text-cream/70 hover:text-ink dark:hover:text-cream hover:bg-bone dark:hover:bg-white/[0.04] transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle isDark={isDark} onToggle={toggle} />
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href="#reserve">Reserve</a>
          </Button>
        </div>
      </div>
    </nav>
  );
}

function Monogram() {
  // A serif-style "T" inside a soft circle — same visual weight as the rest
  // of the marks on the page. Stays crisp at any size because it's SVG.
  return (
    <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink text-cream dark:bg-cream dark:text-ink">
      <span className="font-display text-[15px] font-semibold leading-none -mt-0.5">
        T
      </span>
    </span>
  );
}

function ThemeToggle({ isDark, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      className="
        relative inline-flex h-9 w-9 items-center justify-center rounded-full
        border border-warmline dark:border-char
        text-smoke dark:text-cream/70
        hover:text-ink dark:hover:text-cream
        hover:bg-bone dark:hover:bg-white/[0.04]
        transition-colors duration-200
      "
    >
      <Sun
        className={
          'h-[15px] w-[15px] absolute transition-all duration-300 ' +
          (isDark
            ? 'opacity-0 -rotate-90 scale-50'
            : 'opacity-100 rotate-0 scale-100')
        }
        aria-hidden
      />
      <Moon
        className={
          'h-[15px] w-[15px] absolute transition-all duration-300 ' +
          (isDark
            ? 'opacity-100 rotate-0 scale-100'
            : 'opacity-0 rotate-90 scale-50')
        }
        aria-hidden
      />
    </button>
  );
}
