import { useCallback, useEffect, useRef, useState } from 'react';
import ImageShowcase from './components/ImageShowcase';
import { BOTTOM_IMAGES, TIMING } from './config/media';

const NAV_ITEMS = [
  { label: 'Work', href: '#work' },
  { label: 'Approach', href: '#approach' },
  { label: 'About', href: '#about' },
  { label: 'Contact Us', href: '#contact' },
];

const DISPLAY_TITLE_CLASS =
  'relative z-20 font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-semibold tracking-tight leading-[0.86] text-white drop-shadow-[0_6px_26px_rgba(0,0,0,0.6)] select-none whitespace-nowrap transition-[opacity,transform,filter] duration-700 ease-out';

export default function App() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const transitionTimerRef = useRef(null);

  const triggerSlideTransition = useCallback((nextOrUpdater) => {
    setActiveSlide(nextOrUpdater);
    setIsTransitioning(true);

    if (transitionTimerRef.current) {
      clearTimeout(transitionTimerRef.current);
    }
    transitionTimerRef.current = setTimeout(() => {
      setIsTransitioning(false);
    }, 450);
  }, []);

  useEffect(() => {
    if (BOTTOM_IMAGES.length <= 1) return undefined;

    const interval = setInterval(() => {
      triggerSlideTransition((prev) => (prev + 1) % BOTTOM_IMAGES.length);
    }, TIMING.slideIntervalMs);

    return () => {
      clearInterval(interval);
      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current);
      }
    };
  }, [triggerSlideTransition]);

  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden bg-[#0B1836] text-white">
      <div className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col justify-between px-6 py-5 sm:px-10 sm:py-7">
        {/* Top Header Navigation */}
        <header className="flex w-full justify-center">
          <nav
            aria-label="Primary navigation"
            className="flex flex-wrap items-center justify-center gap-6 sm:gap-9 border-b border-white/15 px-4 pb-3.5"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-sans text-sm sm:text-[15px] font-bold tracking-wide text-white transition-opacity duration-200 hover:opacity-70"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </header>

        {/* Main Editorial Composition */}
        <main className="my-auto flex flex-col items-center justify-center py-6">
          {/* 3-Column Row: Left Text — Center (Distinct + Photo + Starts Deep) — Right Text */}
          <section
            aria-label="Featured showcase"
            className="grid w-full grid-cols-1 items-center gap-6 md:grid-cols-[1fr_auto_1fr] md:gap-16 lg:gap-24 xl:gap-32"
          >
            <p
              className={`order-2 md:order-1 text-center md:text-right font-sans text-base sm:text-lg font-bold tracking-wide text-white transition-[opacity,filter,transform] duration-700 ease-out ${
                isTransitioning
                  ? 'opacity-65 blur-[0.75px] -translate-x-1'
                  : 'opacity-100 blur-0 translate-x-0'
              }`}
            >
              Design at the finest
            </p>

            {/* Center Photo + Overwriting Titles */}
            <div className="order-1 md:order-2 flex flex-col items-center justify-self-center">
              {/* Distinct aligned to the start (left) of the photo, overwriting top edge */}
              <h1
                className={`${DISPLAY_TITLE_CLASS} self-start -mb-4 sm:-mb-5 md:-mb-6 ${
                  isTransitioning
                    ? 'opacity-50 blur-[1.5px] -translate-y-1'
                    : 'opacity-100 blur-0 translate-y-0'
                }`}
              >
                Distinct
              </h1>

              <div className="relative z-10">
                <ImageShowcase
                  images={BOTTOM_IMAGES}
                  activeIndex={activeSlide}
                  showDots={false}
                />
              </div>

              {/* Starts Deep shifted slightly right, overwriting bottom edge */}
              <p
                className={`${DISPLAY_TITLE_CLASS} self-end translate-x-3 sm:translate-x-6 md:translate-x-10 -mt-4 sm:-mt-5 md:-mt-6 ${
                  isTransitioning
                    ? 'opacity-50 blur-[1.5px] translate-y-1'
                    : 'opacity-100 blur-0 translate-y-0'
                }`}
              >
                Starts Deep
              </p>
            </div>

            <p
              className={`order-3 text-center md:text-left font-sans text-base sm:text-lg font-bold tracking-wide text-white transition-[opacity,filter,transform] duration-700 ease-out ${
                isTransitioning
                  ? 'opacity-65 blur-[0.75px] translate-x-1'
                  : 'opacity-100 blur-0 translate-x-0'
              }`}
            >
              In depth branding
            </p>
          </section>

          {/* Slide indicator pills cleanly below composition */}
          {BOTTOM_IMAGES.length > 1 && (
            <div
              className="mt-7 flex items-center gap-1.5"
              role="tablist"
              aria-label="Image showcase slides"
            >
              {BOTTOM_IMAGES.map((image, index) => {
                const isActive = index === activeSlide;
                return (
                  <button
                    key={image.src}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show image ${index + 1}`}
                    onClick={() => triggerSlideTransition(index)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-5 bg-white'
                        : 'w-1.5 bg-white/35 hover:bg-white/60'
                    }`}
                  />
                );
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
