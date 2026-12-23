import { useState } from 'react';
import { CAFE_PHOTOS } from '../data/cafeData';
import { Reveal } from './Reveal';

interface AmbienceSectionProps {
  onSelectPhoto: (index: number) => void;
}

const HIGHLIGHTS = [
  {
    number: '01.',
    title: 'Starry Moonlit Lounge',
    description:
      'Dark ribbed wood paneling dotted with golden stars and a glowing moon centerpiece sets an intimate mood.',
  },
  {
    number: '02.',
    title: 'Chandelier & Warm Cove Glow',
    description:
      'A crystal chandelier paired with recessed amber ceiling lighting and patterned pendant lamps keeps the vibe calm.',
  },
  {
    number: '03.',
    title: 'Pocket-Friendly Comfort Food',
    description:
      'From ₹50 Maggi bowls and crispy sandwiches to thick Oreo shakes and loaded cafe pizzas, priced for everyday visits.',
  },
];

export function AmbienceSection({ onSelectPhoto }: AmbienceSectionProps) {
  const [errChandelier, setErrChandelier] = useState(false);
  const [errPendants, setErrPendants] = useState(false);

  const chandelierPhoto = CAFE_PHOTOS[1];
  const pendantPhoto = CAFE_PHOTOS[2];

  return (
    <section id="ambience" className="bg-[#0e0c0a] py-16 sm:py-28 overflow-x-clip">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Editorial story column */}
          <Reveal className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#d9a84e]">
                The Space & Feeling
              </p>
              <h2 className="mt-2.5 sm:mt-3 font-display text-[clamp(2rem,7vw,3.1rem)] font-medium leading-[1.1] text-[#f5efe4]">
                Built for long conversations and evening cravings.
              </h2>
              <p className="mt-4 sm:mt-5 text-[15px] sm:text-base leading-relaxed text-[#b8aea0]">
                Moon Light Cafe blends warm wooden ceilings, soft fairy lights, and plush booth
                seating into a cozy neighborhood escape in Jiwaji Ganj.
              </p>
            </div>

            <div className="mt-8 sm:mt-10 divide-y divide-[#f5efe4]/10 border-t border-b border-[#f5efe4]/10">
              {HIGHLIGHTS.map((item) => (
                <div key={item.number} className="py-4 sm:py-5 transition-transform duration-200 hover:translate-x-1">
                  <h3 className="font-sans text-sm font-semibold text-[#f5efe4] tracking-normal">
                    <span className="mr-2 text-[#d9a84e] tabular-nums">{item.number}</span>
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[13px] sm:text-sm leading-relaxed text-[#b8aea0]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Dual interior photography: sleek 2-column magazine pair on phone too (no endless vertical stack) */}
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:col-span-7 items-start">
            <Reveal delayMs={60}>
              <button
                type="button"
                onClick={() => onSelectPhoto(1)}
                className="group relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-[#171310] text-left active:scale-[0.985] transition-transform cursor-pointer"
              >
                {!errChandelier ? (
                  <img
                    src={chandelierPhoto.src}
                    alt={chandelierPhoto.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setErrChandelier(true)}
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center p-4 text-xs sm:text-sm text-[#b8aea0]">
                    {chandelierPhoto.title}
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0e0c0a]/88 via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5 transition-transform duration-300 ease-out group-hover:-translate-y-1">
                  <p className="font-display text-lg sm:text-2xl font-medium text-[#f5efe4] leading-tight">
                    {chandelierPhoto.title}
                  </p>
                  <p className="mt-1 hidden sm:block text-xs leading-relaxed text-[#d8cfc2]">
                    {chandelierPhoto.caption}
                  </p>
                </div>
              </button>
            </Reveal>

            <Reveal delayMs={120} className="mt-6 sm:mt-10">
              <button
                type="button"
                onClick={() => onSelectPhoto(2)}
                className="group relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-[#171310] text-left active:scale-[0.985] transition-transform cursor-pointer"
              >
                {!errPendants ? (
                  <img
                    src={pendantPhoto.src}
                    alt={pendantPhoto.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setErrPendants(true)}
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center p-4 text-xs sm:text-sm text-[#b8aea0]">
                    {pendantPhoto.title}
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0e0c0a]/88 via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5 transition-transform duration-300 ease-out group-hover:-translate-y-1">
                  <p className="font-display text-lg sm:text-2xl font-medium text-[#f5efe4] leading-tight">
                    {pendantPhoto.title}
                  </p>
                  <p className="mt-1 hidden sm:block text-xs leading-relaxed text-[#d8cfc2]">
                    {pendantPhoto.caption}
                  </p>
                </div>
              </button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
