import { FaInstagram, FaFacebook, FaTwitter } from 'react-icons/fa';
import { Button } from './ui/primitives';
import brand from '../config/brand';

// Footer adapted from the Footer7 prompt.
//
//  - All text + link data driven by src/config/brand.js
//  - Social URLs come from brand.footer.social; if a URL is "#" (the default
//    placeholder) the icon still renders so the layout doesn't shift — set
//    real URLs in the config when known.

const SOCIAL_ICONS = [
  { key: 'instagram', Icon: FaInstagram, label: 'Instagram' },
  { key: 'facebook', Icon: FaFacebook, label: 'Facebook' },
  { key: 'twitter', Icon: FaTwitter, label: 'Twitter' },
];

export default function Footer() {
  const { footer } = brand;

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
                  {brand.monogram}
                </span>
              </span>
              <span className="font-display text-2xl font-semibold tracking-tight text-ink dark:text-cream">
                {brand.name}
              </span>
            </a>

            <p className="text-sm leading-relaxed text-smoke dark:text-cream/65 max-w-sm">
              {footer.description}
            </p>

            <ul className="flex items-center gap-3 text-smoke dark:text-cream/65">
              {SOCIAL_ICONS.map(({ key, Icon, label }) => (
                <li key={key}>
                  <a
                    href={footer.social[key] || '#'}
                    aria-label={label}
                    className="
                      inline-flex h-9 w-9 items-center justify-center rounded-full
                      border border-warmline dark:border-char
                      hover:text-ink dark:hover:text-cream hover:border-ink dark:hover:border-cream
                      transition-colors
                    "
                  >
                    <Icon className="size-[18px]" />
                  </a>
                </li>
              ))}
            </ul>

            <form
              id="reserve"
              className="mt-3 flex max-w-sm gap-2 scroll-mt-24"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder={footer.waitlistPlaceholder}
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
                {footer.waitlistCta}
              </Button>
            </form>
          </div>

          <div className="grid w-full max-w-2xl grid-cols-2 gap-8 md:grid-cols-3 lg:gap-16">
            {footer.sections.map((section) => (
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

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-warmline dark:border-char pt-8 text-[12px] text-smoke dark:text-cream/55 md:flex-row md:items-center">
          <p>{footer.copyright}</p>
          <ul className="flex flex-wrap gap-6">
            {footer.legalLinks.map((l) => (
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
