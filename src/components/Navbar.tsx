import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ASSETS, buildWhatsAppLink } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'why-us', label: 'Why EchoVibe' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Navbar({ onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const quickWhatsAppUrl = buildWhatsAppLink('Hello');

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FDF8F7]/95 backdrop-blur-sm border-b border-[#CDC5BD]">
      <div className="max-w-[1200px] mx-auto px-6 py-3.5 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark & single-line wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#161513] rounded-md"
        >
          <ResilientImage
            src={ASSETS.logo}
            alt="EchoVibe Media logo"
            fallbackLabel="EV"
            className="h-10 w-10 rounded-xl object-cover border border-[#CDC5BD] shrink-0"
          />
          <span className="font-headline text-[20px] font-bold tracking-tight text-[#1C1B1B] whitespace-nowrap shrink-0">
            EchoVibe Media
          </span>
        </a>

        {/* Zone 2: Clean single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.id);
              }}
              className="font-label text-[15px] font-semibold text-[#4B4640] hover:text-[#1C1B1B] underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#161513] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={quickWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#161513] text-white px-6 py-2.5 font-label text-[15px] font-semibold transition-transform duration-150 ease-out hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#161513] focus-visible:ring-offset-2"
          >
            Let&apos;s Talk
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#F1EDEC] text-[#1C1B1B] border border-[#CDC5BD] transition-colors duration-150 hover:bg-[#EAE1D8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#161513]"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="md:hidden border-t border-[#CDC5BD] bg-[#F7F3F2] px-6 py-4"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className="min-h-[44px] flex items-center font-label text-[15px] font-semibold text-[#1C1B1B] hover:text-[#4B4640] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 min-h-[44px] inline-flex items-center justify-center rounded-full bg-[#161513] text-white px-6 py-3 font-label text-[15px] font-semibold"
            >
              Let&apos;s Talk
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
