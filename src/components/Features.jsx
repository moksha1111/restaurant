import { useState } from 'react';
import { Utensils, Wine, Sofa, ChefHat, Coffee, Salad } from 'lucide-react';
import { Button, Badge } from './ui/primitives';
import brand from '../config/brand';

// Icons stay in code (they're a design choice, not content). The config
// references them by string id from this map — if a new restaurant needs a
// different icon, add it here and reference it by name in brand.js.
const ICONS = {
  utensils: Utensils,
  wine: Wine,
  sofa: Sofa,
  chef: ChefHat,
  coffee: Coffee,
  salad: Salad,
};

export default function Features() {
  const tabs = brand.features.tabs;
  const [active, setActive] = useState(tabs[0].id);
  const current = tabs.find((t) => t.id === active);

  return (
    <section
      id="features"
      className="relative py-24 md:py-32 overflow-hidden bg-cream dark:bg-ink"
    >
      <div className="relative container mx-auto px-6 md:px-8 max-w-6xl">
        <div className="flex flex-col items-center gap-5 text-center mb-12 md:mb-16">
          <Badge>{brand.features.eyebrow}</Badge>
          <h2 className="font-display font-normal tracking-tightest text-balance text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.05] max-w-3xl text-ink dark:text-cream">
            {brand.features.heading}{' '}
            <span className="italic text-terracotta">
              {brand.features.italicHeading}
            </span>
          </h2>
          <p className="text-smoke dark:text-cream/70 text-base md:text-lg leading-relaxed max-w-xl text-balance">
            {brand.features.subtitle}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Restaurant highlights"
          className="flex flex-col items-center justify-center gap-2 sm:flex-row md:gap-3 mb-10"
        >
          {tabs.map((tab) => {
            const Icon = ICONS[tab.iconName] || Utensils;
            const isActive = active === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(tab.id)}
                className={
                  'flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-medium tracking-tight transition-colors duration-200 ' +
                  (isActive
                    ? 'bg-bone text-ink border border-warmline ' +
                      'dark:bg-char dark:text-cream dark:border-char'
                    : 'text-smoke border border-transparent hover:text-ink hover:bg-bone ' +
                      'dark:text-cream/70 dark:hover:text-cream dark:hover:bg-white/[0.04]')
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mx-auto rounded-2xl bg-bone dark:bg-char/60 border border-warmline dark:border-char shadow-card dark:shadow-none p-6 md:p-10 lg:p-12">
          <div className="grid place-items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="flex flex-col gap-5 order-2 lg:order-1">
              <Badge variant="outline" className="w-fit">
                {current.badge}
              </Badge>
              <h3 className="font-display font-normal tracking-tightest text-2xl md:text-3xl lg:text-[2.4rem] leading-[1.1] text-ink dark:text-cream text-balance">
                {current.title}
              </h3>
              <p className="text-smoke dark:text-cream/70 text-base md:text-lg leading-relaxed text-balance">
                {current.description}
              </p>
              <Button className="mt-2 w-fit" size="default">
                {current.buttonText}
              </Button>
            </div>
            <img
              src={current.imageSrc}
              alt={current.imageAlt}
              loading="lazy"
              className="rounded-xl w-full aspect-[4/3] object-cover order-1 lg:order-2"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
