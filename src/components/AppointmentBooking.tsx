import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Info,
  Printer,
  User,
  Video,
} from 'lucide-react';
import { DENTAL_SERVICES, DOCTORS, TIME_SLOTS } from '../data/clinicData';
import { getLocalDateString } from '../hooks/useDailyRoutine';
import {
  AppointmentFormValues,
  AppointmentSummary,
  ConsultationType,
  PageRoute,
} from '../types/clinic';

interface AppointmentBookingProps {
  preselectedDoctorId?: string;
  preselectedServiceId?: string;
  preselectedConsultationType?: ConsultationType;
  onNavigate: (page: PageRoute) => void;
}

type FormErrors = Partial<Record<keyof AppointmentFormValues, string>>;

function getTomorrowString(): string {
  const dt = new Date();
  dt.setDate(dt.getDate() + 1);
  return getLocalDateString(dt);
}

function getDemoUnavailableSlots(dateStr: string, doctorId: string): Set<string> {
  // Deterministic demo slot availability so users see realistic open vs. booked slots
  const seed = (dateStr + doctorId)
    .split('')
    .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const unavailable = new Set<string>();
  unavailable.add(TIME_SLOTS[seed % TIME_SLOTS.length]);
  unavailable.add(TIME_SLOTS[(seed + 4) % TIME_SLOTS.length]);
  return unavailable;
}

