'use client';

type PatternVariant = 'default' | 'sm' | 'stars' | 'arch' | 'arabesque' | 'none';

interface SectionBackdropProps {
  pattern?: PatternVariant;
  patternOpacityClass?: string;
  arabicWatermark?: string;
  watermarkClassName?: string;
}

const PATTERN_CLASS: Record<PatternVariant, string> = {
  default: 'islamic-pattern',
  sm: 'islamic-pattern-sm',
  stars: 'islamic-pattern-stars',
  arch: 'islamic-pattern-arch',
  arabesque: 'islamic-pattern-arabesque',
  none: '',
};

/**
 * Renders a single, non-overlapping background geometric pattern and
 * ultra-subtle Arabic calligraphy watermark behind section content (`z-0`).
 */
export function SectionBackdrop({
  pattern = 'none',
  patternOpacityClass = 'opacity-45',
  arabicWatermark,
  watermarkClassName = '',
}: SectionBackdropProps) {
  const patternClass = PATTERN_CLASS[pattern];

  return (
    <>
      {patternClass && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 ${patternClass} ${patternOpacityClass} dark:opacity-75 pointer-events-none z-0`}
        />
      )}
      {arabicWatermark && (
        <div
          aria-hidden="true"
          className={`absolute top-1/2 -translate-y-1/2 left-0 right-0 text-center w-full px-6 opacity-[0.020] dark:opacity-[0.045] pointer-events-none select-none z-0 overflow-hidden ${watermarkClassName}`}
        >
          <span className="font-arabic font-bold text-foreground leading-none block max-w-6xl mx-auto text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-wider whitespace-nowrap">
            {arabicWatermark}
          </span>
        </div>
      )}
    </>
  );
}
