import { useEffect, useRef } from 'react';
import { drawFrameCover } from '../lib/frameExtractor';

// Sticky scroll-canvas section — same engine as aero/vex/vr. Parent App
// pre-bakes every frame into an ImageBitmap cache, then this component
// paints the cached bitmap that matches the scroll position. No
// `<video>.currentTime` scrubbing ever.
//
// Restaurant-themed: the canvas placeholder uses the warm cream/ink palette
// instead of the VR site's neutral. Zero React re-renders during scroll
// (paint mutates refs, no setState).
export default function ScrollVideo({ frames }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const framesRef = useRef(frames);
  const lastDrawnRef = useRef(-1);
  const rafRef = useRef(0);
  framesRef.current = frames;

  const sizeCanvas = () => {
    const c = canvasRef.current;
    if (!c) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = c.getBoundingClientRect();
    const w = Math.max(1, Math.round(r.width * dpr));
    const h = Math.max(1, Math.round(r.height * dpr));
    if (c.width !== w) c.width = w;
    if (c.height !== h) c.height = h;
    const ctx = c.getContext('2d', { alpha: false });
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    lastDrawnRef.current = -1;
  };

  const schedule = () => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(paint);
  };

  const paint = () => {
    rafRef.current = 0;
    const c = canvasRef.current;
    const s = sectionRef.current;
    if (!c || !s) return;
    const r = s.getBoundingClientRect();
    const vh = window.innerHeight;
    const scrollable = r.height - vh;
    const scrolled = Math.max(0, Math.min(scrollable, -r.top));
    const p = scrollable > 0 ? scrolled / scrollable : 0;

    const fs = framesRef.current;
    const ctx = c.getContext('2d', { alpha: false });
    const W = c.clientWidth;
    const H = c.clientHeight;

    // Theme-aware placeholder fill — reads .dark on each paint so toggling
    // the theme mid-scroll cleanly updates the canvas background.
    const isDark = document.documentElement.classList.contains('dark');
    const bg = isDark ? '#1c1814' : '#faf8f3';

    // No frames yet → just paint the placeholder.
    if (!fs || !fs.length) {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);
      lastDrawnRef.current = -1;
      return;
    }
    const idx = Math.min(fs.length - 1, Math.floor(p * fs.length));
    if (idx === lastDrawnRef.current) return;
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    drawFrameCover(ctx, fs[idx], W, H);
    lastDrawnRef.current = idx;
  };

  useEffect(() => {
    sizeCanvas();
    const ro = new ResizeObserver(() => {
      sizeCanvas();
      schedule();
    });
    if (canvasRef.current) ro.observe(canvasRef.current);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const on = () => schedule();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    schedule();
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    lastDrawnRef.current = -1;
    schedule();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frames]);

  return (
    <section
      ref={sectionRef}
      id="reveal"
      className="relative w-full"
      // 420vh ≈ four viewports of scroll, gives the 5-second clip enough
      // room to feel deliberate without dragging.
      style={{ height: '420vh' }}
      aria-label="Tavolo product reveal"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-cream dark:bg-ink">
        {/* Canvas fills the full sticky inner — edge-to-edge playback. */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

        {/* Soft warm vignette so the edges fade into the page borders. */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_85%_70%_at_50%_50%,transparent_55%,rgba(250,248,243,0.6)_100%)] dark:bg-[radial-gradient(ellipse_85%_70%_at_50%_50%,transparent_55%,rgba(28,24,20,0.55)_100%)]"
        />
      </div>
    </section>
  );
}