export const AppointmentBooking: React.FC<AppointmentBookingProps> = ({
  preselectedDoctorId,
  preselectedServiceId,
  preselectedConsultationType,
  onNavigate,
}) => {
  const todayStr = useMemo(() => getLocalDateString(), []);

  const [values, setValues] = useState<AppointmentFormValues>({
    consultationType: preselectedConsultationType || 'in-clinic',
    fullName: '',
    age: '',
    mobileNumber: '',
    email: '',
    doctorId: preselectedDoctorId || DOCTORS[0].id,
    serviceId: preselectedServiceId || DENTAL_SERVICES[0].id,
    preferredDate: getTomorrowString(),
    preferredTime: '',
    problemDescription: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<AppointmentSummary | null>(null);

  useEffect(() => {
    if (preselectedDoctorId) {
      setValues((prev) => ({ ...prev, doctorId: preselectedDoctorId, preferredTime: '' }));
    }
  }, [preselectedDoctorId]);

  useEffect(() => {
    if (preselectedServiceId) {
      setValues((prev) => ({ ...prev, serviceId: preselectedServiceId }));
    }
  }, [preselectedServiceId]);

  useEffect(() => {
    if (preselectedConsultationType) {
      setValues((prev) => ({ ...prev, consultationType: preselectedConsultationType }));
    }
  }, [preselectedConsultationType]);

  const unavailableSlots = useMemo(
    () => getDemoUnavailableSlots(values.preferredDate, values.doctorId),
    [values.preferredDate, values.doctorId]
  );

  const updateField = <K extends keyof AppointmentFormValues>(
    field: K,
    val: AppointmentFormValues[K]
  ) => {
    setValues((prev) => ({
      ...prev,
      [field]: val,
      ...(field === 'preferredDate' || field === 'doctorId' ? { preferredTime: '' } : {}),
    }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter the patient full name.';
    }

    const ageNum = Number(values.age);
    if (!values.age.trim() || Number.isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
      nextErrors.age = 'Please enter a valid age between 1 and 120.';
    }

    const phoneDigits = values.mobileNumber.replace(/\D/g, '');
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      nextErrors.mobileNumber = 'Please enter a valid mobile number (7–15 digits).';
    }

    if (values.email.trim()) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(values.email.trim())) {
        nextErrors.email = 'Please enter a valid email address or leave it blank.';
      }
    }

    if (!values.preferredDate || values.preferredDate < todayStr) {
      nextErrors.preferredDate = 'Please select today or a future date.';
    }

    if (!values.preferredTime) {
      nextErrors.preferredTime = 'Please select an available appointment time slot.';
    }

    if (!values.problemDescription.trim() || values.problemDescription.trim().length < 5) {
      nextErrors.problemDescription =
        'Please briefly describe your dental concern or reason for visit.';
    }

    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const selectedDoctor =
      values.doctorId === 'any'
        ? { name: 'Any Available SmileCare Specialist' }
        : DOCTORS.find((d) => d.id === values.doctorId) || DOCTORS[0];

    const selectedService =
      DENTAL_SERVICES.find((s) => s.id === values.serviceId) || DENTAL_SERVICES[0];

    const refNum = Math.floor(100000 + Math.random() * 900000);

    setSubmittedSummary({
      ...values,
      referenceId: `DEMO-${refNum}`,
      submittedAt: new Date().toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      doctorName: selectedDoctor.name,
      serviceName: selectedService.title,
    });
  };

  const handleResetForm = () => {
    setSubmittedSummary(null);
    setErrors({});
    setValues({
      consultationType: preselectedConsultationType || 'in-clinic',
      fullName: '',
      age: '',
      mobileNumber: '',
      email: '',
      doctorId: DOCTORS[0].id,
      serviceId: DENTAL_SERVICES[0].id,
      preferredDate: getTomorrowString(),
      preferredTime: '',
      problemDescription: '',
    });
  };

  if (submittedSummary) {
    return (
      <section className="py-12 lg:py-16 bg-[#F8FAFC] min-h-[calc(100vh-4rem)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-6 border-b border-slate-200">
              <div className="w-12 h-12 rounded-xl bg-[#D1FAE5] text-[#059669] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <div className="font-mono text-xs font-semibold text-[#0284C7] tabular-nums">
                  Demo Request Reference · {submittedSummary.referenceId}
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942] mt-1">
                  Demo Appointment Request Submitted
                </h1>
              </div>
            </div>

            <div className="rounded-xl bg-[#E0F2FE]/50 border border-[#BAE6FD] p-4 flex items-start gap-3">
              <Info className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-[#0F2942] leading-relaxed">
                <strong>Demo Booking Notice:</strong> This website is running in demonstration mode
                without a connected clinic scheduling backend. Your request details are summarized
                below for preview purposes and do not represent a live medical booking.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-lg font-bold text-[#0F2942]">
                Appointment Details Summary
              </h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl border border-slate-200 p-5 bg-[#F8FAFC]">
                <div>
                  <dt className="text-xs text-slate-500">Consultation Format</dt>
                  <dd className="text-sm font-semibold text-[#0284C7] mt-0.5 flex items-center gap-1.5">
                    {submittedSummary.consultationType === 'telehealth' ? (
                      <>
                        <Video className="w-4 h-4 shrink-0" />
                        <span>Telehealth Video Consultation</span>
                      </>
                    ) : (
                      <>
                        <Building2 className="w-4 h-4 shrink-0" />
                        <span>In-Clinic Visit</span>
                      </>
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Patient Name</dt>
                  <dd className="text-sm font-semibold text-[#0F2942] mt-0.5">
                    {submittedSummary.fullName} (Age {submittedSummary.age})
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Mobile Number</dt>
                  <dd className="text-sm font-semibold text-[#0F2942] mt-0.5 tabular-nums">
                    {submittedSummary.mobileNumber}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Selected Dentist</dt>
                  <dd className="text-sm font-semibold text-[#0F2942] mt-0.5">
                    {submittedSummary.doctorName}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Dental Service</dt>
                  <dd className="text-sm font-semibold text-[#0F2942] mt-0.5">
                    {submittedSummary.serviceName}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Preferred Date</dt>
                  <dd className="font-mono text-sm font-semibold text-[#0284C7] mt-0.5 tabular-nums">
                    {submittedSummary.preferredDate}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Preferred Time Slot</dt>
                  <dd className="font-mono text-sm font-semibold text-[#0284C7] mt-0.5 tabular-nums">
                    {submittedSummary.preferredTime}
                  </dd>
                </div>
                {submittedSummary.email && (
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-slate-500">Email Address</dt>
                    <dd className="text-sm font-medium text-[#0F2942] mt-0.5">
                      {submittedSummary.email}
                    </dd>
                  </div>
                )}
                <div className="sm:col-span-2 pt-2 border-t border-slate-200">
                  <dt className="text-xs text-slate-500">Dental Concern Described</dt>
                  <dd className="text-sm text-slate-700 mt-1 leading-relaxed">
                    {submittedSummary.problemDescription}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-[#0F2942] hover:bg-slate-50 transition-colors"
                >
                  <Printer className="w-4 h-4" />
                  Print Summary
                </button>
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-[#0F2942] hover:bg-slate-50 transition-colors"
                >
                  Book Another Visit
                </button>
              </div>
              {submittedSummary.consultationType === 'telehealth' ? (
                <button
                  type="button"
                  onClick={() => onNavigate('telehealth')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0284C7] text-white text-sm font-semibold hover:bg-[#0369A1] transition-colors"
                >
                  <Video className="w-4 h-4" />
                  Launch Virtual Waiting Room Demo
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate('routine')}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#0F2942] text-white text-sm font-semibold hover:bg-[#173A5E] transition-colors"
                >
                  Open Daily Routine Dashboard
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 lg:py-16 bg-[#F8FAFC] min-h-[calc(100vh-4rem)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-10">
          <div className="text-xs font-medium text-[#0284C7]">
            Patient Scheduling · Demo Booking Preview
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2942] [text-wrap:balance]">
            Book Your Dental Appointment
          </h1>
          <p className="text-slate-600 text-base leading-relaxed">
            Choose your preferred specialist, service, date, and open time slot. Submissions generate
            a local demonstration summary without transmitting to a live clinic server.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Booking Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6"
          >
            {/* Consultation Format Toggle */}
            <div className="space-y-3 pb-5 border-b border-slate-100">
              <span className="block text-sm font-semibold text-[#0F2942]">
                Choose Consultation Format
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => updateField('consultationType', 'in-clinic')}
                  className={`flex items-start gap-3 p-4 rounded-xl border text-left transition-colors ${
                    values.consultationType === 'in-clinic'
                      ? 'border-[#0F2942] bg-[#F8FAFC]'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                      values.consultationType === 'in-clinic'
                        ? 'bg-[#0F2942] text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#0F2942]">In-Clinic Visit</div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Full dental exam, cleaning, X-rays, or in-person procedure.
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => updateField('consultationType', 'telehealth')}
                  className={`flex items-start gap-3 p-4 rounded-xl border text-left transition-colors ${
                    values.consultationType === 'telehealth'
                      ? 'border-[#0284C7] bg-[#E0F2FE]/35'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                      values.consultationType === 'telehealth'
                        ? 'bg-[#0284C7] text-white'
                        : 'bg-[#E0F2FE] text-[#0284C7]'
                    }`}
                  >
                    <Video className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#0F2942]">
                      Telehealth Video Consultation
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Virtual triage, aligner check-in, or post-care review from home.
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Patient Information */}
            <div className="space-y-4">
              <h2 className="font-display text-lg font-bold text-[#0F2942] flex items-center gap-2">
                <User className="w-5 h-5 text-[#0284C7]" />
                Patient Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-8">
                  <label
                    htmlFor="booking-fullname"
                    className="block text-sm font-medium text-[#0F2942] mb-1.5"
                  >
                    Patient Full Name <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="booking-fullname"
                    type="text"
                    value={values.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="e.g. Jordan Miller"
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#0F2942] bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7] ${
                      errors.fullName ? 'border-rose-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-4">
                  <label
                    htmlFor="booking-age"
                    className="block text-sm font-medium text-[#0F2942] mb-1.5"
                  >
                    Age <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="booking-age"
                    type="number"
                    min={1}
                    max={120}
                    value={values.age}
                    onChange={(e) => updateField('age', e.target.value)}
                    placeholder="e.g. 32"
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#0F2942] bg-white tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0284C7] ${
                      errors.age ? 'border-rose-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.age && (
                    <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.age}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-6">
                  <label
                    htmlFor="booking-mobile"
                    className="block text-sm font-medium text-[#0F2942] mb-1.5"
                  >
                    Mobile Number <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="booking-mobile"
                    type="tel"
                    value={values.mobileNumber}
                    onChange={(e) => updateField('mobileNumber', e.target.value)}
                    placeholder="(555) 390-4821"
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#0F2942] bg-white tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0284C7] ${
                      errors.mobileNumber ? 'border-rose-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.mobileNumber && (
                    <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.mobileNumber}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-6">
                  <label
                    htmlFor="booking-email"
                    className="block text-sm font-medium text-[#0F2942] mb-1.5"
                  >
                    Email Address <span className="text-slate-400 font-normal">(optional)</span>
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="jordan@example.com"
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#0F2942] bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7] ${
                      errors.email ? 'border-rose-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Visit Details */}
            <div className="pt-4 border-t border-slate-100 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#0F2942] flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#0284C7]" />
                Dentist &amp; Treatment Selection
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-doctor"
                    className="block text-sm font-medium text-[#0F2942] mb-1.5"
                  >
                    Select Dentist
                  </label>
                  <select
                    id="booking-doctor"
                    value={values.doctorId}
                    onChange={(e) => updateField('doctorId', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                  >
                    {DOCTORS.map((doc) => (
                      <option key={doc.id} value={doc.id}>
                        {doc.name} — {doc.specialization}
                      </option>
                    ))}
                    <option value="any">Any Available Specialist</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-sm font-medium text-[#0F2942] mb-1.5"
                  >
                    Select Dental Service
                  </label>
                  <select
                    id="booking-service"
                    value={values.serviceId}
                    onChange={(e) => updateField('serviceId', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#0F2942] bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                  >
                    {DENTAL_SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.id}>
                        {svc.title} ({svc.duration})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-sm font-medium text-[#0F2942] mb-1.5"
                  >
                    Preferred Appointment Date <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={todayStr}
                    value={values.preferredDate}
                    onChange={(e) => updateField('preferredDate', e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#0F2942] bg-white tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0284C7] ${
                      errors.preferredDate ? 'border-rose-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.preferredDate && (
                    <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.preferredDate}
                    </p>
                  )}
                </div>
              </div>

              {/* Time Slots */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-[#0F2942]">
                    Preferred Appointment Time <span className="text-rose-600">*</span>
                  </span>
                  <span className="text-xs text-slate-500">
                    Grayed slots show demo unavailable times
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                  {TIME_SLOTS.map((slot) => {
                    const isUnavailable = unavailableSlots.has(slot);
                    const isSelected = values.preferredTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={isUnavailable}
                        onClick={() => updateField('preferredTime', slot)}
                        className={`py-2.5 px-2 rounded-lg border font-mono text-xs font-medium tabular-nums transition-colors ${
                          isUnavailable
                            ? 'bg-slate-100 border-slate-200 text-slate-400 line-through cursor-not-allowed'
                            : isSelected
                            ? 'bg-[#0F2942] border-[#0F2942] text-white'
                            : 'bg-white border-slate-300 text-[#0F2942] hover:border-[#0284C7] hover:bg-[#E0F2FE]/40'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
                {errors.preferredTime && (
                  <p className="mt-2 text-xs text-rose-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.preferredTime}
                  </p>
                )}
              </div>

              {/* Problem Description */}
              <div>
                <label
                  htmlFor="booking-problem"
                  className="block text-sm font-medium text-[#0F2942] mb-1.5"
                >
                  Describe Your Dental Problem <span className="text-rose-600">*</span>
                </label>
                <textarea
                  id="booking-problem"
                  rows={3}
                  value={values.problemDescription}
                  onChange={(e) => updateField('problemDescription', e.target.value)}
                  placeholder="Share any tooth sensitivity, discomfort, cosmetic goals, or if this is a routine 6-month checkup..."
                  className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#0F2942] bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7] ${
                    errors.problemDescription ? 'border-rose-500' : 'border-slate-300'
                  }`}
                />
                {errors.problemDescription && (
                  <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.problemDescription}
                  </p>
                )}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-slate-500 max-w-md">
                Demo booking mode: submitting previews an appointment summary without connecting to
                a live medical scheduling system.
              </p>
              <button
                type="submit"
                className="px-6 py-3 rounded-lg bg-[#0F2942] text-white text-sm font-semibold hover:bg-[#173A5E] transition-colors whitespace-nowrap shrink-0"
              >
                Confirm Appointment
              </button>
            </div>
          </form>

          {/* Helpful Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
              <h3 className="font-display text-lg font-bold text-[#0F2942]">
                {values.consultationType === 'telehealth'
                  ? 'Telehealth Visit Checklist'
                  : 'Your Visit Checklist'}
              </h3>
              {values.consultationType === 'telehealth' ? (
                <ul className="space-y-3 text-sm text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                    <span>Enter the virtual waiting room 5 minutes before your scheduled slot.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Video className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                    <span>Sit in a well-lit area and test your microphone and camera ahead of time.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                    <span>
                      Want to see how the virtual lobby works right now? Try our interactive
                      waiting room preview below.
                    </span>
                  </li>
                </ul>
              ) : (
                <ul className="space-y-3 text-sm text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                    <span>Please arrive 10 minutes early for your initial digital check-in.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                    <span>Bring any recent dental X-rays from the past 12 months if available.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                    <span>
                      Every treatment plan includes clear transparent pricing before any procedure
                      begins.
                    </span>
                  </li>
                </ul>
              )}
              {values.consultationType === 'telehealth' && (
                <button
                  type="button"
                  onClick={() => onNavigate('telehealth')}
                  className="w-full py-2.5 px-4 rounded-lg bg-[#0284C7] text-white text-sm font-semibold hover:bg-[#0369A1] transition-colors"
                >
                  Preview Virtual Waiting Room
                </button>
              )}
            </div>

            <div className="bg-[#E0F2FE]/45 rounded-2xl border border-[#BAE6FD] p-6 space-y-3">
              <h3 className="font-display text-base font-bold text-[#0F2942]">
                Preparing Before Your Visit?
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Track your morning and evening brushing and flossing habits in our Daily Routine
                Dashboard ahead of your checkup.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('routine')}
                className="w-full py-2.5 px-4 rounded-lg bg-white border border-[#7DD3FC] text-sm font-semibold text-[#0F2942] hover:bg-[#E0F2FE] transition-colors"
              >
                Explore Daily Routine
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
