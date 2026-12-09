import { MapPin } from 'lucide-react';
import { ASSETS, buildWhatsAppLink } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onExploreServices: () => void;
}

export function HeroSection({ onExploreServices }: HeroSectionProps) {
  const whatsAppUrl = buildWhatsAppLink('Hello');

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#FDF8F7] pt-8 pb-12 md:py-20"
    >
      {/* Subtle EchoVibe concentric ripple background graphic */}
      <svg
        className="pointer-events-none absolute -right-24 -top-16 w-[520px] h-[520px] opacity-60 hidden md:block"
        viewBox="0 0 520 520"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="260"
          cy="260"
          r="110"
          stroke="#CDC5BD"
          strokeWidth="1.2"
          className="ripple-ring"
        />
        <circle
          cx="260"
          cy="260"
          r="175"
          stroke="#EAE1D8"
          strokeWidth="1.5"
          className="ripple-ring-delayed"
        />
        <circle
          cx="260"
          cy="260"
          r="240"
          stroke="#EAE1D8"
          strokeWidth="1.2"
          className="ripple-ring"
        />
      </svg>

      <div className="relative max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center gap-6">
          <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold tracking-wide text-[#4B4640]">
            <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Emalahleni, South Africa</span>
          </div>

          <h1 className="font-display text-[clamp(2.15rem,4vw,3.5rem)] leading-[1.12] tracking-[-0.025em] font-extrabold text-[#1C1B1B] text-balance">
            Let&apos;s Get Your Business Noticed.
          </h1>

          <p className="font-body text-[17px] md:text-[18px] leading-[1.6] text-[#4B4640] max-w-prose text-pretty">
            Running a business is already a lot of work. Let us help you handle
            your online presence so you can focus on what you do best.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={onExploreServices}
              className="inline-flex items-center justify-center rounded-full bg-[#161513] text-white px-6 py-3 font-label text-[15px] font-semibold transition-transform duration-150 ease-out hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#161513] focus-visible:ring-offset-2 cursor-pointer"
            >
              Explore Our Services
            </button>

            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[#EAE1D8] text-[#1C1B1B] px-6 py-3 border border-[#CDC5BD] font-label text-[15px] font-semibold transition-colors duration-150 ease-out hover:bg-[#E6E1DF] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#161513] focus-visible:ring-offset-2"
            >
              Let&apos;s Talk
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 flex">
          <div className="w-full rounded-[32px] overflow-hidden bg-[#EAE1D8] border border-[#CDC5BD] p-2">
            <ResilientImage
              src={ASSETS.heroStudio}
              alt="Two small-business bakery owners smiling and holding an OPEN sign inside their shop"
              fallbackLabel="Small Business Owners"
              className="w-full h-72 sm:h-96 lg:h-full lg:min-h-[380px] object-cover object-top rounded-[24px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
