import React, { useState } from 'react';
import { Award, Calendar, CheckCircle2, Clock, GraduationCap, Languages, X } from 'lucide-react';
import { DOCTORS } from '../data/clinicData';
import { Doctor } from '../types/clinic';
import { ResilientImage } from './ResilientImage';

interface DoctorsSectionProps {
  onBookWithDoctor: (doctorId: string) => void;
  compact?: boolean;
}

export const DoctorsSection: React.FC<DoctorsSectionProps> = ({
  onBookWithDoctor,
  compact = false,
}) => {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  return (
    <section className={compact ? 'py-16 lg:py-20 bg-white' : 'py-12 lg:py-16 bg-[#F8FAFC] min-h-[calc(100vh-4rem)]'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl space-y-3 mb-10">
          <div className="text-xs font-medium text-[#0284C7]">
            Dental Specialists · Sample Dentist Profiles
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2942] [text-wrap:balance]">
            Meet Our Experienced Dental Team
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Our specialists combine calm chairside care with evidence-based techniques. Note:
            Doctor profiles shown below are sample demonstration profiles.
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {DOCTORS.map((doctor) => (
            <article
              key={doctor.id}
              className="group bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:border-[#7DD3FC]"
            >
              <div className="aspect-[3/4] max-h-[340px] w-full overflow-hidden bg-slate-100">
                <ResilientImage
                  src={doctor.imageUrl}
                  alt={`${doctor.name} — ${doctor.specialization}`}
                  fallbackLabel={doctor.name}
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div>
                    <div className="text-xs font-medium text-[#0284C7]">
                      {doctor.qualification} · {doctor.experienceYears} Years Experience
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#0F2942] mt-1">
                      {doctor.name}
                    </h3>
                    <p className="text-sm font-medium text-[#059669] mt-0.5">
                      {doctor.specialization}
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">{doctor.shortBio}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedDoctor(doctor)}
                    className="flex-1 py-2.5 px-3 rounded-lg border border-slate-300 text-sm font-semibold text-[#0F2942] hover:bg-slate-50 transition-colors whitespace-nowrap"
                  >
                    View Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => onBookWithDoctor(doctor.id)}
                    className="flex-1 py-2.5 px-3 rounded-lg bg-[#0F2942] text-white text-sm font-semibold hover:bg-[#173A5E] transition-colors whitespace-nowrap"
                  >
                    Book Appointment
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Doctor Profile Modal */}
      {selectedDoctor && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="doctor-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#091B2C]/55 backdrop-blur-xs"
          onClick={() => setSelectedDoctor(null)}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                  <ResilientImage
                    src={selectedDoctor.imageUrl}
                    alt={selectedDoctor.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-500">
                    Sample Dentist Profile · {selectedDoctor.qualification}
                  </div>
                  <h3
                    id="doctor-modal-title"
                    className="font-display text-2xl font-bold text-[#0F2942]"
                  >
                    {selectedDoctor.name}
                  </h3>
                  <p className="text-sm font-medium text-[#059669]">
                    {selectedDoctor.specialization}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedDoctor(null)}
                aria-label="Close profile modal"
                className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:text-[#0F2942] hover:bg-slate-50 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {selectedDoctor.fullBio}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-slate-100">
              <div className="flex items-center gap-3 text-sm">
                <Award className="w-4 h-4 text-[#0284C7] shrink-0" />
                <span className="text-slate-700">
                  <strong className="font-semibold text-[#0F2942]">
                    {selectedDoctor.experienceYears} Years
                  </strong>{' '}
                  Clinical Experience
                </span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Clock className="w-4 h-4 text-[#0284C7] shrink-0" />
                <span className="text-slate-700">{selectedDoctor.consultationDays}</span>
              </div>
              <div className="flex items-center gap-3 text-sm sm:col-span-2">
                <Languages className="w-4 h-4 text-[#0284C7] shrink-0" />
                <span className="text-slate-700">
                  Languages: {selectedDoctor.languages.join(', ')}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0F2942]">
                  <GraduationCap className="w-4 h-4 text-[#0284C7]" />
                  <span>Education & Credentials</span>
                </div>
                <ul className="space-y-2 text-sm text-slate-600">
                  {selectedDoctor.education.map((edu) => (
                    <li key={edu} className="leading-relaxed">
                      • {edu}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0F2942]">
                  <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                  <span>Clinical Focus Areas</span>
                </div>
                <ul className="space-y-2 text-sm text-slate-600">
                  {selectedDoctor.focusAreas.map((area) => (
                    <li key={area} className="leading-relaxed">
                      • {area}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedDoctor(null)}
                className="px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-[#0F2942] hover:bg-slate-50 transition-colors"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const docId = selectedDoctor.id;
                  setSelectedDoctor(null);
                  onBookWithDoctor(docId);
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F2942] text-white text-sm font-semibold hover:bg-[#173A5E] transition-colors"
              >
                <Calendar className="w-4 h-4" />
                Book with {selectedDoctor.name}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
