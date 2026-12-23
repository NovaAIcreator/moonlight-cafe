import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useEffect, useState } from 'react';

export interface LightboxSlide {
  src: string;
  alt: string;
  title: string;
  caption?: string;
}

interface LightboxModalProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  allowZoom?: boolean;
}

export function LightboxModal({
  slides,
  activeIndex,
  onClose,
  onChangeIndex,
  allowZoom = false,
}: LightboxModalProps) {
  const [zoomed, setZoomed] = useState(false);

  const isOpen = activeIndex !== null && slides[activeIndex] !== undefined;
  const current = isOpen ? slides[activeIndex] : null;
  const hasMultiple = slides.length > 1;

  useEffect(() => {
    setZoomed(false);
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (hasMultiple && event.key === 'ArrowRight' && activeIndex !== null) {
        onChangeIndex((activeIndex + 1) % slides.length);
      } else if (hasMultiple && event.key === 'ArrowLeft' && activeIndex !== null) {
        onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, hasMultiple, activeIndex, slides.length, onClose, onChangeIndex]);

  if (!isOpen || !current || activeIndex === null) return null;

  const goPrev = () => onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
  const goNext = () => onChangeIndex((activeIndex + 1) % slides.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 flex flex-col bg-[#080706]/95 backdrop-blur-sm animate-modal-backdrop"
      onClick={onClose}
    >
      {/* Top toolbar */}
      <div
        className="flex items-center justify-between gap-4 border-b border-[#f5efe4]/10 px-4 py-3 sm:px-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="truncate font-display text-xl sm:text-2xl font-medium text-[#f5efe4]">
            {current.title}
          </p>
          {hasMultiple && (
            <p className="text-xs text-[#b8aea0] tabular-nums">
              {activeIndex + 1} / {slides.length}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {allowZoom && (
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
              className="inline-flex h-10 items-center gap-1.5 rounded-sm border border-[#f5efe4]/18 px-3 text-xs font-medium text-[#f5efe4] hover:border-[#d9a84e] hover:text-[#e7be6a] transition-colors cursor-pointer"
            >
              {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
              <span className="hidden sm:inline">{zoomed ? 'Fit' : 'Zoom'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close viewer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#f5efe4]/18 text-[#f5efe4] hover:border-[#d9a84e] hover:text-[#e7be6a] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Image stage */}
      <div
        className={`relative flex-1 overflow-auto p-4 sm:p-8 flex ${
          zoomed ? 'items-start justify-center' : 'items-center justify-center'
        }`}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <img
          src={current.src}
          alt={current.alt}
          referrerPolicy="no-referrer"
          onClick={allowZoom ? () => setZoomed((z) => !z) : undefined}
          className={`rounded-sm shadow-2xl transition-transform duration-200 ${
            zoomed
              ? 'w-[180vw] max-w-[1100px] h-auto cursor-zoom-out'
              : `max-h-[76svh] max-w-full object-contain ${allowZoom ? 'cursor-zoom-in' : ''}`
          }`}
        />

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photo"
              className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#0e0c0a]/80 border border-[#f5efe4]/16 text-[#f5efe4] hover:border-[#d9a84e] hover:text-[#e7be6a] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next photo"
              className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#0e0c0a]/80 border border-[#f5efe4]/16 text-[#f5efe4] hover:border-[#d9a84e] hover:text-[#e7be6a] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {/* Caption footer */}
      {current.caption && (
        <div
          className="border-t border-[#f5efe4]/10 px-4 py-3 text-center text-xs sm:text-sm text-[#c9bfb2]"
          onClick={(e) => e.stopPropagation()}
        >
          {current.caption}
        </div>
      )}
    </div>
  );
}
