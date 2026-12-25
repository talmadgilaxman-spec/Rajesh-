import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/clinicData';

interface ContactFormState {
  name: string;
  contact: string;
  subject: string;
  message: string;
}

export const ContactSection: React.FC = () => {
  const [form, setForm] = useState<ContactFormState>({
    name: '',
    contact: '',
    subject: 'General Inquiry',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showDirectionsNote, setShowDirectionsNote] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof ContactFormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.contact.trim()) nextErrors.contact = 'Please enter an email or phone number.';
    if (!form.message.trim() || form.message.trim().length < 5) {
      nextErrors.message = 'Please enter your message.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  return (
    <section className="py-12 lg:py-16 bg-[#F8FAFC] min-h-[calc(100vh-4rem)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl space-y-3">
          <div className="text-xs font-medium text-[#0284C7]">
            Clinic Location &amp; Inquiries · Sample Contact Details
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2942]">
            Contact SmileCare Dental Clinic
          </h1>
          <p className="text-slate-600 text-base leading-relaxed">
            Have a question about dental treatments, insurance compatibility, or daily oral care?
            Send us a message or review our clinic location details below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Contact Info + Map Placeholder */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
              <h2 className="font-display text-xl font-bold text-[#0F2942]">
                Clinic Details &amp; Working Hours
              </h2>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#E0F2FE] flex items-center justify-center shrink-0 text-[#0284C7]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500">Clinic Address</div>
                    <div className="text-sm font-medium text-[#0F2942] mt-0.5">
                      {CONTACT_INFO.addressLine1}
                    </div>
                    <div className="text-sm text-slate-600">{CONTACT_INFO.addressLine2}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#D1FAE5] flex items-center justify-center shrink-0 text-[#059669]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500">Phone Number</div>
                    <div className="text-sm font-semibold text-[#0F2942] mt-0.5 tabular-nums">
                      {CONTACT_INFO.phone} (Sample Demo Line)
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#E0F2FE] flex items-center justify-center shrink-0 text-[#0284C7]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500">Email Address</div>
                    <div className="text-sm font-medium text-[#0F2942] mt-0.5">
                      {CONTACT_INFO.email}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-3 border-t border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center shrink-0 text-[#0F2942]">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-semibold text-slate-500 mb-2">Working Hours</div>
                    <div className="space-y-1.5">
                      {CONTACT_INFO.hours.map((item) => (
                        <div
                          key={item.day}
                          className="flex items-center justify-between text-sm gap-4"
                        >
                          <span className="font-medium text-[#0F2942]">{item.day}</span>
                          <span className="text-slate-600 tabular-nums">{item.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Integration Placeholder */}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
              <div className="relative h-64 bg-[#EAF4FB] overflow-hidden">
                {/* Clean architectural map grid illustration */}
                <svg
                  viewBox="0 0 600 280"
                  className="w-full h-full object-cover"
                  aria-label="Google Maps integration placeholder showing SmileCare Dental Clinic location"
                >
                  <rect width="600" height="280" fill="#EAF4FB" />
                  <rect x="40" y="20" width="130" height="80" rx="8" fill="#DCEEF9" />
                  <rect x="200" y="25" width="170" height="90" rx="8" fill="#E3F5EC" />
                  <rect x="410" y="20" width="150" height="85" rx="8" fill="#DCEEF9" />
                  <rect x="40" y="145" width="150" height="105" rx="8" fill="#E3F5EC" />
                  <rect x="225" y="150" width="150" height="100" rx="8" fill="#DCEEF9" />
                  <rect x="405" y="145" width="155" height="105" rx="8" fill="#DCEEF9" />

                  {/* Roads */}
                  <path d="M0 125 H600" stroke="#FFFFFF" strokeWidth="14" />
                  <path d="M0 265 H600" stroke="#FFFFFF" strokeWidth="10" />
                  <path d="M185 0 V280" stroke="#FFFFFF" strokeWidth="14" />
                  <path d="M390 0 V280" stroke="#FFFFFF" strokeWidth="12" />

                  {/* Street labels */}
                  <text x="230" y="129" fill="#64748B" fontSize="10" fontFamily="sans-serif">
                    Harborview Ave
                  </text>
                  <text
                    x="189"
                    y="75"
                    fill="#64748B"
                    fontSize="10"
                    fontFamily="sans-serif"
                    transform="rotate(90 189 75)"
                  >
                    8th Medical Plaza
                  </text>

                  {/* Clinic Pin */}
                  <g transform="translate(288, 92)">
                    <circle cx="0" cy="0" r="24" fill="#0284C7" fillOpacity="0.16" />
                    <path
                      d="M0 -24C-10 -24 -18 -16 -18 -6C-18 8 0 24 0 24C0 24 18 8 18 -6C18 -16 10 -24 0 -24Z"
                      fill="#0F2942"
                    />
                    <circle cx="0" cy="-6" r="6" fill="#10B981" />
                  </g>
                </svg>

                <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-xs border border-slate-200 rounded-xl px-4 py-3 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#0F2942] truncate">
                      Google Maps Integration Placeholder
                    </div>
                    <div className="text-xs text-slate-500 truncate">
                      {CONTACT_INFO.addressLine1}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowDirectionsNote((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F2942] text-white text-xs font-semibold hover:bg-[#173A5E] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    {showDirectionsNote ? 'Hide Info' : 'Directions'}
                  </button>
                </div>
              </div>

              {showDirectionsNote && (
                <div className="px-5 py-4 bg-[#F8FAFC] border-t border-slate-200 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <strong>Visitor Parking &amp; Transit (Sample Note):</strong> Validated patient
                  parking is available on Level P1 of Harborview Medical Plaza, with step-free
                  elevator access directly to Suite 310.
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#D1FAE5] text-[#059669] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0F2942]">
                  Message Received (Demo)
                </h2>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{form.name}</strong>. Your inquiry regarding{' '}
                  <strong>{form.subject}</strong> has been recorded in this demo preview.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', contact: '', subject: 'General Inquiry', message: '' });
                  }}
                  className="px-5 py-2.5 rounded-lg bg-[#0F2942] text-white text-sm font-semibold hover:bg-[#173A5E] transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#0F2942]">
                    Send Us a Message
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Ask a question about treatments, preparation, or clinic hours.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#0F2942] mb-1.5"
                  >
                    Full Name <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, name: e.target.value }));
                      if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder="Your full name"
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0284C7] ${
                      errors.name ? 'border-rose-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-info"
                    className="block text-sm font-medium text-[#0F2942] mb-1.5"
                  >
                    Email or Phone Number <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="contact-info"
                    type="text"
                    value={form.contact}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, contact: e.target.value }));
                      if (errors.contact) setErrors((p) => ({ ...p, contact: undefined }));
                    }}
                    placeholder="you@example.com or (555) 123-4567"
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0284C7] ${
                      errors.contact ? 'border-rose-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.contact && (
                    <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.contact}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-[#0F2942] mb-1.5"
                  >
                    Topic
                  </label>
                  <select
                    id="contact-subject"
                    value={form.subject}
                    onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Treatment Question">Treatment Question</option>
                    <option value="Daily Routine Guidance">Daily Routine Guidance</option>
                    <option value="Insurance & Billing Info">Insurance &amp; Billing Info</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#0F2942] mb-1.5"
                  >
                    Message <span className="text-rose-600">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, message: e.target.value }));
                      if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                    }}
                    placeholder="How can our dental team help you?"
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0284C7] ${
                      errors.message ? 'border-rose-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-lg bg-[#0F2942] text-white text-sm font-semibold hover:bg-[#173A5E] transition-colors"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
