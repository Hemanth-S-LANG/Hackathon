import { BOTTOM_IMAGES } from '../config/media';

/**
 * Center image showcase with a right-to-left slide transition and a subtle
 * enlarge-and-settle pulse during each transition.
 */
export default function ImageShowcase({
  images = BOTTOM_IMAGES,
  activeIndex = 0,
  prevIndex = null,
  isTransitioning = false,
  transitionKey = 0,
}) {
  if (!images.length) return null;

  const activeImage = images[activeIndex];
  const prevImage = prevIndex !== null ? images[prevIndex] : null;

  return (
    <div className="flex flex-col items-center">
      <div
        key={`frame-${transitionKey}`}
        className={`relative w-64 sm:w-80 md:w-[23rem] lg:w-[25rem] aspect-[16/10] overflow-hidden rounded-xl bg-[#071126] shadow-[0_24px_60px_rgba(0,0,0,0.45)] ring-1 ring-white/20 ${
          isTransitioning ? 'animate-image-enlarge' : ''
        }`}
      >
        {/* Outgoing image sliding out to the left */}
        {isTransitioning && prevImage && (
          <img
            key={`out-${transitionKey}-${prevImage.src}`}
            src={prevImage.src}
            alt={prevImage.alt}
            style={{ objectPosition: prevImage.objectPosition || '50% 50%' }}
            className="animate-slide-out-rtl pointer-events-none absolute inset-0 h-full w-full object-cover"
          />
        )}

        {/* Incoming / active image sliding in from right to left */}
        {activeImage && (
          <img
            key={
              isTransitioning
                ? `in-${transitionKey}-${activeImage.src}`
                : `idle-${activeImage.src}`
            }
            src={activeImage.src}
            alt={activeImage.alt}
            style={{ objectPosition: activeImage.objectPosition || '50% 50%' }}
            className={`absolute inset-0 h-full w-full object-cover ${
              isTransitioning ? 'animate-slide-in-rtl' : ''
            }`}
          />
        )}

        {/* Subtle top & bottom edge feather where titles overlap */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B1836]/30 via-transparent to-[#0B1836]/35"
        />
      </div>
    </div>
  );
}
