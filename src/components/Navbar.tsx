import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageRoute } from '../types/clinic';
import { PWAInstallButton } from './PWAInstallButton';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_LINKS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'routine', label: 'Daily Routine' },
  { id: 'telehealth', label: 'Telehealth' },
  { id: 'doctors', label: 'Doctors' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

export const SmileCareMark: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="32" height="32" rx="8" fill="#0F2942" />
    <path
      d="M11.2 9.5C9.4 9.5 8 11 8 13.1C8 15.8 9.2 18.2 10.1 21.6C10.5 23 11.4 23.5 12.1 23.5C12.9 23.5 13.3 22.4 13.8 20.6C14.2 19.1 14.9 18.5 16 18.5C17.1 18.5 17.8 19.1 18.2 20.6C18.7 22.4 19.1 23.5 19.9 23.5C20.6 23.5 21.5 23 21.9 21.6C22.8 18.2 24 15.8 24 13.1C24 11 22.6 9.5 20.8 9.5C19.2 9.5 18 10.4 16 10.4C14 10.4 12.8 9.5 11.2 9.5Z"
      fill="#FFFFFF"
    />
    <path
      d="M12.5 13.5C13.6 14.7 15.1 15.2 16 15.2C16.9 15.2 18.4 14.7 19.5 13.5"
      stroke="#059669"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-lg py-1"
        >
          <SmileCareMark className="w-8 h-8 shrink-0" />
          <span className="font-display text-lg font-bold tracking-tight text-[#0F2942]">
            SmileCare
          </span>
        </button>

        {/* Zone 2: 5 concise single-line text links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const isActive = currentPage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-md ${
                  isActive
                    ? 'text-[#0F2942]'
                    : 'text-slate-600 hover:text-[#0F2942]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-[1px] h-0.5 rounded-full transition-opacity duration-200 ${
                    isActive ? 'bg-[#0284C7] opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('booking')}
            className={`px-4 py-2 text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0284C7] ${
              currentPage === 'booking'
                ? 'bg-[#0284C7] text-white'
                : 'bg-[#0F2942] text-white hover:bg-[#173A5E]'
            }`}
          >
            Book Appointment
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-[#0F2942] hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1">
          {NAV_LINKS.map((link) => {
            const isActive = currentPage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#E0F2FE]/60 text-[#0F2942] font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleNavClick('booking')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
              currentPage === 'booking'
                ? 'bg-[#0284C7] text-white'
                : 'bg-[#0F2942] text-white'
            }`}
          >
            Book Appointment
          </button>
          <div className="pt-2">
            <PWAInstallButton variant="subtle" />
          </div>
        </div>
      )}
    </header>
  );
};
