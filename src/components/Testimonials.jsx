import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { Badge } from './ui/primitives';

// Adapted from the circular-testimonials prompt.
//
//  - TS interfaces dropped (JSX)
//  - `<style jsx>` Next.js block moved to plain CSS in index.css (same class
//    names so the layout matches)
//  - framer-motion + react-icons kept (the 3D arc + word-blur quote
//    animation is the centerpiece of this component)
//  - Restaurant-themed testimonials (critic / regular / first-time guest)
//  - Wrapped in a themed section with eyebrow Badge + section heading so it
//    matches the rest of the page's vocabulary

const TESTIMONIALS = [
  {
    quote:
      'I was floored. The mushroom-and-bone-marrow tartlet alone is worth the drive. They source like a Michelin star and serve like a neighbour.',
    name: 'Tamar Mendelson',
    designation: 'Restaurant critic, Salt Magazine',
    src: 'https://images.unsplash.com/photo-1512316609839-ce289d3eba0a?q=80&w=1200&auto=format&fit=crop',
  },
  {
    quote:
      'This is the kind of room you take your parents to and watch them remember they used to enjoy long dinners. The space and the service do a quiet kind of work.',
    name: 'Joe Charlescraft',
    designation: 'Frequent diner',
    src: 'https://images.unsplash.com/photo-1628749528992-f5702133b686?q=80&w=1200&auto=format&fit=crop',
  },
  {
    quote:
      'Tavolo treats wine the way a good bookshop treats books — with personality. The pét-nat alongside the smoked beetroot is a pairing I will think about for years.',
    name: 'Martina Edelweist',
    designation: 'Sommelier, Vinea Bar',
    src: 'https://images.unsplash.com/photo-1524267213992-b76e8577d046?q=80&w=1200&auto=format&fit=crop',
  },
  {
    quote:
      'I came in expecting fine dining theatre. I left with the recipe for the bread course on the back of my receipt. Everyone working here clearly loves it.',
    name: 'Omar Reza',
    designation: 'First-time guest',
    src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop',
  },
];

function calculateGap(width) {
  const minWidth = 1024;
  const maxWidth = 1456;
  const minGap = 60;
  const maxGap = 86;
  if (width <= minWidth) return minGap;
  if (width >= maxWidth)
    return Math.max(minGap, maxGap + 0.06018 * (width - maxWidth));
  return minGap + (maxGap - minGap) * ((width - minWidth) / (maxWidth - minWidth));
}

export default function Testimonials({ autoplay = true }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [containerWidth, setContainerWidth] = useState(1200);

  const imageContainerRef = useRef(null);
  const autoplayIntervalRef = useRef(null);

  const length = useMemo(() => TESTIMONIALS.length, []);
  const active = TESTIMONIALS[activeIndex];

  // Responsive gap re-measure on resize.
  useEffect(() => {
    function handleResize() {
      if (imageContainerRef.current) {
        setContainerWidth(imageContainerRef.current.offsetWidth);
      }
    }
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Autoplay every 5s. Cancel on manual nav.
  useEffect(() => {
    if (autoplay) {
      autoplayIntervalRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % length);
      }, 5000);
    }
    return () => {
      if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
    };
  }, [autoplay, length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % length);
    if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
  }, [length]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + length) % length);
    if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
  }, [length]);

  // Arrow-key navigation while the section is on-screen.
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [handleNext, handlePrev]);

  // 3D-arc transform per image: center is straight, left/right are scaled
  // down and rotated for a subtle perspective. Anything else hidden.
  function getImageStyle(index) {
    const gap = calculateGap(containerWidth);
    const maxStickUp = gap * 0.8;
    const isActive = index === activeIndex;
    const isLeft = (activeIndex - 1 + length) % length === index;
    const isRight = (activeIndex + 1) % length === index;
    if (isActive) {
      return {
        zIndex: 3,
        opacity: 1,
        pointerEvents: 'auto',
        transform: `translateX(0px) translateY(0px) scale(1) rotateY(0deg)`,
        transition: 'all 0.8s cubic-bezier(.4,2,.3,1)',
      };
    }
    if (isLeft) {
      return {
        zIndex: 2,
        opacity: 1,
        pointerEvents: 'auto',
        transform: `translateX(-${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(15deg)`,
        transition: 'all 0.8s cubic-bezier(.4,2,.3,1)',
      };
    }
    if (isRight) {
      return {
        zIndex: 2,
        opacity: 1,
        pointerEvents: 'auto',
        transform: `translateX(${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(-15deg)`,
        transition: 'all 0.8s cubic-bezier(.4,2,.3,1)',
      };
    }
    return {
      zIndex: 1,
      opacity: 0,
      pointerEvents: 'none',
      transition: 'all 0.8s cubic-bezier(.4,2,.3,1)',
    };
  }

  const quoteVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  return (
    <section
      id="testimonials"
      className="relative py-24 md:py-32 bg-bone dark:bg-char/30 overflow-hidden"
    >
      <div className="container mx-auto px-6 md:px-8 max-w-6xl">
        <div className="flex flex-col items-center gap-5 text-center max-w-[540px] mx-auto mb-16">
          <Badge>What they say</Badge>
          <h2 className="font-display font-normal tracking-tightest text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.05] text-balance text-ink dark:text-cream">
            Voices from the <span className="italic text-terracotta">room.</span>
          </h2>
        </div>

        <div className="testimonial-wrap">
          <div className="testimonial-grid">
            {/* 3D arc of portrait images */}
            <div className="testimonial-image-rail" ref={imageContainerRef}>
              {TESTIMONIALS.map((t, index) => (
                <img
                  key={t.src}
                  src={t.src}
                  alt={t.name}
                  data-index={index}
                  style={getImageStyle(index)}
                />
              ))}
            </div>

            {/* Quote + name + designation + arrow buttons */}
            <div className="testimonial-side">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  variants={quoteVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                  <h3
                    className="name font-display text-ink dark:text-cream"
                    style={{ fontSize: '1.65rem' }}
                  >
                    {active.name}
                  </h3>
                  <p className="designation text-smoke dark:text-cream/60 text-sm">
                    {active.designation}
                  </p>
                  <motion.p
                    className="quote text-ink dark:text-cream/90"
                    style={{ fontSize: '1.15rem' }}
                  >
                    {active.quote.split(' ').map((word, i) => (
                      <motion.span
                        key={i}
                        initial={{ filter: 'blur(10px)', opacity: 0, y: 5 }}
                        animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.22,
                          ease: 'easeInOut',
                          delay: 0.025 * i,
                        }}
                        style={{ display: 'inline-block' }}
                      >
                        {word}&nbsp;
                      </motion.span>
                    ))}
                  </motion.p>
                </motion.div>
              </AnimatePresence>

              <div className="testimonial-arrows">
                <button
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="bg-ink hover:bg-terracotta dark:bg-cream dark:hover:bg-terracotta text-cream dark:text-ink"
                >
                  <FaArrowLeft size={18} />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="bg-ink hover:bg-terracotta dark:bg-cream dark:hover:bg-terracotta text-cream dark:text-ink"
                >
                  <FaArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
