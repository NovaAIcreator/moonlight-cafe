import { useState } from 'react';
import { CAFE_PHOTOS } from '../data/cafeData';
import { Reveal } from './Reveal';

interface GallerySectionProps {
  onSelectPhoto: (index: number) => void;
}

export function GallerySection({ onSelectPhoto }: GallerySectionProps) {
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  const widePhoto = CAFE_PHOTOS[3];
  const secondaryPhotos = CAFE_PHOTOS.slice(0, 3);

  return (
    <section
      id="gallery"
      className="border-t border-[#f5efe4]/10 bg-[#0e0c0a] py-16 sm:py-28 overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#d9a84e]">
                Inside the Cafe
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,7vw,3.2rem)] font-medium leading-[1.08] text-[#f5efe4]">
                A closer look at Moon Light Cafe.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#b8aea0]">
              <span className="md:hidden">Swipe photos · Tap to enlarge</span>
              <span className="hidden md:inline">Tap any photograph to view full size</span>
            </p>
          </div>
        </Reveal>

        {/* Mobile layout: Featured hall photo + horizontal swipeable gallery strip */}
        <div className="mt-8 space-y-4 md:hidden">
          <Reveal delayMs={60}>
            <button
              type="button"
              onClick={() => onSelectPhoto(3)}
              className="group relative aspect-[16/11] w-full overflow-hidden rounded-sm bg-[#171310] text-left active:scale-[0.985] transition-transform cursor-pointer"
            >
              {!failedIds[widePhoto.id] ? (
                <img
                  src={widePhoto.src}
                  alt={widePhoto.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setFailedIds((prev) => ({ ...prev, [widePhoto.id]: true }))}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-6 text-sm text-[#b8aea0]">
                  {widePhoto.title}
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0e0c0a]/85 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="font-display text-2xl font-medium text-[#f5efe4]">
                  {widePhoto.title}
                </p>
                <p className="mt-0.5 text-xs text-[#d8cfc2]">{widePhoto.caption}</p>
              </div>
            </button>
          </Reveal>

          <div className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-2 snap-x snap-mandatory no-scrollbar">
            {secondaryPhotos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => onSelectPhoto(idx)}
                className="group relative aspect-[4/5] w-[72vw] max-w-[280px] shrink-0 snap-start overflow-hidden rounded-sm bg-[#171310] text-left active:scale-[0.985] transition-transform cursor-pointer"
              >
                {!failedIds[photo.id] ? (
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setFailedIds((prev) => ({ ...prev, [photo.id]: true }))}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center p-4 text-xs text-[#b8aea0]">
                    {photo.title}
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0e0c0a]/85 via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-display text-xl font-medium text-[#f5efe4]">
                    {photo.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#d8cfc2] line-clamp-2">
                    {photo.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Desktop layout: Asymmetric bento grid preserved cleanly */}
        <div className="mt-10 hidden md:grid grid-cols-12 gap-5">
          {/* Primary wide hall showcase */}
          <Reveal delayMs={60} className="col-span-8">
            <button
              type="button"
              onClick={() => onSelectPhoto(3)}
              className="group relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#171310] text-left cursor-pointer"
            >
              {!failedIds[widePhoto.id] ? (
                <img
                  src={widePhoto.src}
                  alt={widePhoto.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setFailedIds((prev) => ({ ...prev, [widePhoto.id]: true }))}
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-6 text-sm text-[#b8aea0]">
                  {widePhoto.title}
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0e0c0a]/82 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 transition-transform duration-300 ease-out group-hover:-translate-y-1">
                <p className="font-display text-3xl font-medium text-[#f5efe4]">
                  {widePhoto.title}
                </p>
                <p className="mt-1 max-w-md text-sm text-[#d8cfc2]">
                  {widePhoto.caption}
                </p>
              </div>
            </button>
          </Reveal>

          {/* Right stacked accent photo */}
          <Reveal delayMs={120} className="col-span-4 h-full">
            <button
              type="button"
              onClick={() => onSelectPhoto(0)}
              className="group relative h-full w-full overflow-hidden rounded-sm bg-[#171310] text-left cursor-pointer"
            >
              {!failedIds[secondaryPhotos[0].id] ? (
                <img
                  src={secondaryPhotos[0].src}
                  alt={secondaryPhotos[0].alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() =>
                    setFailedIds((prev) => ({ ...prev, [secondaryPhotos[0].id]: true }))
                  }
                  className="h-full w-full object-cover object-center absolute inset-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-6 text-sm text-[#b8aea0]">
                  {secondaryPhotos[0].title}
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0e0c0a]/82 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 transition-transform duration-300 ease-out group-hover:-translate-y-1">
                <p className="font-display text-2xl font-medium text-[#f5efe4]">
                  {secondaryPhotos[0].title}
                </p>
                <p className="mt-1 text-xs text-[#d8cfc2]">
                  {secondaryPhotos[0].caption}
                </p>
              </div>
            </button>
          </Reveal>

          {/* Lower balanced pair */}
          {[secondaryPhotos[1], secondaryPhotos[2]].map((photo, idx) => (
            <Reveal key={photo.id} delayMs={160 + idx * 60} className="col-span-6">
              <button
                type="button"
                onClick={() => onSelectPhoto(idx + 1)}
                className="group relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#171310] text-left cursor-pointer"
              >
                {!failedIds[photo.id] ? (
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setFailedIds((prev) => ({ ...prev, [photo.id]: true }))}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center p-6 text-sm text-[#b8aea0]">
                    {photo.title}
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0e0c0a]/82 via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 transition-transform duration-300 ease-out group-hover:-translate-y-1">
                  <p className="font-display text-2xl font-medium text-[#f5efe4]">
                    {photo.title}
                  </p>
                  <p className="mt-1 text-sm text-[#d8cfc2]">
                    {photo.caption}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
