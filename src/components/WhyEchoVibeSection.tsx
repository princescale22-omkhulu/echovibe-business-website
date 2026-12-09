import { CreditCard, MessageSquare, Palette, TrendingUp } from 'lucide-react';
import { WHY_PILLARS, ValuePillar } from '../data/agencyData';

function PillarIcon({ icon }: { icon: ValuePillar['icon'] }) {
  switch (icon) {
    case 'payments':
      return <CreditCard className="w-5 h-5 text-[#1C1B1B]" aria-hidden="true" />;
    case 'forum':
      return <MessageSquare className="w-5 h-5 text-[#1C1B1B]" aria-hidden="true" />;
    case 'palette':
      return <Palette className="w-5 h-5 text-[#1C1B1B]" aria-hidden="true" />;
    case 'trending_up':
      return <TrendingUp className="w-5 h-5 text-[#1C1B1B]" aria-hidden="true" />;
  }
}

export function WhyEchoVibeSection() {
  return (
    <section
      id="why-us"
      className="bg-[#F7F3F2] py-12 md:py-20 border-y border-[#CDC5BD]"
    >
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <h2 className="font-headline text-[28px] md:text-[40px] leading-[1.2] tracking-[-0.015em] font-bold text-[#1C1B1B] text-balance">
            Why EchoVibe?
          </h2>
          <p className="font-body text-[17px] md:text-[18px] leading-[1.6] text-[#4B4640] max-w-prose text-pretty">
            We&apos;re not a big corporate agency with layers of account
            managers. We&apos;re a small, hands-on creative team that genuinely
            wants to see local businesses thrive.
          </p>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {WHY_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="flex flex-col gap-2.5 rounded-[24px] bg-white border border-[#CDC5BD] p-6"
            >
              <div className="w-10 h-10 rounded-full bg-[#EAE1D8] flex items-center justify-center">
                <PillarIcon icon={pillar.icon} />
              </div>
              <h3 className="font-headline text-[20px] md:text-[22px] leading-[1.28] font-bold text-[#1C1B1B]">
                {pillar.title}
              </h3>
              <p className="font-body text-[15px] md:text-[16px] leading-[1.5] text-[#4B4640] text-balance">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
