import { Lock } from 'lucide-react';

interface PrivacyExamplesSectionProps {
  onRequestExamples: () => void;
}

export function PrivacyExamplesSection({
  onRequestExamples,
}: PrivacyExamplesSectionProps) {
  return (
    <section className="bg-[#FDF8F7] py-12">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="relative overflow-hidden rounded-[24px] bg-white border border-[#CDC5BD] p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <svg
            className="pointer-events-none absolute -right-10 -bottom-10 w-44 h-44 opacity-35 hidden sm:block"
            viewBox="0 0 200 200"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="100" cy="100" r="45" stroke="#CDC5BD" strokeWidth="1.5" />
            <circle cx="100" cy="100" r="75" stroke="#EAE1D8" strokeWidth="1.5" />
          </svg>

          <div className="relative flex items-start gap-4 max-w-2xl">
            <div className="w-12 h-12 rounded-2xl bg-[#EAE1D8] flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5 text-[#1C1B1B]" aria-hidden="true" />
            </div>

            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-[22px] leading-[1.28] font-bold text-[#1C1B1B]">
                Want to see our work?
              </h2>
              <p className="font-body text-[16px] leading-[1.55] text-[#4B4640] text-pretty">
                Due to our privacy policy, we can&apos;t display private client
                information here, but examples of our work are available on
                contact.
              </p>
            </div>
          </div>

          <div className="relative shrink-0">
            <button
              type="button"
              onClick={onRequestExamples}
              className="inline-flex items-center justify-center rounded-full bg-[#EAE1D8] text-[#1C1B1B] px-6 py-3 border border-[#CDC5BD] font-label text-[15px] font-semibold transition-colors duration-150 ease-out hover:bg-[#E6E1DF] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#161513] focus-visible:ring-offset-2 cursor-pointer"
            >
              Request Examples
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
