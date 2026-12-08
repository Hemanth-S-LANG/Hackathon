import { useCallback, useEffect, useState } from 'react';
import ImageShowcase from './components/ImageShowcase';
import IntroSplash from './components/IntroSplash';
import { BOTTOM_IMAGES, TIMING } from './config/media';

const NAV_ITEMS = [
  { label: 'Work', href: '#work' },
  { label: 'Approach', href: '#approach' },
  { label: 'About', href: '#about' },
  { label: 'Contact Us', href: '#contact' },
];

const DISPLAY_TITLE_CLASS =
  'relative z-20 font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-semibold tracking-tight leading-[0.86] text-white drop-shadow-[0_6px_26px_rgba(0,0,0,0.55)] select-none';

export default function App() {
  const [siteVisible, setSiteVisible] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  const handleRevealStart = useCallback(() => {
    setSiteVisible(true);
  }, []);

  useEffect(() => {
    if (BOTTOM_IMAGES.length <= 1) return undefined;

    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % BOTTOM_IMAGES.length);
    }, TIMING.slideIntervalMs);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden bg-[#0B1836] text-white">
      <IntroSplash onRevealStart={handleRevealStart} />

      <div
        className={`mx-auto flex min-h-dvh w-full max-w-6xl flex-col justify-between px-6 py-5 sm:px-10 sm:py-7 transition-all duration-700 ease-out ${
          siteVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
        }`}
      >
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
        <main className="my-auto flex flex-col items-center justify-center gap-4 md:gap-0 py-6">
          {/* Top Middle Title overlapping top edge of changing images */}
          <h1 className={`${DISPLAY_TITLE_CLASS} md:-mb-5 lg:-mb-6`}>
            Distinct
          </h1>

          {/* Center Row: Left Text — Changing Photos — Right Text */}
          <section
            aria-label="Featured showcase"
            className="relative z-10 grid w-full grid-cols-1 items-center gap-6 md:grid-cols-[1fr_auto_1fr] md:gap-16 lg:gap-24 xl:gap-32"
          >
            <p className="text-center md:text-right font-sans text-base sm:text-lg font-bold tracking-wide text-white">
              Design at the finest
            </p>

            <div className="flex justify-center">
              <ImageShowcase
                images={BOTTOM_IMAGES}
                activeIndex={activeSlide}
                showDots={false}
              />
            </div>

            <p className="text-center md:text-left font-sans text-base sm:text-lg font-bold tracking-wide text-white">
              In depth branding
            </p>
          </section>

          {/* Bottom Middle Title overlapping bottom edge of changing images (same font size as Distinct) */}
          <p className={`${DISPLAY_TITLE_CLASS} md:-mt-5 lg:-mt-6`}>
            Starts Deep
          </p>

          {/* Slide indicator pills cleanly below Starts Deep */}
          {BOTTOM_IMAGES.length > 1 && (
            <div
              className="mt-5 flex items-center gap-1.5"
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
                    onClick={() => setActiveSlide(index)}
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
