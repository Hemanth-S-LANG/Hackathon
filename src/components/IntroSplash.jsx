import { useEffect, useState } from 'react';
import { INTRO_IMAGE, TIMING } from '../config/media';

/**
 * Displays a centered, non-fullscreen opening image when the site loads,
 * then smoothly fades it away to reveal the main page.
 */
export default function IntroSplash({ onRevealStart, onComplete }) {
  const [phase, setPhase] = useState('visible'); // 'visible' | 'fading' | 'done'

  useEffect(() => {
    const holdTimer = setTimeout(() => {
      setPhase('fading');
      onRevealStart?.();
    }, TIMING.introHoldMs);

    const doneTimer = setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, TIMING.introHoldMs + TIMING.introFadeMs);

    return () => {
      clearTimeout(holdTimer);
      clearTimeout(doneTimer);
    };
  }, [onRevealStart, onComplete]);

  if (phase === 'done') {
    return null;
  }

  const isFading = phase === 'fading';

  return (
    <div
      aria-hidden={isFading}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#0B1836] transition-opacity duration-700 ease-out ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div
        className={`relative w-72 sm:w-96 md:w-[28rem] aspect-[16/10] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/15 transition-all duration-700 ease-out ${
          isFading ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
        }`}
      >
        <img
          src={INTRO_IMAGE.src}
          alt={INTRO_IMAGE.alt}
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}
