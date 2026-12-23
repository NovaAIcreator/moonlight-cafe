import { Check, Clock, Copy, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CAFE_INFO, getLiveCafeStatus } from '../data/cafeData';
import { Reveal } from './Reveal';

export function VisitSection() {
  const [copiedField, setCopiedField] = useState<'address' | 'phone' | null>(null);
  const [liveStatus, setLiveStatus] = useState(() => getLiveCafeStatus());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLiveStatus(getLiveCafeStatus());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const copyValue = async (text: string, field: 'address' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedField(field);
    window.setTimeout(() => setCopiedField((prev) => (prev === field ? null : prev)), 2000);
  };

  return (
    <section
      id="visit"
      className="border-t border-[#f5efe4]/10 bg-[#14110e] py-16 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left intro & balanced direct actions */}
          <Reveal className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#d9a84e]">
              Visit Us
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,7vw,3.2rem)] font-medium leading-[1.08] text-[#f5efe4]">
              Drop by for good food and a calm mood.
            </h2>
            <p className="mt-3.5 sm:mt-4 text-[15px] sm:text-base leading-relaxed text-[#b8aea0]">
              Find Moon Light Cafe near Heart Beat on Sitaram Dharmshala Road in Jiwaji Ganj,
              Morena. Call or message us directly for directions or seating info.
            </p>

            {/* Clean 3-tile native action bar on mobile, inline row on desktop */}
            <div className="mt-7 sm:mt-8 grid grid-cols-3 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <a
                href={CAFE_INFO.phoneHref}
                className="inline-flex min-h-[60px] sm:min-h-[44px] flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 rounded-sm bg-[#d9a84e] px-2 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0e0c0a] hover:bg-[#e7be6a] active:scale-[0.97] transition-all whitespace-nowrap shrink-0"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Call Cafe</span>
              </a>

              <a
                href={CAFE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[60px] sm:min-h-[44px] flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 rounded-sm border border-[#f5efe4]/20 bg-[#0e0c0a]/45 sm:bg-transparent px-2 sm:px-4 py-2.5 text-xs sm:text-sm font-medium text-[#f5efe4] hover:border-[#d9a84e] hover:text-[#e7be6a] active:scale-[0.97] transition-all whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#d9a84e] sm:text-current" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <a
                href={CAFE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[60px] sm:min-h-[44px] flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 rounded-sm border border-[#f5efe4]/20 bg-[#0e0c0a]/45 sm:bg-transparent px-2 sm:px-4 py-2.5 text-xs sm:text-sm font-medium text-[#f5efe4] hover:border-[#d9a84e] hover:text-[#e7be6a] active:scale-[0.97] transition-all whitespace-nowrap shrink-0"
              >
                <MapPin className="h-4 w-4 shrink-0 text-[#d9a84e] sm:text-current" aria-hidden="true" />
                <span>Directions</span>
              </a>
            </div>
          </Reveal>

          {/* Right structured details */}
          <Reveal delayMs={100} className="lg:col-span-7 divide-y divide-[#f5efe4]/10 border-t border-b border-[#f5efe4]/10">
            {/* Hours */}
            <div className="flex items-start justify-between gap-4 py-5 sm:py-6">
              <div className="flex items-start gap-3.5 min-w-0">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#d9a84e]" aria-hidden="true" />
                <div>
                  <h3 className="font-sans text-sm font-semibold text-[#f5efe4]">
                    Opening Hours
                  </h3>
                  <p className="mt-1 text-sm text-[#e0d8cc] tabular-nums sm:hidden">
                    {CAFE_INFO.hoursDisplay}
                  </p>
                  <p className="mt-0.5 text-xs sm:text-sm text-[#b8aea0]">
                    {CAFE_INFO.hoursDays}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#d9a84e]">
                    {liveStatus.label}
                    <span aria-hidden="true" className="mx-1.5 text-[#f5efe4]/25">·</span>
                    <span className="font-normal text-[#b8aea0]">{liveStatus.detail}</span>
                  </p>
                </div>
              </div>
              <p className="hidden sm:block text-lg font-display font-semibold text-[#e7be6a] tabular-nums whitespace-nowrap shrink-0">
                {CAFE_INFO.hoursDisplay}
              </p>
            </div>

            {/* Address */}
            <div className="flex flex-col gap-3 py-5 sm:flex-row sm:items-start sm:justify-between sm:py-6">
              <div className="flex items-start gap-3.5 min-w-0">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#d9a84e]" aria-hidden="true" />
                <div className="min-w-0">
                  <h3 className="font-sans text-sm font-semibold text-[#f5efe4]">
                    Address
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#e0d8cc]">
                    {CAFE_INFO.address}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => copyValue(CAFE_INFO.address, 'address')}
                className="ml-8.5 sm:ml-0 inline-flex min-h-[36px] w-fit items-center gap-1.5 rounded-sm border border-[#f5efe4]/16 px-3 py-1.5 text-xs font-medium text-[#d8cfc2] hover:border-[#d9a84e] hover:text-[#e7be6a] active:scale-[0.97] transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedField === 'address' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#d9a84e]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-3 py-5 sm:flex-row sm:items-start sm:justify-between sm:py-6">
              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#d9a84e]" aria-hidden="true" />
                <div>
                  <h3 className="font-sans text-sm font-semibold text-[#f5efe4]">
                    Contact Number
                  </h3>
                  <a
                    href={CAFE_INFO.phoneHref}
                    className="mt-1 inline-block text-base font-medium text-[#e0d8cc] hover:text-[#e7be6a] tabular-nums transition-colors"
                  >
                    {CAFE_INFO.phoneDisplay}
                  </a>
                  <p className="mt-0.5 text-xs text-[#8f8578]">
                    Available daily during opening hours
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => copyValue(CAFE_INFO.phoneRaw, 'phone')}
                className="ml-8.5 sm:ml-0 inline-flex min-h-[36px] w-fit items-center gap-1.5 rounded-sm border border-[#f5efe4]/16 px-3 py-1.5 text-xs font-medium text-[#d8cfc2] hover:border-[#d9a84e] hover:text-[#e7be6a] active:scale-[0.97] transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#d9a84e]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Number</span>
                  </>
                )}
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
