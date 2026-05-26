import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { MoveRight, PhoneCall } from 'lucide-react';
import { Button } from './ui/primitives';
import brand from '../config/brand';

// Adapted from the animated-hero prompt. Every copy + contact value comes
// from src/config/brand.js so a rebrand only edits that file.
export default function Hero() {
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(() => brand.hero.rotatingWords, []);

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
          <div>
            <Button variant="subtle" size="sm" className="gap-3 font-normal">
              {brand.hero.notice}
              <MoveRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="flex gap-5 flex-col">
            <h1 className="font-display text-balance text-center max-w-3xl mx-auto tracking-tightest font-normal text-ink dark:text-cream text-[clamp(2.75rem,8vw,5.75rem)] leading-[1.02]">
              {brand.hero.preWord}&nbsp;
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
              {brand.hero.subtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button asChild size="lg" variant="ghost">
              <a href={`tel:${brand.contact.phone}`} className="gap-3">
                {brand.hero.secondaryCta}
                <PhoneCall className="w-4 h-4" />
              </a>
            </Button>
            <Button asChild size="lg">
              <a href="#reserve" className="gap-3">
                {brand.hero.primaryCta}
                <MoveRight className="w-4 h-4" />
              </a>
            </Button>
          </div>

          <p className="mt-4 text-[13px] text-smoke/80 dark:text-cream/50 text-center">
            {brand.contact.hours}
          </p>
        </div>
      </div>
    </section>
  );
}
