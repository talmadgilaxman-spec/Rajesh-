import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  HeartPulse,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  Sun,
  X,
} from 'lucide-react';
import { DENTAL_SERVICES } from '../data/clinicData';
import { DentalService } from '../types/clinic';

interface ServicesSectionProps {
  onBookService: (serviceId: string) => void;
  compact?: boolean;
}

function renderServiceIcon(iconName: DentalService['iconName']) {
  const iconClass = 'w-5 h-5 text-[#0284C7]';
  switch (iconName) {
    case 'stethoscope':
      return <Stethoscope className={iconClass} />;
    case 'sparkles':
      return <Sparkles className={iconClass} />;
    case 'shield':
      return <ShieldCheck className={iconClass} />;
    case 'smile':
      return <Smile className={iconClass} />;
    case 'heartPulse':
      return <HeartPulse className={iconClass} />;
    case 'sun':
      return <Sun className={iconClass} />;
  }
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onBookService,
  compact = false,
}) => {
  const [selectedService, setSelectedService] = useState<DentalService | null>(null);

  return (
    <section
      className={
        compact ? 'py-16 lg:py-20 bg-[#F8FAFC]' : 'py-12 lg:py-16 bg-[#F8FAFC] min-h-[calc(100vh-4rem)]'
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-10">
          <div className="text-xs font-medium text-[#0284C7]">
            Preventive &amp; Restorative Treatments
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2942] [text-wrap:balance]">
            Comprehensive Dental Services
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            From routine checkups and gentle cleanings to orthodontics and enamel-safe whitening,
            every visit is explained clearly before treatment begins.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DENTAL_SERVICES.map((service, index) => (
            <article
              key={service.id}
              className="group bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between gap-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#7DD3FC]"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-[#E0F2FE] flex items-center justify-center">
                    {renderServiceIcon(service.iconName)}
                  </div>
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    0{index + 1}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-lg font-bold text-[#0F2942]">
                    {service.title}
                  </h3>
                  <div className="text-xs text-slate-500 mt-1 tabular-nums">
                    {service.duration} · {service.recommendedFrequency}
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {service.shortDescription}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedService(service)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0F2942] transition-colors"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onBookService(service.id)}
                  className="text-xs font-semibold text-[#0F2942] hover:text-[#0284C7] transition-colors"
                >
                  Book Visit
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#091B2C]/55 backdrop-blur-xs"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#E0F2FE] flex items-center justify-center shrink-0">
                  {renderServiceIcon(selectedService.iconName)}
                </div>
                <div>
                  <h3
                    id="service-modal-title"
                    className="font-display text-2xl font-bold text-[#0F2942]"
                  >
                    {selectedService.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mt-1 tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-[#0284C7]" />
                    <span>{selectedService.duration}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedService.recommendedFrequency}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:text-[#0F2942] hover:bg-slate-50 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {selectedService.detailedDescription}
            </p>

            <div className="space-y-3">
              <h4 className="font-display text-sm font-semibold text-[#0F2942]">
                What Happens During Your Visit
              </h4>
              <ul className="space-y-2.5">
                {selectedService.steps.map((step) => (
                  <li key={step} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-[#D1FAE5]/45 border border-[#A7F3D0] p-4 space-y-1">
              <div className="text-xs font-semibold text-[#059669]">Aftercare Guidance</div>
              <p className="text-xs sm:text-sm text-[#065F46] leading-relaxed">
                {selectedService.aftercareTip}
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-[#0F2942] hover:bg-slate-50 transition-colors"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const serviceId = selectedService.id;
                  setSelectedService(null);
                  onBookService(serviceId);
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F2942] text-white text-sm font-semibold hover:bg-[#173A5E] transition-colors"
              >
                <Calendar className="w-4 h-4" />
                Book {selectedService.title}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
