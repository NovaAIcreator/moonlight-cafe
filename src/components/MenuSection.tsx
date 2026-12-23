import { ArrowRight, BookOpen, Image as ImageIcon } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  SIGNATURE_ITEMS,
  type MenuCategoryId,
} from '../data/cafeData';
import { Reveal } from './Reveal';

interface MenuSectionProps {
  onOpenFullMenu: (category?: MenuCategoryId) => void;
  onOpenMenuCard: () => void;
}

const MOBILE_SHORT_LABELS: Partial<Record<MenuCategoryId, string>> = {
  manchurian: 'Manchurian',
  chinese: 'Chinese & Pasta',
  shakes: 'Coffee & Shakes',
};

export function MenuSection({ onOpenFullMenu, onOpenMenuCard }: MenuSectionProps) {
  const categorySummary = MENU_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => ({
    ...cat,
    count: MENU_ITEMS.filter((item) => item.category === cat.id).length,
    minPrice: Math.min(
      ...MENU_ITEMS.filter((item) => item.category === cat.id).map((item) => item.price),
    ),
  }));

  return (
    <section
      id="menu"
      className="border-t border-[#f5efe4]/10 bg-[#14110e] py-16 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#d9a84e]">
                Signature Menu
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,7.2vw,3.35rem)] font-medium leading-[1.08] text-[#f5efe4]">
                Crowd favorites, crafted fresh to order.
              </h2>
              <p className="mt-3 text-[15px] sm:text-base text-[#b8aea0]">
                A quick glimpse of guest favorites. Open the full menu to explore all 36 dishes
                across 7 sections.
              </p>
            </div>

            {/* Balanced side-by-side buttons on mobile, natural row on desktop */}
            <div className="grid grid-cols-2 gap-3 w-full sm:w-auto sm:flex sm:items-center shrink-0">
              <button
                type="button"
                onClick={() => onOpenFullMenu('all')}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#d9a84e] px-4 sm:px-5 py-2.5 text-sm font-semibold text-[#0e0c0a] hover:bg-[#e7be6a] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Full Menu</span>
              </button>

              <button
                type="button"
                onClick={onOpenMenuCard}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-[#f5efe4]/22 px-4 py-2.5 text-sm font-medium text-[#f5efe4] hover:border-[#d9a84e] hover:text-[#e7be6a] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ImageIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Menu Card</span>
              </button>
            </div>
          </div>
        </Reveal>

        {/* Compact Signature Highlights Ledger */}
        <Reveal delayMs={80}>
          <div className="mt-9 sm:mt-12 grid grid-cols-1 divide-y divide-[#f5efe4]/8 border-t border-b border-[#f5efe4]/10 md:grid-cols-2 md:divide-y-0 md:gap-x-12 md:gap-y-6 md:py-10">
            {SIGNATURE_ITEMS.map((item) => (
              <div
                key={item.id}
                className="group py-4 md:py-1 transition-transform duration-200 hover:translate-x-1"
              >
                <div className="flex items-baseline gap-2.5">
                  <h3 className="font-sans text-[15px] sm:text-base font-medium text-[#f5efe4] leading-snug min-w-0 group-hover:text-[#e7be6a] transition-colors">
                    {item.name}
                  </h3>
                  <span aria-hidden="true" className="hidden sm:block flex-1 h-px menu-leader min-w-6" />
                  <span className="ml-auto shrink-0 text-[15px] sm:text-base font-semibold text-[#e7be6a] tabular-nums">
                    ₹{item.price}
                  </span>
                </div>
                <p className="mt-1 text-xs sm:text-sm text-[#a89e91] leading-relaxed">
                  {item.highlight && (
                    <>
                      <span className="font-medium text-[#d9a84e]">{item.highlight}</span>
                      <span aria-hidden="true" className="mx-1.5 text-[#f5efe4]/25">·</span>
                    </>
                  )}
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Interactive Category Shortcuts */}
        <Reveal delayMs={140}>
          <div className="mt-9 sm:mt-10">
            <p className="mb-3.5 sm:mb-4 text-xs font-medium tracking-wide text-[#8f8578]">
              Explore full menu by section
            </p>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {categorySummary.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onOpenFullMenu(cat.id)}
                  className="group flex items-center justify-between gap-2 rounded-sm border border-[#f5efe4]/10 bg-[#0e0c0a]/65 px-3.5 py-3 sm:px-4 sm:py-3.5 text-left hover:border-[#d9a84e]/60 hover:bg-[#171310] active:scale-[0.98] transition-all duration-200 cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-[13px] sm:text-sm font-medium text-[#f5efe4] group-hover:text-[#e7be6a] transition-colors leading-tight">
                      <span className="sm:hidden">{MOBILE_SHORT_LABELS[cat.id] ?? cat.label}</span>
                      <span className="hidden sm:inline">{cat.label}</span>
                    </p>
                    <p className="mt-0.5 text-[11px] sm:text-xs text-[#8f8578] tabular-nums">
                      {cat.count} items · ₹{cat.minPrice}+
                    </p>
                  </div>
                  <ArrowRight
                    className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#8f8578] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#d9a84e]"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
