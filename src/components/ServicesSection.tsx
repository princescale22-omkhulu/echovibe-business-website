import { ArrowRight, CheckCircle2, Laptop, Megaphone } from 'lucide-react';
import { SERVICE_PACKAGES, ServiceOptionValue } from '../data/agencyData';

interface ServicesSectionProps {
  selectedService: ServiceOptionValue;
  onSelectService: (service: ServiceOptionValue) => void;
}

export function ServicesSection({
  selectedService,
  onSelectService,
}: ServicesSectionProps) {
  return (
    <section id="services" className="bg-[#FDF8F7] py-12 md:py-20">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-xl">
            <h2 className="font-headline text-[28px] md:text-[40px] leading-[1.2] tracking-[-0.015em] font-bold text-[#1C1B1B] text-balance">
              Simple packages, clear pricing.
            </h2>
            <p className="font-body text-[17px] md:text-[18px] leading-[1.6] text-[#4B4640] text-pretty">
              Pick what your business needs right now—no hidden fees or
              confusing retainers.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {SERVICE_PACKAGES.map((pkg) => {
            const isFeatured = pkg.variant === 'featured';
            const isSelected = selectedService === pkg.optionValue;

            return (
              <article
                key={pkg.id}
                className={`flex flex-col justify-between gap-6 rounded-[24px] p-8 relative overflow-hidden transition-shadow duration-150 ${
                  isFeatured
                    ? 'bg-[#2B2927] text-[#F5F0EC]'
                    : 'bg-white text-[#1C1B1B] border border-[#CDC5BD]'
                } ${isSelected ? 'ring-2 ring-[#161513] ring-offset-2 ring-offset-[#FDF8F7]' : ''}`}
              >
                {/* Subtle ripple lines in corner */}
                <svg
                  className={`pointer-events-none absolute -right-12 -top-12 w-48 h-48 ${
                    isFeatured ? 'opacity-20' : 'opacity-40'
                  }`}
                  viewBox="0 0 200 200"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="100"
                    cy="100"
                    r="45"
                    stroke={isFeatured ? '#F5F0EC' : '#CDC5BD'}
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="75"
                    stroke={isFeatured ? '#F5F0EC' : '#EAE1D8'}
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="98"
                    stroke={isFeatured ? '#F5F0EC' : '#EAE1D8'}
                    strokeWidth="1.2"
                  />
                </svg>

                <div className="relative flex flex-col gap-6">
                  <header className="flex flex-col gap-2">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                        isFeatured
                          ? 'bg-[#161513] text-white'
                          : 'bg-[#EAE1D8] text-[#1C1B1B]'
                      }`}
                    >
                      {pkg.id === 'social' ? (
                        <Megaphone className="w-6 h-6" aria-hidden="true" />
                      ) : (
                        <Laptop className="w-6 h-6" aria-hidden="true" />
                      )}
                    </div>

                    <h3
                      className={`font-headline text-[22px] md:text-[28px] leading-[1.28] font-bold ${
                        isFeatured ? 'text-[#F5F0EC]' : 'text-[#1C1B1B]'
                      }`}
                    >
                      {pkg.title}
                    </h3>

                    <p
                      className={`font-mono text-[26px] md:text-[28px] leading-[1.2] tracking-[-0.02em] font-semibold tabular-nums ${
                        isFeatured ? 'text-[#F5F0EC]' : 'text-[#1C1B1B]'
                      }`}
                    >
                      {pkg.price}
                    </p>
                  </header>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`w-5 h-5 shrink-0 mt-0.5 ${
                            isFeatured ? 'text-[#F5F0EC]' : 'text-[#1C1B1B]'
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={`font-body text-[15px] md:text-[16px] leading-[1.5] ${
                            isFeatured ? 'text-[#F5F0EC]' : 'text-[#4B4640]'
                          }`}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <footer className="relative pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectService(pkg.optionValue)}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-label text-[15px] font-semibold transition-transform duration-150 ease-out hover:scale-[1.01] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 cursor-pointer ${
                      isFeatured
                        ? 'bg-[#FDF8F7] text-[#1C1B1B] focus-visible:ring-[#FDF8F7]'
                        : 'bg-[#161513] text-white focus-visible:ring-[#161513] focus-visible:ring-offset-2'
                    }`}
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
