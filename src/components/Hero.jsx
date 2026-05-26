import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { MoveRight, PhoneCall } from 'lucide-react';
import { Button } from './ui/primitives';

// Adapted from the animated-hero prompt.
//
//  - TS → JSX, shadcn Button → shared Button primitive
//  - Rotating-word effect preserved (it's the centerpiece) but words swapped
//    for restaurant-appropriate vocabulary
//  - Two CTAs preserved but relabeled to "Reserve a table" + "Call us"
//  - Theme-aware text colours throughout
export default function Hero() {
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(
    () => ['story', 'craft', 'memory', 'journey', 'ritual'],
    []
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setTitleNumber((n) => (n === titles.length - 1 ? 0 : n + 1));
    }, 2200);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden paper-grain bg-cream text-ink dark:bg-ink dark:text-cream"
    >
      {/* Faint warm radial behind the title — subtle "candlelight" feel */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 20%, rgba(194,94,58,0.08), transparent 60%)',
        }}
      />

      <div className="container mx-auto max-w-6xl px-6 md:px-8">
        <div className="flex gap-8 pt-40 pb-24 md:pt-44 md:pb-32 items-center justify-center flex-col">
          {/* Top notice pill */}
          <div>
            <Button variant="subtle" size="sm" className="gap-3 font-normal">
              Now taking autumn reservations
              <MoveRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="flex gap-5 flex-col">
            <h1 className="font-display text-balance text-center max-w-3xl mx-auto tracking-tightest font-normal text-ink dark:text-cream text-[clamp(2.75rem,8vw,5.75rem)] leading-[1.02]">
              Where every dish tells a&nbsp;
              <span className="relative inline-flex w-[6.5ch] sm:w-[8ch] md:w-[9ch] justify-center overflow-hidden align-baseline text-terracotta italic">
                &nbsp;
                {titles.map((title, index) => (
                  <motion.span
                    key={index}
                    className="absolute left-0 right-0 font-semibold"
                    initial={{ opacity: 0, y: '-100%' }}
                    transition={{ type: 'spring', stiffness: 50 }}
                    animate={
                      titleNumber === index
                        ? { y: 0, opacity: 1 }
                        : { y: titleNumber > index ? '-150%' : '150%', opacity: 0 }
                    }
                  >
                    {title}
                  </motion.span>
                ))}
              </span>
            </h1>

            <p className="text-base md:text-lg leading-relaxed text-smoke dark:text-cream/70 max-w-xl text-center mx-auto text-balance">
              An eight-course seasonal tasting menu in the old town. Local farms,
              low-intervention wines, no fixed menu — just trust the kitchen.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button asChild size="lg" variant="ghost">
              <a href="tel:+380000000000" className="gap-3">
                Call us
                <PhoneCall className="w-4 h-4" />
              </a>
            </Button>
            <Button asChild size="lg">
              <a href="#reserve" className="gap-3">
                Reserve a table
                <MoveRight className="w-4 h-4" />
              </a>
            </Button>
          </div>

          {/* Operating-hours line — small detail that makes a restaurant page
              feel real, not a template. */}
          <p className="mt-4 text-[13px] text-smoke/80 dark:text-cream/50 text-center">
            Open Wed–Sun · One seating at 19:00 · Reservations only
          </p>
        </div>
      </div>
    </section>
  );
}
