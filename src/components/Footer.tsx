import { CAFE_INFO } from '../data/cafeData';

export function Footer() {
  return (
    <footer className="border-t border-[#f5efe4]/10 bg-[#0e0c0a] pt-10 pb-24 md:py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div>
          <a
            href="#top"
            className="font-display text-2xl font-semibold tracking-wide text-[#f5efe4] hover:text-[#e7be6a] transition-colors"
          >
            {CAFE_INFO.name}
          </a>
          <p className="mt-2 text-xs text-[#b8aea0]">
            {CAFE_INFO.cityShort}
            <span aria-hidden="true" className="mx-2 text-[#f5efe4]/25">·</span>
            Open Daily {CAFE_INFO.hoursDisplay}
            <span aria-hidden="true" className="mx-2 text-[#f5efe4]/25">·</span>
            <a
              href={CAFE_INFO.phoneHref}
              className="hover:text-[#e7be6a] tabular-nums transition-colors"
            >
              {CAFE_INFO.phoneDisplay}
            </a>
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#b8aea0]">
          <a href="#ambience" className="hover:text-[#f5efe4] transition-colors">
            Ambience
          </a>
          <a href="#menu" className="hover:text-[#f5efe4] transition-colors">
            Menu
          </a>
          <a href="#gallery" className="hover:text-[#f5efe4] transition-colors">
            Gallery
          </a>
          <a href="#visit" className="hover:text-[#f5efe4] transition-colors">
            Visit
          </a>
        </nav>
      </div>

      <div className="mx-auto mt-7 max-w-6xl border-t border-[#f5efe4]/8 px-5 pt-5 sm:px-8">
        <p className="text-xs leading-relaxed text-[#8f8578]">
          © {new Date().getFullYear()} {CAFE_INFO.name} ({CAFE_INFO.shortName}). {CAFE_INFO.address}
        </p>
      </div>
    </footer>
  );
}
