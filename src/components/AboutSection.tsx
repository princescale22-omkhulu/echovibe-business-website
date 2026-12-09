import { AudioWaveform, Store } from 'lucide-react';
import { ASSETS } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section id="about" className="bg-[#EAE1D8] py-12 md:py-20">
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 order-2 lg:order-1 flex">
          <div className="w-full rounded-[32px] overflow-hidden bg-white border border-[#CDC5BD] p-2">
            <ResilientImage
              src={ASSETS.aboutTeam}
              alt="Two EchoVibe Media creatives collaborating on brand designs in the studio"
              fallbackLabel="EchoVibe Creative Team"
              className="w-full h-72 sm:h-96 lg:h-full lg:min-h-[380px] object-cover rounded-[24px]"
            />
          </div>
        </div>

        <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center gap-6">
          <h2 className="font-headline text-[28px] md:text-[40px] leading-[1.2] tracking-[-0.015em] font-bold text-[#1C1B1B] text-balance">
            Creative support built for real small businesses.
          </h2>

          <p className="font-body text-[17px] md:text-[18px] leading-[1.6] text-[#4B4640] max-w-prose text-pretty">
            Based right here in Emalahleni, EchoVibe Media helps small and
            growing businesses look professional online, connect with local
            customers, and build brands people remember.
          </p>

          <p className="font-body text-[16px] leading-[1.6] text-[#4B4640] max-w-prose text-pretty">
            You don&apos;t need a massive budget or complicated marketing jargon
            to show up well. We keep things simple, visual, and personal—so your
            brand feels like you.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="rounded-2xl bg-white border border-[#CDC5BD] p-4 flex items-center gap-3">
              <Store
                className="w-5 h-5 text-[#1C1B1B] shrink-0"
                aria-hidden="true"
              />
              <span className="font-label text-[15px] font-semibold text-[#1C1B1B]">
                Small-business first
              </span>
            </div>

            <div className="rounded-2xl bg-white border border-[#CDC5BD] p-4 flex items-center gap-3">
              <AudioWaveform
                className="w-5 h-5 text-[#1C1B1B] shrink-0"
                aria-hidden="true"
              />
              <span className="font-label text-[15px] font-semibold text-[#1C1B1B]">
                Clear brand voice
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
