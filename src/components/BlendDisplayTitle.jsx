/**
 * Display title where only the portion overlapping the photo sweeps right-to-left
 * with the incoming image's color and texture during transitions, while the rest
 * of the text remains crisp white.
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
  const verticalClip =
    overlapZone === 'bottom' ? 'inset(62% 0 0 0)' : 'inset(0 0 62% 0)';

  return (
    <Tag
      className={`relative z-20 inline-block font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-semibold tracking-tight leading-[0.86] text-white select-none whitespace-nowrap drop-shadow-[0_6px_26px_rgba(0,0,0,0.55)] ${className}`}
    >
      {/* Crisp white base text (always intact outside the overlap zone) */}
      <span>{children}</span>

      {/* Only the overlapping edge sweeps right-to-left during transition */}
      {isTransitioning && image && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 block"
          style={{ clipPath: verticalClip }}
        >
          <span
            key={transitionKey}
            className="animate-rtl-overlap-sweep relative block"
          >
            <span style={{ color: image.accentColor || '#FFFFFF' }}>
              {children}
            </span>
            <span
              className="pointer-events-none absolute inset-0 block bg-no-repeat"
              style={{
                backgroundImage: `url(${image.src})`,
                backgroundSize: '130%',
                backgroundPosition: image.textFillPosition || '50% 50%',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
                filter: 'brightness(1.3) saturate(1.35)',
                opacity: 0.92,
              }}
            >
              {children}
            </span>
          </span>
        </span>
      )}
    </Tag>
  );
}
