import { BookOpen, Image as ImageIcon, Search, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  CAFE_INFO,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategoryId,
} from '../data/cafeData';

export type MenuModalTab = 'list' | 'card';

interface FullMenuModalProps {
  isOpen: boolean;
  initialTab: MenuModalTab;
  initialCategory?: MenuCategoryId;
  onClose: () => void;
}

export function FullMenuModal({
  isOpen,
  initialTab,
  initialCategory = 'all',
  onClose,
}: FullMenuModalProps) {
  const [tab, setTab] = useState<MenuModalTab>(initialTab);
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTab(initialTab);
      setActiveCategory(initialCategory);
      setSearchQuery('');
      setZoomed(false);
    }
  }, [isOpen, initialTab, initialCategory]);

  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleSections = useMemo(() => {
    const categoriesToShow =
      activeCategory === 'all'
        ? MENU_CATEGORIES.filter((c) => c.id !== 'all')
        : MENU_CATEGORIES.filter((c) => c.id === activeCategory);

    return categoriesToShow
      .map((cat) => {
        const items = MENU_ITEMS.filter((item) => {
          if (item.category !== cat.id) return false;
          if (!normalizedQuery) return true;
          return (
            item.name.toLowerCase().includes(normalizedQuery) ||
            (item.note && item.note.toLowerCase().includes(normalizedQuery)) ||
            cat.label.toLowerCase().includes(normalizedQuery)
          );
        });
        return { ...cat, items };
      })
      .filter((section) => section.items.length > 0);
  }, [activeCategory, normalizedQuery]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Moon Light Cafe Full Menu"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080706]/90 backdrop-blur-sm sm:p-6 animate-modal-backdrop"
      onClick={onClose}
    >
      {/* Full-bleed edge-to-edge sheet on mobile, refined centered modal on desktop */}
      <div
        className="flex h-[100dvh] w-full flex-col overflow-hidden bg-[#14110e] sm:h-[90svh] sm:max-w-4xl sm:rounded-sm sm:border sm:border-[#f5efe4]/14 shadow-2xl animate-modal-panel"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex flex-col gap-3 border-b border-[#f5efe4]/10 bg-[#0e0c0a] px-4 pt-[max(0.875rem,env(safe-area-inset-top))] pb-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:pt-3.5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-medium text-[#f5efe4] leading-tight">
                {CAFE_INFO.name} Menu
              </h2>
              <p className="text-xs text-[#b8aea0] tabular-nums">
                Dine-in & Takeaway · {MENU_ITEMS.length} items · ₹50 – ₹180
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close full menu"
              className="inline-flex sm:hidden h-10 w-10 items-center justify-center rounded-sm border border-[#f5efe4]/18 text-[#f5efe4] active:scale-95 transition-transform cursor-pointer"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="grid grid-cols-2 flex-1 sm:flex-none rounded-sm border border-[#f5efe4]/14 bg-[#171310] p-0.5">
              <button
                type="button"
                onClick={() => setTab('list')}
                className={`inline-flex min-h-[36px] sm:min-h-[34px] items-center justify-center gap-1.5 rounded-sm px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  tab === 'list'
                    ? 'bg-[#d9a84e] text-[#0e0c0a]'
                    : 'text-[#c9bfb2] hover:text-[#f5efe4]'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Full List</span>
              </button>
              <button
                type="button"
                onClick={() => setTab('card')}
                className={`inline-flex min-h-[36px] sm:min-h-[34px] items-center justify-center gap-1.5 rounded-sm px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  tab === 'card'
                    ? 'bg-[#d9a84e] text-[#0e0c0a]'
                    : 'text-[#c9bfb2] hover:text-[#f5efe4]'
                }`}
              >
                <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Menu Card</span>
              </button>
            </div>

            {tab === 'card' && (
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Fit menu card' : 'Zoom menu card'}
                className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-[#f5efe4]/18 px-3 text-xs font-medium text-[#f5efe4] hover:border-[#d9a84e] hover:text-[#e7be6a] transition-colors cursor-pointer"
              >
                {zoomed ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
                <span className="hidden sm:inline">{zoomed ? 'Fit' : 'Zoom'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close full menu"
              className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#f5efe4]/18 text-[#f5efe4] hover:border-[#d9a84e] hover:text-[#e7be6a] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {tab === 'list' ? (
          <>
            {/* Filter & Search Bar */}
            <div className="flex flex-col gap-3 border-b border-[#f5efe4]/10 bg-[#14110e] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div
                role="tablist"
                aria-label="Full menu categories"
                className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
              >
                {MENU_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category.id)}
                      className={`min-h-[36px] sm:min-h-[34px] rounded-sm px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#d9a84e] text-[#0e0c0a]'
                          : 'text-[#c9bfb2] bg-[#1b1713] sm:bg-transparent hover:bg-[#f5efe4]/8 hover:text-[#f5efe4]'
                      }`}
                    >
                      {category.label}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full sm:w-56 shrink-0">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8f8578]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search menu..."
                  aria-label="Search full menu"
                  className="min-h-[40px] sm:min-h-[36px] w-full rounded-sm border border-[#f5efe4]/14 bg-[#0e0c0a] pl-8 pr-8 py-1.5 text-sm text-[#f5efe4] placeholder:text-[#8f8578] focus:border-[#d9a84e] focus:outline-none transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#8f8578] hover:text-[#f5efe4] cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Scrollable full menu content */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-6 sm:py-6">
              {visibleSections.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="font-display text-2xl text-[#f5efe4]">No items found.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveCategory('all');
                    }}
                    className="mt-4 inline-flex min-h-[40px] items-center justify-center rounded-sm border border-[#f5efe4]/20 px-4 py-1.5 text-xs font-medium text-[#f5efe4] hover:border-[#d9a84e] hover:text-[#e7be6a] transition-colors cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div
                  className="space-y-9 sm:space-y-10 animate-panel-fade"
                  key={`${activeCategory}-${normalizedQuery}`}
                >
                  {visibleSections.map((section) => (
                    <div key={section.id}>
                      <div className="mb-3 sm:mb-4 flex items-baseline justify-between border-b border-[#f5efe4]/10 pb-2">
                        <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#f5efe4]">
                          {section.label}
                        </h3>
                        <span className="text-xs text-[#8f8578] tabular-nums">
                          {section.items.length} {section.items.length === 1 ? 'item' : 'items'}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 divide-y divide-[#f5efe4]/6 md:grid-cols-2 md:divide-y-0 md:gap-x-10 md:gap-y-4">
                        {section.items.map((item) => (
                          <div key={item.id} className="py-3 md:py-1">
                            <div className="flex items-baseline gap-2.5">
                              <h4 className="min-w-0 text-[15px] sm:text-base font-medium text-[#f5efe4] leading-snug">
                                {item.name}
                              </h4>
                              <span
                                aria-hidden="true"
                                className="hidden sm:block flex-1 h-px menu-leader min-w-5"
                              />
                              <span className="ml-auto shrink-0 text-[15px] sm:text-base font-semibold text-[#e7be6a] tabular-nums">
                                ₹{item.price}
                              </span>
                            </div>
                            {(item.highlight || item.note) && (
                              <p className="mt-0.5 text-xs text-[#a89e91] leading-relaxed">
                                {item.highlight && (
                                  <>
                                    <span className="font-medium text-[#d9a84e]">
                                      {item.highlight}
                                    </span>
                                    {item.note && (
                                      <span aria-hidden="true" className="mx-1.5 text-[#f5efe4]/25">
                                        ·
                                      </span>
                                    )}
                                  </>
                                )}
                                {item.note}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        ) : (
          <div
            className={`flex-1 overflow-auto overscroll-contain bg-[#0e0c0a] p-3 sm:p-6 flex ${
              zoomed ? 'items-start justify-center' : 'items-center justify-center'
            }`}
          >
            <img
              src={CAFE_INFO.menuCardImage}
              alt="Original printed menu card of Moon Light Cafe showing all dishes and prices in Indian Rupees"
              referrerPolicy="no-referrer"
              onClick={() => setZoomed((z) => !z)}
              className={`rounded-sm shadow-2xl transition-transform duration-200 ${
                zoomed
                  ? 'w-[190vw] max-w-[1050px] h-auto cursor-zoom-out'
                  : 'max-h-full max-w-full object-contain cursor-zoom-in'
              }`}
            />
          </div>
        )}

        {/* Quiet bottom note with safe-area inset */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#f5efe4]/10 bg-[#0e0c0a] px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-xs text-[#8f8578] sm:px-6 sm:pb-3">
          <span>Served fresh at {CAFE_INFO.cityShort}.</span>
          <a
            href={CAFE_INFO.phoneHref}
            className="text-[#d9a84e] hover:text-[#e7be6a] font-medium tabular-nums transition-colors"
          >
            Call {CAFE_INFO.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}
