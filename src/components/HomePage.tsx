import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  HeartHandshake,
  ScanLine,
  ShieldCheck,
  Video,
} from 'lucide-react';
import { CLINIC_IMAGES, TESTIMONIALS } from '../data/clinicData';
import { PageRoute } from '../types/clinic';
import { DoctorsSection } from './DoctorsSection';
import { PWAInstallButton } from './PWAInstallButton';
import { ResilientImage } from './ResilientImage';
import { ServicesSection } from './ServicesSection';

interface HomePageProps {
  routineStats: {
    totalCount: number;
    completedCount: number;
    remainingCount: number;
    percentage: number;
  };
  onNavigate: (page: PageRoute) => void;
  onBookWithDoctor: (doctorId: string) => void;
  onBookService: (serviceId: string) => void;
  onBookTelehealth: () => void;
}

const WHY_CHOOSE_ITEMS = [
  {
    icon: <ShieldCheck className="w-5 h-5 text-[#0284C7]" />,
    title: 'Preventive-First Philosophy',
    description:
      'We focus on preserving natural tooth enamel through early detection and personalized home hygiene routines.',
  },
  {
    icon: <ScanLine className="w-5 h-5 text-[#059669]" />,
    title: 'Low-Dose Digital Diagnostics',
    description:
      'Optical 3D intraoral scanning and high-definition imaging replace uncomfortable traditional molds.',
  },
  {
    icon: <HeartHandshake className="w-5 h-5 text-[#0284C7]" />,
    title: 'Calm, Unhurried Appointments',
    description:
      'Every step is explained plainly before we begin, with gentle numbing protocols for sensitive patients.',
  },
  {
    icon: <ClipboardCheck className="w-5 h-5 text-[#059669]" />,
    title: 'Transparent Treatment Roadmaps',
    description:
      'Clear phased care options and written estimates so you always stay in control of your dental health.',
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  routineStats,
  onNavigate,
  onBookWithDoctor,
  onBookService,
  onBookTelehealth,
}) => {
  return (
    <div>
      {/* 1. Hero Section */}
      <section className="bg-white pt-10 pb-14 lg:pt-14 lg:pb-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="text-xs sm:text-sm font-medium text-[#0284C7]">
                SmileCare Dental Clinic · Preventive, Restorative &amp; Orthodontic Care
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#0F2942] leading-[1.08] [text-wrap:balance]">
                Your Smile, Our Priority.
              </h1>

              <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl">
                Complete Dental Care for a Healthy and Beautiful Smile.
              </p>

              <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-xl">
                Combining gentle specialist dentistry with an interactive daily oral hygiene tracker
                so your smile stays strong every single day of the year.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('booking')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0F2942] text-white text-sm sm:text-base font-semibold hover:bg-[#173A5E] transition-colors whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4" />
                  Book Appointment
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('routine')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#E0F2FE] text-[#0F2942] text-sm sm:text-base font-semibold hover:bg-[#BAE6FD] transition-colors whitespace-nowrap"
                >
                  Explore Daily Routine
                  <ArrowRight className="w-4 h-4" />
                </button>
                <PWAInstallButton variant="subtle" />
              </div>
            </div>

            {/* Right Hero Photography */}
            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <ResilientImage
                  src={CLINIC_IMAGES.heroClinic}
                  alt="Modern sunlit SmileCare Dental Clinic treatment suite"
                  fallbackLabel="SmileCare Dental Clinic Suite"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Below-Hero 4-Column Clinic Highlights Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 rounded-2xl overflow-hidden border border-slate-200">
            <div className="bg-white p-5 sm:p-6">
              <div className="font-mono text-lg font-bold text-[#0F2942] tabular-nums">
                6 Core Services
              </div>
              <div className="text-xs sm:text-sm text-slate-600 mt-1">
                Checkups, cleanings, fillings, braces, root canals &amp; whitening
              </div>
            </div>
            <div className="bg-white p-5 sm:p-6">
              <div className="font-mono text-lg font-bold text-[#0284C7] tabular-nums">
                13 Daily Habits
              </div>
              <div className="text-xs sm:text-sm text-slate-600 mt-1">
                Interactive morning, afternoon &amp; evening care tracker
              </div>
            </div>
            <div className="bg-white p-5 sm:p-6">
              <div className="font-mono text-lg font-bold text-[#059669] tabular-nums">
                10–15 Yrs Exp.
              </div>
              <div className="text-xs sm:text-sm text-slate-600 mt-1">
                Sample multi-specialty dental team profiles
              </div>
            </div>
            <div className="bg-white p-5 sm:p-6">
              <div className="font-mono text-lg font-bold text-[#0F2942] tabular-nums">
                Mon – Sat
              </div>
              <div className="text-xs sm:text-sm text-slate-600 mt-1">
                Flexible morning, afternoon &amp; weekend consultations
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Daily Routine Live Spotlight */}
      <section className="py-14 bg-[#E0F2FE]/35 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="text-xs font-semibold text-[#059669]">
                Interactive Patient Tool · Saved Locally
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942]">
                Your Daily Dental Care Routine Tracker
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Great oral health happens in the 13 small moments between clinic visits—from your
                6:45 AM brush and tongue clean to rinsing after meals and flossing at 9:05 PM.
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#F8FAFC] rounded-xl border border-slate-200 p-5 space-y-4">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-semibold text-[#0F2942]">
                  Today&apos;s Checklist Progress
                </span>
                <span className="font-mono text-2xl font-bold text-[#0284C7] tabular-nums">
                  {routineStats.percentage}%
                </span>
              </div>

              <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                <motion.div
                  className="h-full w-full origin-left bg-gradient-to-r from-[#0284C7] to-[#059669]"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: routineStats.percentage / 100 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>

              <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums">
                <span>
                  {routineStats.completedCount} of {routineStats.totalCount} habits completed
                </span>
                <span>{routineStats.remainingCount} remaining</span>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('routine')}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#0F2942] text-white text-sm font-semibold hover:bg-[#173A5E] transition-colors"
              >
                Open Daily Routine Dashboard
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Telehealth Consultation & Virtual Waiting Room Highlight */}
      <section className="py-14 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs font-semibold text-[#0284C7]">
                Virtual Dental Consultations · Interactive Waiting Room &amp; Video UI Demo
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942] [text-wrap:balance]">
                Connect With a SmileCare Dentist From Home
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Need quick guidance on tooth sensitivity, clear aligner tracking, or post-care
                recovery? Preview our virtual check-in lobby, waiting room simulation, and
                consultation video suite before scheduling a virtual visit.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('telehealth')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0284C7] text-white text-sm font-semibold hover:bg-[#0369A1] transition-colors whitespace-nowrap"
                >
                  <Video className="w-4 h-4" />
                  Launch Telehealth Waiting Room
                </button>
                <button
                  type="button"
                  onClick={onBookTelehealth}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-300 bg-white text-[#0F2942] text-sm font-semibold hover:bg-slate-50 transition-colors whitespace-nowrap"
                >
                  Book Video Consultation
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#091B2C] rounded-xl border border-slate-800 p-5 text-white space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-300 border-b border-slate-700/80 pb-3">
                <span className="font-semibold text-white">Telehealth Suite Preview</span>
                <span className="font-mono text-[#7DD3FC]">UI Simulation</span>
              </div>
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-xl overflow-hidden border border-slate-700 shrink-0">
                  <ResilientImage
                    src={CLINIC_IMAGES.doctorSarah}
                    alt="Dr. Sarah Jenkins Telehealth preview"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-sm font-bold text-white truncate">
                    Dr. Sarah Jenkins · DDS, FAGD
                  </div>
                  <div className="text-xs text-slate-300 mt-0.5">
                    Device Check · Waiting Queue · In-Call Chat
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1 text-center text-xs text-slate-300">
                <div className="rounded-lg bg-white/5 border border-white/10 py-2 px-2">
                  Camera &amp; Mic
                </div>
                <div className="rounded-lg bg-white/5 border border-white/10 py-2 px-2">
                  Waiting Queue
                </div>
                <div className="rounded-lg bg-white/5 border border-white/10 py-2 px-2">
                  Video Call UI
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Dental Services Highlights */}
      <ServicesSection onBookService={onBookService} compact />

      {/* 4. Why Choose Us */}
      <section className="py-16 lg:py-20 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5">
              <div className="h-full min-h-[300px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <ResilientImage
                  src={CLINIC_IMAGES.hygieneCare}
                  alt="Clean preventive dental care instruments and bright clinical studio"
                  fallbackLabel="Preventive Dental Care Studio"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center space-y-8">
              <div className="space-y-3">
                <div className="text-xs font-medium text-[#0284C7]">Why Choose SmileCare</div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2942] [text-wrap:balance]">
                  Built Around Comfort, Clarity, and Long-Term Enamel Health
                </h2>
                <p className="text-slate-600 text-base leading-relaxed">
                  We pair modern clinical precision with calm hospitality so routine checkups and
                  specialized treatments feel predictable and stress-free.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {WHY_CHOOSE_ITEMS.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200 p-5 space-y-2.5 bg-[#F8FAFC]/60"
                  >
                    <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center">
                      {item.icon}
                    </div>
                    <h3 className="font-display text-base font-bold text-[#0F2942]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Doctors Section */}
      <DoctorsSection onBookWithDoctor={onBookWithDoctor} compact />

      {/* 6. Patient Testimonials (Sample / Demo Reviews) */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-medium text-[#0284C7]">
              Patient Stories · Sample Demo Reviews
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2942]">
              Experiences From Our Dental Care Community
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Sample patient feedback illustrating how consistent clinical visits and daily care
              routines work together.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="text-xs font-medium text-[#059669] flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{item.outcome}</span>
                  </div>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <footer className="pt-4 border-t border-slate-100">
                  <div className="font-display text-sm font-bold text-[#0F2942]">
                    {item.patientName}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {item.treatment} · Sample Review
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Bottom CTA Section */}
      <section className="py-14 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#0F2942] text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-2.5 max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                Ready for Your Next Preventive Checkup?
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Select a dentist, pick a convenient time slot, or start tracking your 13 daily
                dental care habits today.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('booking')}
                className="px-6 py-3 rounded-xl bg-white text-[#0F2942] text-sm font-semibold hover:bg-[#E0F2FE] transition-colors whitespace-nowrap"
              >
                Book Appointment
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-6 py-3 rounded-xl border border-slate-500 text-white text-sm font-semibold hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                Contact Clinic
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
