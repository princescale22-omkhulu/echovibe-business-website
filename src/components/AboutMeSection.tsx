import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { ASSETS, buildWhatsAppLink } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

interface AboutMeSectionProps {
  onConnectClick: () => void;
}

export function AboutMeSection({ onConnectClick }: AboutMeSectionProps) {
  const founderWhatsAppUrl = buildWhatsAppLink(
    "Hi! I saw your About Me section on EchoVibe Media and I'd love to chat about my business."
  );

  return (
    <section
      id="about-me"
      className="relative overflow-hidden bg-[#FDF8F7] py-12 md:py-20 border-t border-[#CDC5BD]"
    >
      {/* Subtle EchoVibe concentric ripple background graphic */}
      <svg
        className="pointer-events-none absolute -left-24 -bottom-24 w-[420px] h-[420px] opacity-45 hidden md:block"
        viewBox="0 0 420 420"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="210"
          cy="210"
          r="90"
          stroke="#CDC5BD"
          strokeWidth="1.2"
          className="ripple-ring"
        />
        <circle
          cx="210"
          cy="210"
          r="145"
          stroke="#EAE1D8"
          strokeWidth="1.5"
          className="ripple-ring-delayed"
        />
        <circle
          cx="210"
          cy="210"
          r="198"
          stroke="#EAE1D8"
          strokeWidth="1.2"
          className="ripple-ring"
        />
      </svg>

      <div className="relative max-w-[1200px] mx-auto px-6">
        <div className="rounded-[28px] bg-white border border-[#CDC5BD] p-6 sm:p-10 md:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
          {/* Clean Portrait Column */}
          <div className="md:col-span-5 lg:col-span-4 flex justify-center md:justify-start">
            <div className="w-full max-w-[320px] md:max-w-none rounded-[24px] bg-[#EAE1D8] border border-[#CDC5BD] p-2">
              <ResilientImage
                src={ASSETS.founderProfile}
                alt="Founder of EchoVibe Media smiling in a black crewneck t-shirt"
                fallbackLabel="Founder · EchoVibe Media"
                className="w-full aspect-[4/4.2] object-cover object-top rounded-[18px]"
              />
            </div>
          </div>

          {/* Editorial Bio Column */}
          <div className="md:col-span-7 lg:col-span-8 flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <p className="font-label text-[13px] font-semibold tracking-wide text-[#4B4640]">
                About Me <span aria-hidden="true">&middot;</span> Founder of EchoVibe Media
              </p>
              <h2 className="font-headline text-[28px] md:text-[36px] leading-[1.2] tracking-[-0.015em] font-bold text-[#1C1B1B] text-balance">
                Helping local businesses show up with confidence online.
              </h2>
            </div>

            <div className="flex flex-col gap-4 max-w-prose">
              <p className="font-body text-[16px] md:text-[17px] leading-[1.65] text-[#4B4640] text-pretty">
                I started EchoVibe Media because I genuinely enjoy seeing small
                businesses grow. In towns like Emalahleni, there are so many
                hardworking people offering great products and services—they just
                need an online presence that reflects the quality of what they do.
              </p>
              <p className="font-body text-[16px] leading-[1.65] text-[#4B4640] text-pretty">
                My work sits right where digital marketing, creativity, and web
                design meet. Whether it&apos;s shaping scroll-stopping social
                content or building a clean, welcoming website, my goal is
                simple: create online experiences that feel authentic to your
                brand and help bring real customers through your door.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={founderWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#161513] text-white px-6 py-3 font-label text-[15px] font-semibold transition-transform duration-150 ease-out hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#161513] focus-visible:ring-offset-2"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Say Hello on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onConnectClick}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#EAE1D8] text-[#1C1B1B] border border-[#CDC5BD] px-5 py-3 font-label text-[15px] font-semibold transition-colors duration-150 ease-out hover:bg-[#E6E1DF] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#161513] focus-visible:ring-offset-2 cursor-pointer"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
