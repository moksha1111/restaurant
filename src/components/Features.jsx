import { useState } from 'react';
import { Utensils, Wine, Sofa } from 'lucide-react';
import { Button, Badge } from './ui/primitives';

// Adapted from the Feature108 prompt.
//
//  - @radix-ui/react-tabs replaced with a custom state-driven tabs primitive
//    (saves the dependency, identical behaviour)
//  - Placeholder SVG images replaced with real Unsplash food photography
//  - Three restaurant-specific tabs: The Menu, The Cellar, The Room
//  - All copy themed for a tasting-menu restaurant; CTAs route through shared
//    Button primitive
const TABS = [
  {
    value: 'menu',
    icon: <Utensils className="h-auto w-4 shrink-0" />,
    label: 'The Menu',
    content: {
      badge: 'Eight courses',
      title: 'A new menu each month, written the morning of service.',
      description:
        'Our chef walks the local market every morning. What ends up on your plate that evening depends on what was best at the stalls — heritage tomatoes from Volyn, butter from a single dairy in Sumy, fish landed off Odesa that afternoon. No printed menu, no choices. Just trust.',
      buttonText: 'View this month',
      imageSrc:
        'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80',
      imageAlt: 'A composed plate of food in a fine-dining setting',
    },
  },
  {
    value: 'cellar',
    icon: <Wine className="h-auto w-4 shrink-0" />,
    label: 'The Cellar',
    content: {
      badge: 'Wine pairings',
      title: 'A cellar of small growers, paired course by course.',
      description:
        'Our sommelier favours low-intervention winemakers from Georgia, the Loire, and the Carpathian foothills. Every pour is matched to the course in front of you — a glass of skin-contact riesling beside the smoked beetroot, a dry méthode traditionelle with the last cheese.',
      buttonText: 'See the cellar',
      imageSrc:
        'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=1600&q=80',
      imageAlt: 'A glass of red wine on a candle-lit table',
    },
  },
  {
    value: 'room',
    icon: <Sofa className="h-auto w-4 shrink-0" />,
    label: 'The Room',
    content: {
      badge: '28 seats',
      title: 'A converted 19th-century bakery, restored room by room.',
      description:
        'We seat twenty-eight people across a single bar and four communal tables. Open kitchen. Original brick vault. One menu, one seating, two and a half hours from amuse to mignardise — long enough to feel like an evening, short enough to feel deliberate.',
      buttonText: 'See the space',
      imageSrc:
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80',
      imageAlt: 'An intimate restaurant interior with warm lighting',
    },
  },
];

export default function Features() {
  const [active, setActive] = useState(TABS[0].value);
  const current = TABS.find((t) => t.value === active);

  return (
    <section
      id="features"
      className="relative py-24 md:py-32 overflow-hidden bg-cream dark:bg-ink"
    >
      <div className="relative container mx-auto px-6 md:px-8 max-w-6xl">
        <div className="flex flex-col items-center gap-5 text-center mb-12 md:mb-16">
          <Badge>What we do</Badge>
          <h2 className="font-display font-normal tracking-tightest text-balance text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.05] max-w-3xl text-ink dark:text-cream">
            Three rooms. <span className="italic text-terracotta">One evening.</span>
          </h2>
          <p className="text-smoke dark:text-cream/70 text-base md:text-lg leading-relaxed max-w-xl text-balance">
            What you eat, what you drink, where you sit — each chosen the same
            morning your reservation begins.
          </p>
        </div>

        {/* Custom tabs primitive — replaces @radix-ui/react-tabs with a small
            state-driven set of buttons + a single panel. */}
        <div
          role="tablist"
          aria-label="Restaurant highlights"
          className="flex flex-col items-center justify-center gap-2 sm:flex-row md:gap-3 mb-10"
        >
          {TABS.map((tab) => {
            const isActive = active === tab.value;
            return (
              <button
                key={tab.value}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(tab.value)}
                className={
                  'flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-medium tracking-tight transition-colors duration-200 ' +
                  (isActive
                    ? 'bg-bone text-ink border border-warmline ' +
                      'dark:bg-char dark:text-cream dark:border-char'
                    : 'text-smoke border border-transparent hover:text-ink hover:bg-bone ' +
                      'dark:text-cream/70 dark:hover:text-cream dark:hover:bg-white/[0.04]')
                }
              >
                {tab.icon}
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mx-auto rounded-2xl bg-bone dark:bg-char/60 border border-warmline dark:border-char shadow-card dark:shadow-none p-6 md:p-10 lg:p-12">
          <div className="grid place-items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="flex flex-col gap-5 order-2 lg:order-1">
              <Badge variant="outline" className="w-fit">
                {current.content.badge}
              </Badge>
              <h3 className="font-display font-normal tracking-tightest text-2xl md:text-3xl lg:text-[2.4rem] leading-[1.1] text-ink dark:text-cream text-balance">
                {current.content.title}
              </h3>
              <p className="text-smoke dark:text-cream/70 text-base md:text-lg leading-relaxed text-balance">
                {current.content.description}
              </p>
              <Button className="mt-2 w-fit" size="default">
                {current.content.buttonText}
              </Button>
            </div>
            <img
              src={current.content.imageSrc}
              alt={current.content.imageAlt}
              loading="lazy"
              className="rounded-xl w-full aspect-[4/3] object-cover order-1 lg:order-2"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
