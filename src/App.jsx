import { useCallback, useEffect, useRef, useState } from 'react';
import BlendDisplayTitle from './components/BlendDisplayTitle';
import ImageShowcase from './components/ImageShowcase';
import { BOTTOM_IMAGES, TIMING } from './config/media';

const NAV_ITEMS = [
  { label: 'Work', href: '#work' },
  { label: 'Approach', href: '#approach' },
  { label: 'About', href: '#about' },
  { label: 'Contact Us', href: '#contact' },
];

export default function App() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionKey, setTransitionKey] = useState(0);

  const activeSlideRef = useRef(0);
  const transitionTimerRef = useRef(null);

  const transitionToSlide = useCallback((nextOrUpdater) => {
    if (BOTTOM_IMAGES.length <= 1) return;

    const prev = activeSlideRef.current;
    const next =
      typeof nextOrUpdater === 'function' ? nextOrUpdater(prev) : nextOrUpdater;

    if (next === prev) return;

    if (transitionTimerRef.current) {
      clearTimeout(transitionTimerRef.current);
    }

    activeSlideRef.current = next;
    setPrevSlide(prev);
    setActiveSlide(next);
    setTransitionKey((k) => k + 1);
    setIsTransitioning(true);

    transitionTimerRef.current = setTimeout(() => {
      setIsTransitioning(false);
      setPrevSlide(null);
    }, TIMING.transitionMs);
  }, []);

  useEffect(() => {
    if (BOTTOM_IMAGES.length <= 1) return undefined;

    const interval = setInterval(() => {
      transitionToSlide((prev) => (prev + 1) % BOTTOM_IMAGES.length);
    }, TIMING.slideIntervalMs);

    return () => {
      clearInterval(interval);
      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current);
      }
    };
  }, [transitionToSlide]);

  const currentImage = BOTTOM_IMAGES[activeSlide];

  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden bg-[#0B1836] text-white">
      <div className="mx-auto flex min-h-dvh w-full max-w-7xl flex-col justify-between px-6 py-5 sm:px-10 sm:py-7">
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
            className="grid w-full grid-cols-1 items-center gap-6 md:grid-cols-[1fr_auto_1fr] md:gap-10 lg:gap-16 xl:gap-24"
          >
            <p className="order-2 md:order-1 whitespace-nowrap text-center md:text-right font-sans text-base sm:text-lg font-bold tracking-wide text-white">
              Design at the finest
            </p>

            {/* Center Photo + Overwriting Titles */}
            <div className="order-1 md:order-2 flex flex-col items-center justify-self-center">
              {/* Distinct aligned to the start (left) of the photo, bottom 40% overlaps */}
              <BlendDisplayTitle
                as="h1"
                image={currentImage}
                overlapZone="bottom"
                isTransitioning={isTransitioning}
                transitionKey={transitionKey}
                className="self-start -mb-5 sm:-mb-7 md:-mb-8 lg:-mb-9"
              >
                Distinct
              </BlendDisplayTitle>

              <div className="relative z-10">
                <ImageShowcase
                  images={BOTTOM_IMAGES}
                  activeIndex={activeSlide}
                  prevIndex={prevSlide}
                  isTransitioning={isTransitioning}
                  transitionKey={transitionKey}
                />
              </div>

              {/* Starts Deep shifted further right, top 40% overlaps */}
              <BlendDisplayTitle
                as="p"
                image={currentImage}
                overlapZone="top"
                isTransitioning={isTransitioning}
                transitionKey={transitionKey}
                className="self-end translate-x-8 sm:translate-x-14 md:translate-x-20 lg:translate-x-24 -mt-5 sm:-mt-7 md:-mt-8 lg:-mt-9"
              >
                Starts Deep
              </BlendDisplayTitle>
            </div>

            <p className="order-3 whitespace-nowrap text-center md:text-left font-sans text-base sm:text-lg font-bold tracking-wide text-white">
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
                    onClick={() => transitionToSlide(index)}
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
