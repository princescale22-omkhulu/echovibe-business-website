import { ASSETS, ServiceOptionValue } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onSelectService: (service: ServiceOptionValue) => void;
}

export function Footer({ onNavigate, onSelectService }: FooterProps) {
  return (
    <footer className="bg-[#161513] text-white pt-12 pb-8">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-6 flex flex-col gap-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="flex items-center gap-2.5 self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-md"
            >
              <ResilientImage
                src={ASSETS.logo}
                alt="EchoVibe Media logo"
                fallbackLabel="EV"
                className="h-12 w-12 rounded-2xl object-cover shrink-0"
              />
              <span className="font-headline text-[20px] font-bold text-white">
                EchoVibe Media
              </span>
            </a>
            <p className="font-body text-[16px] leading-[1.55] text-[#CBC5C2] max-w-sm">
              Digital marketing &amp; web design for small businesses in
              Emalahleni, South Africa.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2.5">
            <h3 className="font-label text-[15px] font-semibold text-white">
              Navigation
            </h3>
            <ul className="flex flex-col gap-1.5">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                  className="font-body text-[14px] text-[#CBC5C2] hover:text-white transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about');
                  }}
                  className="font-body text-[14px] text-[#CBC5C2] hover:text-white transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#why-us"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('why-us');
                  }}
                  className="font-body text-[14px] text-[#CBC5C2] hover:text-white transition-colors"
                >
                  Why EchoVibe
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="font-body text-[14px] text-[#CBC5C2] hover:text-white transition-colors"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#about-me"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about-me');
                  }}
                  className="font-body text-[14px] text-[#CBC5C2] hover:text-white transition-colors"
                >
                  About Me
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2.5">
            <h3 className="font-label text-[15px] font-semibold text-white">
              Services
            </h3>
            <ul className="flex flex-col gap-1.5">
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onSelectService('Social Media Marketing (R6,000/month)')
                  }
                  className="font-body text-[14px] text-[#CBC5C2] hover:text-white transition-colors text-left cursor-pointer"
                >
                  Social Media Marketing (R6,000/mo)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onSelectService('Website Creation (R2,500 once-off)')
                  }
                  className="font-body text-[14px] text-[#CBC5C2] hover:text-white transition-colors text-left cursor-pointer"
                >
                  Website Creation (R2,500 once-off)
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#2B2927] pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="font-body text-[14px] text-[#CBC5C2]">
            &copy; 2026 EchoVibe Media. Made in Emalahleni, South Africa.
          </p>
        </div>
      </div>
    </footer>
  );
}
