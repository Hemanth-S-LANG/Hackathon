import { useEffect, useState } from 'react';
import { BOTTOM_IMAGES, TIMING } from '../config/media';

/**
 * Image showcase with a smooth blur-and-scale cross-dissolve transition.
 */
export default function ImageShowcase({
  images = BOTTOM_IMAGES,
  activeIndex: controlledIndex,
  onSelect,
  showDots = true,
}) {
  const [internalIndex, setInternalIndex] = useState(0);
  const isControlled = typeof controlledIndex === 'number';
  const activeIndex = isControlled ? controlledIndex : internalIndex;

  useEffect(() => {
    if (isControlled || images.length <= 1) return undefined;

    const interval = setInterval(() => {
      setInternalIndex((prev) => (prev + 1) % images.length);
    }, TIMING.slideIntervalMs);

    return () => clearInterval(interval);
  }, [isControlled, images.length]);

  if (!images.length) return null;

  const handleSelect = (index) => {
    if (onSelect) {
      onSelect(index);
    } else {
      setInternalIndex(index);
    }
  };

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="relative w-64 sm:w-80 md:w-[23rem] lg:w-[25rem] aspect-[16/10] overflow-hidden rounded-xl bg-[#071126] shadow-[0_24px_60px_rgba(0,0,0,0.45)] ring-1 ring-white/20">
        {images.map((image, index) => {
          const isActive = index === activeIndex;
          return (
            <img
              key={image.src}
              src={image.src}
              alt={image.alt}
              style={{ objectPosition: image.objectPosition || '50% 50%' }}
              className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform,filter] duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive
                  ? 'opacity-100 scale-100 blur-0'
                  : 'opacity-0 scale-110 blur-[6px] pointer-events-none'
              }`}
            />
          );
        })}

        {/* Subtle top & bottom edge vignette so overlapping text blends smoothly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B1836]/40 via-transparent to-[#0B1836]/45"
        />
      </div>

      {showDots && images.length > 1 && (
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
                onClick={() => handleSelect(index)}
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
