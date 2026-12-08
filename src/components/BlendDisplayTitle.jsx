/**
 * Display title that stays normal solid white at rest, and during transitions
 * makes only the ~40% overlapping band semi-transparent while sweeping the
 * incoming image's color and texture right-to-left across it.
 */
export default function BlendDisplayTitle({
  as: Tag = 'p',
  children,
  image,
  overlapZone = 'bottom', // 'bottom' for top title, 'top' for bottom title
  isTransitioning = false,
  transitionKey = 0,
  className = '',
}) {
  const nonOverlapClip =
    overlapZone === 'bottom' ? 'inset(0 0 40% 0)' : 'inset(40% 0 0 0)';
  const overlapClip =
    overlapZone === 'bottom' ? 'inset(60% 0 0 0)' : 'inset(0 0 60% 0)';

  return (
    <Tag
      className={`relative z-20 inline-block font-display text-5xl sm:text-7xl md:text-[5.25rem] lg:text-[6.25rem] font-semibold tracking-tight leading-[0.86] text-white select-none whitespace-nowrap drop-shadow-[0_6px_26px_rgba(0,0,0,0.55)] ${className}`}
    >
      {!isTransitioning ? (
        <span>{children}</span>
      ) : (
        <>
          {/* Non-overlapping 60%: stays normal solid white */}
          <span className="block" style={{ clipPath: nonOverlapClip }}>
            {children}
          </span>

          {/* Overlapping 40%: undergoes transparency + RTL image blend only during transition */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 block"
            style={{ clipPath: overlapClip }}
          >
            <span
              key={`dip-${transitionKey}`}
              className="animate-overlap-white-dip block text-white"
            >
              {children}
            </span>

            {image && (
              <span
                key={`sweep-${transitionKey}`}
                className="animate-rtl-overlap-sweep pointer-events-none absolute inset-0 block"
              >
                <span style={{ color: image.accentColor || '#FFFFFF', opacity: 0.65 }}>
                  {children}
                </span>
                <span
                  className="pointer-events-none absolute inset-0 block bg-no-repeat"
                  style={{
                    backgroundImage: `url(${image.src})`,
                    backgroundSize: '125%',
                    backgroundPosition: image.textFillPosition || '50% 50%',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent',
                    filter: 'brightness(1.35) saturate(1.3)',
                    opacity: 0.85,
                  }}
                >
                  {children}
                </span>
              </span>
            )}
          </span>
        </>
      )}
    </Tag>
  );
}
