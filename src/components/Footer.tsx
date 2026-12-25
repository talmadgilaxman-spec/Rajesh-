import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/clinicData';
import { PageRoute } from '../types/clinic';
import { SmileCareMark } from './Navbar';
import { PWAInstallButton } from './PWAInstallButton';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleSocialClick = (platform: string) => {
    onNavigate('contact');
    const announcement = document.getElementById('footer-social-note');
    if (announcement) {
      announcement.textContent = `Demo ${platform} link — redirected to SmileCare Contact details.`;
    }
  };

  return (
    <footer className="bg-[#0F2942] text-slate-200 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-slate-700/70">
          {/* Brand & Summary */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <SmileCareMark className="w-8 h-8" />
              <span className="font-display text-lg font-bold tracking-tight text-white">
                SmileCare Dental Clinic
              </span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Thoughtful preventive, restorative, and orthodontic dental care designed around
              patient comfort and daily oral wellness.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => handleSocialClick('Instagram')}
                aria-label="SmileCare Instagram (Demo)"
                className="w-9 h-9 rounded-lg border border-slate-600/80 flex items-center justify-center text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => handleSocialClick('Facebook')}
                aria-label="SmileCare Facebook (Demo)"
                className="w-9 h-9 rounded-lg border border-slate-600/80 flex items-center justify-center text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => handleSocialClick('LinkedIn')}
                aria-label="SmileCare LinkedIn (Demo)"
                className="w-9 h-9 rounded-lg border border-slate-600/80 flex items-center justify-center text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </button>
            </div>
            <div className="pt-1">
              <PWAInstallButton variant="footer" />
            </div>
            <p id="footer-social-note" className="text-xs text-slate-400" aria-live="polite" />
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: 'home' as PageRoute, label: 'Home' },
                { id: 'routine' as PageRoute, label: 'Daily Routine Dashboard' },
                { id: 'telehealth' as PageRoute, label: 'Telehealth Consultation' },
                { id: 'doctors' as PageRoute, label: 'Our Dentists' },
                { id: 'services' as PageRoute, label: 'Dental Services' },
                { id: 'booking' as PageRoute, label: 'Book Appointment' },
                { id: 'contact' as PageRoute, label: 'Contact & Location' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-slate-300 hover:text-white transition-colors text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Clinic Contact (Sample)
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#7DD3FC] shrink-0 mt-0.5" />
                <span>
                  {CONTACT_INFO.addressLine1}
                  <br />
                  {CONTACT_INFO.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#7DD3FC] shrink-0" />
                <span className="tabular-nums">{CONTACT_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#7DD3FC] shrink-0" />
                <span>{CONTACT_INFO.email}</span>
              </li>
            </ul>
          </div>

          {/* Working Hours */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">Clinic Hours</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {CONTACT_INFO.hours.map((row) => (
                <li key={row.day} className="flex flex-col">
                  <span className="text-white font-medium">{row.day}</span>
                  <span className="text-slate-400 tabular-nums">{row.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} SmileCare Dental Clinic. Sample healthcare showcase website.
          </p>
          <p>
            Daily routine progress is stored locally in your browser. Appointments and doctor
            profiles shown are demo examples.
          </p>
        </div>
      </div>
    </footer>
  );
};
