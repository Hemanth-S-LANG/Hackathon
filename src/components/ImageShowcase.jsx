import { useEffect, useState } from 'react';
import { BOTTOM_IMAGES, TIMING } from '../config/media';

/**
 * Bottom-middle image showcase that continuously crossfades through images.
 */
export default function ImageShowcase({ images = BOTTOM_IMAGES }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return undefined;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, TIMING.slideIntervalMs);

    return () => clearInterval(interval);
  }, [images.length]);

  if (!images.length) return null;

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="relative w-60 sm:w-72 md:w-80 lg:w-[22rem] aspect-[16/10] overflow-hidden rounded-xl bg-[#071126] shadow-[0_24px_60px_rgba(0,0,0,0.45)] ring-1 ring-white/20">
        {images.map((image, index) => {
          const isActive = index === activeIndex;
          return (
            <img
              key={image.src}
              src={image.src}
              alt={image.alt}
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-in-out ${
                isActive
                  ? 'opacity-100 scale-100'
                  : 'opacity-0 scale-[1.03] pointer-events-none'
              }`}
            />
          );
        })}
      </div>

      {images.length > 1 && (
        <div
          className="flex items-center gap-1.5"
          role="tablist"
          aria-label="Image showcase slides"
        >
          {images.map((image, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={image.src}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show image ${index + 1}`}
                onClick={() => setActiveIndex(index)}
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
    </div>
  );
}
