import { MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CAFE_INFO } from '../data/cafeData';

interface NavbarProps {
  onOpenFullMenu: () => void;
}

const NAV_LINKS = [
  { href: '#ambience', id: 'ambience', label: 'Ambience' },
  { href: '#menu', id: 'menu', label: 'Menu' },
  { href: '#gallery', id: 'gallery', label: 'Gallery' },
  { href: '#visit', id: 'visit', label: 'Visit' },
];

export function Navbar({ onOpenFullMenu }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;
      setScrollProgress(pct);

      const marker = y + window.innerHeight * 0.35;
      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= marker) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#0e0c0a]/94 backdrop-blur-md border-b border-[#f5efe4]/10'
          : 'bg-gradient-to-b from-[#0e0c0a]/80 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display text-[22px] sm:text-2xl font-semibold tracking-wide text-[#f5efe4] whitespace-nowrap shrink-0 hover:text-[#e7be6a] transition-colors"
        >
          {CAFE_INFO.name}
        </a>

        {/* Zone 2: Concise single-line navigation links with active scroll tracking */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7 text-sm font-medium">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors ${
                  isActive
                    ? 'text-[#f5efe4] border-[#d9a84e]'
                    : 'text-[#d8cfc2] border-transparent hover:text-[#f5efe4] hover:border-[#d9a84e]/60'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenFullMenu}
            className="hidden sm:inline-flex items-center justify-center rounded-sm bg-[#d9a84e] px-4 py-2 text-xs font-semibold tracking-wide text-[#0e0c0a] hover:bg-[#e7be6a] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Full Menu
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-[#f5efe4] hover:bg-[#f5efe4]/10 md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Subtle gold scroll progress hairline */}
      <div aria-hidden="true" className="h-[2px] w-full bg-transparent overflow-hidden">
        <div
          className="h-full bg-[#d9a84e] origin-left transition-transform duration-100 ease-out"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>

      {/* Mobile navigation panel with quick real actions */}
      {mobileOpen && (
        <div className="border-t border-[#f5efe4]/10 bg-[#0e0c0a]/98 md:hidden animate-panel-fade">
          <nav aria-label="Mobile" className="mx-auto flex max-w-6xl flex-col px-5 py-4 gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-[46px] items-center text-base font-medium border-b border-[#f5efe4]/8 last:border-b-0 transition-colors ${
                  activeSection === link.id
                    ? 'text-[#e7be6a]'
                    : 'text-[#f5efe4] hover:text-[#d9a84e]'
                }`}
              >
                {link.label}
              </a>
            ))}

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenFullMenu();
              }}
              className="mt-4 flex min-h-[46px] w-full items-center justify-center rounded-sm bg-[#d9a84e] px-5 py-2.5 text-sm font-semibold text-[#0e0c0a] active:scale-[0.98] transition-all cursor-pointer"
            >
              View Full Menu
            </button>

            <div className="mt-3 grid grid-cols-3 gap-2">
              <a
                href={CAFE_INFO.phoneHref}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-sm border border-[#f5efe4]/14 text-xs font-medium text-[#e0d8cc]"
              >
                <Phone className="h-3.5 w-3.5 text-[#d9a84e]" aria-hidden="true" />
                <span>Call</span>
              </a>
              <a
                href={CAFE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-sm border border-[#f5efe4]/14 text-xs font-medium text-[#e0d8cc]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#d9a84e]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={CAFE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-sm border border-[#f5efe4]/14 text-xs font-medium text-[#e0d8cc]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#d9a84e]" aria-hidden="true" />
                <span>Maps</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
