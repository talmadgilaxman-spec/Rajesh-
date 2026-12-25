export type PageRoute =
  | 'home'
  | 'routine'
  | 'telehealth'
  | 'doctors'
  | 'services'
  | 'booking'
  | 'contact';

export type ConsultationType = 'in-clinic' | 'telehealth';

export type RoutinePeriod = 'morning' | 'afternoon' | 'evening';

export interface RoutineTask {
  id: string;
  period: RoutinePeriod;
  timeLabel: string;
  title: string;
  guidance: string;
}

export interface DailyProgressState {
  date: string;
  completedIds: string[];
  lastUpdated: string;
  streakDays: number;
  lastCompletedDate: string | null;
}

export interface Doctor {
  id: string;
  name: string;
  qualification: string;
  specialization: string;
  experienceYears: number;
  shortBio: string;
  fullBio: string;
  education: string[];
  focusAreas: string[];
  languages: string[];
  consultationDays: string;
  imageUrl: string;
}

export interface DentalService {
  id: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  duration: string;
  recommendedFrequency: string;
  steps: string[];
  aftercareTip: string;
  iconName: 'stethoscope' | 'sparkles' | 'shield' | 'smile' | 'heartPulse' | 'sun';
}

export interface Testimonial {
  id: string;
  patientName: string;
  treatment: string;
  quote: string;
  outcome: string;
}

export interface AppointmentFormValues {
  consultationType: ConsultationType;
  fullName: string;
  age: string;
  mobileNumber: string;
  email: string;
  doctorId: string;
  serviceId: string;
  preferredDate: string;
  preferredTime: string;
  problemDescription: string;
}

export interface AppointmentSummary extends AppointmentFormValues {
  referenceId: string;
  submittedAt: string;
  doctorName: string;
  serviceName: string;
}
