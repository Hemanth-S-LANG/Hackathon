import { useCallback, useState } from 'react';
import ImageShowcase from './components/ImageShowcase';
import IntroSplash from './components/IntroSplash';

const NAV_ITEMS = [
  { label: 'Work', href: '#work' },
  { label: 'Approach', href: '#approach' },
  { label: 'About', href: '#about' },
  { label: 'Contact Us', href: '#contact' },
];

const DISPLAY_TITLE_CLASS =
  'font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-none text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.3)]';

export default function App() {
  const [siteVisible, setSiteVisible] = useState(false);

  const handleRevealStart = useCallback(() => {
    setSiteVisible(true);
  }, []);

  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden bg-[radial-gradient(circle_at_center,_#142957_0%,_#0B1836_55%,_#060E20_100%)] text-white">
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
                className="font-sans text-sm sm:text-[15px] font-light tracking-wide text-white transition-opacity duration-200 hover:opacity-70"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </header>

        {/* Main Editorial Composition */}
        <main className="my-auto flex flex-col items-center justify-center gap-6 sm:gap-8 py-6">
          {/* Top Middle Title */}
          <h1 className={DISPLAY_TITLE_CLASS}>Distinct</h1>

          {/* Center Row: Left Text — Changing Photos — Right Text */}
          <section
            aria-label="Featured showcase"
            className="grid w-full grid-cols-1 items-center gap-5 md:grid-cols-[1fr_auto_1fr] md:gap-8 lg:gap-12"
          >
            <p className="text-center md:text-right font-sans text-base sm:text-lg font-light tracking-wide text-white">
              Design at the finest
            </p>

            <div className="flex justify-center">
              <ImageShowcase />
            </div>

            <p className="text-center md:text-left font-sans text-base sm:text-lg font-light tracking-wide text-white">
              In depth branding
            </p>
          </section>

          {/* Bottom Middle Title (same font size as Distinct) */}
          <p className={DISPLAY_TITLE_CLASS}>Starts Deep</p>
        </main>
      </div>
    </div>
  );
}
