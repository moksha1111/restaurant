import { useEffect, useRef, useState } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import ScrollVideo from './components/ScrollVideo';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import { extractFrames } from './lib/frameExtractor';

// Same-origin under /public so the canvas pixel read never trips CORS.
const VIDEO_URL = '/burger.mp4';

// Page order: Hero → ScrollVideo (cinematic transition) → Features →
// Testimonials → Footer. Nav fixed-top with theme toggle.
export default function App() {
  const [bundle, setBundle] = useState(null);
  const startedRef = useRef(false);

  // Background frame extraction — kicks off on mount, doesn't block render.
  // The ScrollVideo section paints a theme-aware placeholder until frames
  // arrive (~1–2 s on a typical laptop for this 5-second clip).
  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    extractFrames(VIDEO_URL, {
      // Source is 1298×708; cap at 1300 to skip any downscaling.
      maxWidth: 1300,
    })
      .then((result) => {
        console.log(
          '[tavolo] frames=',
          result.frames.length,
          result.width + 'x' + result.height
        );
        setBundle(result);
      })
      .catch((err) => {
        console.error('[tavolo] frame extraction failed:', err);
        // Page still works without scroll-tied playback — section just keeps
        // its placeholder bg.
      });
  }, []);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ScrollVideo frames={bundle?.frames || []} />
        <Features />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
