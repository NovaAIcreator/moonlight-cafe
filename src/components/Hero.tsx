import { BookOpen, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CAFE_INFO, CAFE_PHOTOS, getLiveCafeStatus } from '../data/cafeData';

interface HeroProps {
  onOpenFullMenu: () => void;
}

export function Hero({ onOpenFullMenu }: HeroProps) {
  const [imageError, setImageError] = useState(false);
  const [parallaxY, setParallaxY] = useState(0);
  const [liveStatus, setLiveStatus] = useState(() => getLiveCafeStatus());
  const heroPhoto = CAFE_PHOTOS[0];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLiveStatus(getLiveCafeStatus());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, window.innerHeight);
        setParallaxY(y * 0.14);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-[86svh] sm:min-h-[92svh] w-full items-end overflow-hidden bg-[#0e0c0a] pt-16 sm:pt-20"
    >
      {/* Background cafe photography with subtle scroll parallax */}
      {!imageError ? (
        <img
          src={heroPhoto.src}
          alt={heroPhoto.alt}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          style={{ transform: `translate3d(0, ${parallaxY}px, 0) scale(1.06)` }}
          className="absolute inset-0 h-full w-full object-cover object-[58%_28%] sm:object-[50%_40%] will-change-transform"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_60%_30%,#2a2219_0%,#0e0c0a_70%)]"
        />
      )}

      {/* Measured contrast scrims: keep upper chandelier & starry wall brighter on mobile */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0e0c0a] via-[#0e0c0a]/55 to-[#0e0c0a]/15 sm:via-[#0e0c0a]/62 sm:to-[#0e0c0a]/28"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0e0c0a]/72 via-[#0e0c0a]/22 to-transparent sm:from-[#0e0c0a]/88 sm:via-[#0e0c0a]/42"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-10 pt-36 sm:px-8 sm:pb-20 sm:pt-28 animate-hero-enter">
        <div className="max-w-2xl">
          <p className="mb-3 sm:mb-4 text-xs sm:text-sm tracking-wide text-[#e7be6a] font-medium">
            {CAFE_INFO.shortName}
            <span aria-hidden="true" className="mx-2 text-[#f5efe4]/35">·</span>
            {CAFE_INFO.cityShort}
          </p>

          <h1 className="font-display text-[clamp(2.35rem,9vw,5rem)] font-medium leading-[1.06] sm:leading-[1.04] tracking-tight text-[#f5efe4]">
            Warm nights, starry skies, and comfort on every plate.
          </h1>

          <p className="mt-4 sm:mt-5 max-w-xl text-[15px] sm:text-lg leading-relaxed text-[#e6dfd3]">
            Plush velvet booths beneath our golden chandelier and glowing moon wall. Thick shakes,
            cold coffee, pizzas, Indo-Chinese, and Maggi made fresh daily.
          </p>

          {/* Balanced side-by-side CTAs on mobile, natural inline row on desktop */}
          <div className="mt-7 sm:mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={onOpenFullMenu}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#d9a84e] px-4 sm:px-6 py-3 text-sm font-semibold text-[#0e0c0a] hover:bg-[#e7be6a] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Full Menu</span>
            </button>

            <a
              href={CAFE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-[#f5efe4]/30 bg-[#0e0c0a]/50 backdrop-blur-sm px-4 sm:px-5 py-3 text-sm font-medium text-[#f5efe4] hover:border-[#d9a84e] hover:text-[#e7be6a] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
            >
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Directions</span>
            </a>
          </div>
        </div>

        {/* Live status & essentials strip */}
        <div className="mt-9 sm:mt-12 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-[#f5efe4]/16 pt-5 sm:grid-cols-3 sm:gap-6 sm:pt-6 sm:max-w-2xl">
          <div>
            <p className="text-[11px] sm:text-xs text-[#b8aea0]">Live Status</p>
            <p className="mt-0.5 text-sm font-semibold text-[#f5efe4]">
              <span className={liveStatus.isOpen ? 'text-[#e7be6a]' : 'text-[#d8cfc2]'}>
                {liveStatus.label}
              </span>
            </p>
            <p className="mt-0.5 text-[11px] sm:text-xs text-[#b8aea0] tabular-nums">
              {liveStatus.detail}
            </p>
          </div>
          <div>
            <p className="text-[11px] sm:text-xs text-[#b8aea0]">Daily Hours</p>
            <p className="mt-0.5 text-sm font-semibold text-[#f5efe4] tabular-nums">
              {CAFE_INFO.hoursDisplay}
            </p>
            <p className="mt-0.5 text-[11px] sm:text-xs text-[#b8aea0]">Monday to Sunday</p>
          </div>
          <div className="hidden sm:block">
            <p className="text-xs text-[#b8aea0]">Call Cafe</p>
            <a
              href={CAFE_INFO.phoneHref}
              className="mt-0.5 inline-block text-sm font-semibold text-[#f5efe4] hover:text-[#e7be6a] tabular-nums transition-colors"
            >
              {CAFE_INFO.phoneDisplay}
            </a>
            <p className="mt-0.5 text-xs text-[#b8aea0]">Dine-in & Visit Inquiries</p>
          </div>
        </div>
      </div>
    </section>
  );
}
