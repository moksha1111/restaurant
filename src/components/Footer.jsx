import { FaInstagram, FaFacebook, FaTwitter } from 'react-icons/fa';
import { Button } from './ui/primitives';

// Adapted from the Footer7 prompt.
//
//  - Placeholder logo replaced with inline monogram + "Tavolo" wordmark
//  - Three menu sections re-themed: Visit / Menus / Stories
//  - Social: Instagram, Facebook, Twitter (no LinkedIn — restaurants don't
//    typically maintain one)
//  - Newsletter inline (was missing in original) — routes through shared
//    Button so it matches the rest of the page

const SECTIONS = [
  {
    title: 'Visit',
    links: [
      { name: 'Reservations', href: '#reserve' },
      { name: 'Find us', href: '#' },
      { name: 'Private events', href: '#' },
      { name: 'Gift dining', href: '#' },
    ],
  },
  {
    title: 'Menus',
    links: [
      { name: 'This month', href: '#features' },
      { name: 'Wine list', href: '#features' },
      { name: 'Dietary notes', href: '#' },
      { name: 'Cooking classes', href: '#' },
    ],
  },
  {
    title: 'Stories',
    links: [
      { name: 'The kitchen', href: '#' },
      { name: 'Our farmers', href: '#' },
      { name: 'Press & reviews', href: '#' },
      { name: 'Careers', href: '#' },
    ],
  },
];

const SOCIAL = [
  { icon: <FaInstagram className="size-[18px]" />, href: '#', label: 'Instagram' },
  { icon: <FaFacebook className="size-[18px]" />, href: '#', label: 'Facebook' },
  { icon: <FaTwitter className="size-[18px]" />, href: '#', label: 'Twitter' },
];

const LEGAL = [
  { name: 'Privacy', href: '#' },
  { name: 'Allergens', href: '#' },
  { name: 'House policy', href: '#' },
];

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative border-t border-warmline dark:border-char bg-cream dark:bg-ink"
    >
      <div className="container mx-auto max-w-6xl px-6 md:px-8 py-24 md:py-32">
        <div className="flex w-full flex-col justify-between gap-12 lg:flex-row lg:items-start">
          <div className="flex w-full max-w-md flex-col gap-6">
            {/* Brand block */}
            <a href="#hero" className="flex items-center gap-2.5">
              <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-cream dark:bg-cream dark:text-ink">
                <span className="font-display text-[16px] font-semibold leading-none -mt-0.5">
                  T
                </span>
              </span>
              <span className="font-display text-2xl font-semibold tracking-tight text-ink dark:text-cream">
                Tavolo
              </span>
            </a>

            <p className="text-sm leading-relaxed text-smoke dark:text-cream/65 max-w-sm">
              An eight-course seasonal tasting menu in the heart of the old town.
              Open Wednesday through Sunday. One seating, twenty-eight seats.
            </p>

            <ul className="flex items-center gap-3 text-smoke dark:text-cream/65">
              {SOCIAL.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    className="
                      inline-flex h-9 w-9 items-center justify-center rounded-full
                      border border-warmline dark:border-char
                      hover:text-ink dark:hover:text-cream hover:border-ink dark:hover:border-cream
                      transition-colors
                    "
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>

            {/* Mini reservation prompt — anchored by an id so the "Reserve"
                CTA in nav + hero land here */}
            <form
              id="reserve"
              className="mt-3 flex max-w-sm gap-2 scroll-mt-24"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Join the wait-list"
                aria-label="Email"
                className="
                  flex-1 h-11 rounded-full px-4 text-sm
                  bg-bone border border-warmline text-ink placeholder:text-smoke/70
                  focus:outline-none focus:border-ink
                  dark:bg-char dark:border-char dark:text-cream
                  dark:placeholder:text-cream/40 dark:focus:border-cream
                  transition-colors
                "
              />
              <Button type="submit" size="default" className="px-5">
                Join
              </Button>
            </form>
          </div>

          {/* 3-column link grid */}
          <div className="grid w-full max-w-2xl grid-cols-2 gap-8 md:grid-cols-3 lg:gap-16">
            {SECTIONS.map((section) => (
              <div key={section.title}>
                <h3 className="mb-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-ink dark:text-cream">
                  {section.title}
                </h3>
                <ul className="space-y-3 text-sm text-smoke dark:text-cream/65">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="hover:text-ink dark:hover:text-cream transition-colors"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom band */}
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-warmline dark:border-char pt-8 text-[12px] text-smoke dark:text-cream/55 md:flex-row md:items-center">
          <p>© 2026 Tavolo. Wood-fired since 2019.</p>
          <ul className="flex flex-wrap gap-6">
            {LEGAL.map((l) => (
              <li key={l.name}>
                <a
                  href={l.href}
                  className="hover:text-ink dark:hover:text-cream transition-colors"
                >
                  {l.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
