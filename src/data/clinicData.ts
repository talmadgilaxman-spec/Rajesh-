import { DentalService, Doctor, RoutineTask, Testimonial } from '../types/clinic';

export const CLINIC_IMAGES = {
  heroClinic: '/src/assets/images/hero_dental_clinic_1795743954558.jpg',
  hygieneCare: '/src/assets/images/clinic_hygiene_care_1795743955321.jpg',
  doctorSarah: '/src/assets/images/doctor_elena_vance_1795743955146.jpg',
  doctorMichael: '/src/assets/images/doctor_marcus_chen_1795743954737.jpg',
  doctorClaire: '/src/assets/images/doctor_priya_kapoor_1795743955103.jpg',
};

export const ROUTINE_TASKS: RoutineTask[] = [
  // Morning Routine
  {
    id: 'morning-wake-up',
    period: 'morning',
    timeLabel: '6:30 AM',
    title: 'Wake up',
    guidance: 'Start your morning refreshed before beginning oral hygiene.',
  },
  {
    id: 'morning-brush',
    period: 'morning',
    timeLabel: '6:45 AM',
    title: 'Brush teeth for 2 minutes',
    guidance: 'Use a soft-bristled brush at a 45-degree angle with fluoride toothpaste.',
  },
  {
    id: 'morning-tongue',
    period: 'morning',
    timeLabel: '6:50 AM',
    title: 'Clean your tongue',
    guidance: 'Gently sweep from back to front with a tongue scraper to remove bacteria.',
  },
  {
    id: 'morning-breakfast',
    period: 'morning',
    timeLabel: '7:15 AM',
    title: 'Healthy breakfast',
    guidance: 'Include calcium-rich foods and fiber while limiting refined morning sugars.',
  },
  {
    id: 'morning-rinse',
    period: 'morning',
    timeLabel: 'After breakfast',
    title: 'Rinse your mouth with water',
    guidance: 'Swish plain water for 20 seconds to neutralize meal acids and clear debris.',
  },
  // Afternoon Routine
  {
    id: 'afternoon-lunch',
    period: 'afternoon',
    timeLabel: '1:00 PM',
    title: 'Healthy lunch',
    guidance: 'Choose balanced proteins and crisp vegetables that naturally support saliva flow.',
  },
  {
    id: 'afternoon-rinse',
    period: 'afternoon',
    timeLabel: 'After lunch',
    title: 'Rinse your mouth with water',
    guidance: 'Protect enamel between brushings by rinsing thoroughly with clean water.',
  },
  {
    id: 'afternoon-hydrate',
    period: 'afternoon',
    timeLabel: 'Throughout the day',
    title: 'Drink enough water',
    guidance: 'Steady hydration keeps saliva active to wash away plaque-forming bacteria.',
  },
  // Evening Routine
  {
    id: 'evening-snacks',
    period: 'evening',
    timeLabel: '6:00 PM',
    title: 'Healthy snacks',
    guidance: 'Opt for nuts, cheese, or fresh fruit instead of sticky or sugary snacks.',
  },
  {
    id: 'evening-dinner',
    period: 'evening',
    timeLabel: '8:00 PM',
    title: 'Dinner',
    guidance: 'Finish evening meals at least an hour before bedtime brushing.',
  },
  {
    id: 'evening-brush',
    period: 'evening',
    timeLabel: '9:00 PM',
    title: 'Brush teeth for 2 minutes',
    guidance: 'Thoroughly clean outer, inner, and chewing surfaces before sleep.',
  },
  {
    id: 'evening-floss',
    period: 'evening',
    timeLabel: '9:05 PM',
    title: 'Floss between teeth',
    guidance: 'Curve floss gently around each tooth along the gumline to remove trapped plaque.',
  },
  {
    id: 'evening-sleep',
    period: 'evening',
    timeLabel: '9:15 PM',
    title: 'Prepare for sleep',
    guidance: 'Avoid late-night snacks or sweet drinks after brushing so enamel rests clean overnight.',
  },
];

export const DENTAL_MOTIVATIONAL_QUOTES: { quote: string; author: string }[] = [
  {
    quote: 'Two minutes of gentle brushing morning and night protects decades of natural enamel.',
    author: 'SmileCare Preventive Team',
  },
  {
    quote: 'Flossing reaches the 35% of tooth surfaces a toothbrush cannot touch.',
    author: 'Daily Hygiene Guide',
  },
  {
    quote: 'Consistent small habits today prevent complex dental treatments tomorrow.',
    author: 'SmileCare Preventive Team',
  },
  {
    quote: 'Drinking plain water after meals is the simplest daily defense against acid erosion.',
    author: 'Oral Wellness Journal',
  },
  {
    quote: 'A healthy smile begins with steady morning and evening care routines.',
    author: 'SmileCare Preventive Team',
  },
];

export const DOCTORS: Doctor[] = [
  {
    id: 'dr-sarah-jenkins',
    name: 'Dr. Sarah Jenkins',
    qualification: 'DDS, FAGD',
    specialization: 'Cosmetic & Restorative Dentistry',
    experienceYears: 12,
    shortBio:
      'Focuses on minimally invasive restorative care, enamel-preserving whitening, and natural porcelain veneers tailored to facial harmony.',
    fullBio:
      'Dr. Sarah Jenkins leads preventive and aesthetic restorative care at SmileCare. Known for her calm chairside manner and unhurried consultations, she helps anxious patients feel completely informed at every stage of care.',
    education: [
      'Doctor of Dental Surgery (DDS), University of Washington School of Dentistry',
      'Fellowship, Academy of General Dentistry (FAGD)',
    ],
    focusAreas: [
      'Digital Smile Design & Veneers',
      'Tooth-Colored Composite Restorations',
      'Comprehensive Preventive Checkups',
    ],
    languages: ['English', 'Spanish'],
    consultationDays: 'Monday – Friday',
    imageUrl: CLINIC_IMAGES.doctorSarah,
  },
  {
    id: 'dr-michael-foster',
    name: 'Dr. Michael Foster',
    qualification: 'DMD, MS Orthodontics',
    specialization: 'Orthodontics & Bite Alignment',
    experienceYears: 15,
    shortBio:
      'Specializes in clear aligner therapy, adult and teen orthodontics, and functional jaw alignment using 3D digital scanning.',
    fullBio:
      'With 15 years in orthodontic practice, Dr. Michael Foster designs predictable alignment plans that prioritize both long-term bite health and natural aesthetics without unnecessary discomfort.',
    education: [
      'Doctor of Dental Medicine (DMD), Oregon Health & Science University',
      'Master of Science in Orthodontics, UCSF',
    ],
    focusAreas: [
      'Clear Aligner Orthodontics',
      'Low-Profile Ceramic Braces',
      'Early Adolescent Bite Guidance',
    ],
    languages: ['English', 'French'],
    consultationDays: 'Tuesday – Saturday',
    imageUrl: CLINIC_IMAGES.doctorMichael,
  },
  {
    id: 'dr-claire-bennett',
    name: 'Dr. Claire Bennett',
    qualification: 'DDS, Endodontic Cert.',
    specialization: 'Endodontics & Gentle Root Therapy',
    experienceYears: 10,
    shortBio:
      'Dedicated to pain-managed root canal therapy, microscopic tooth preservation, and calm care for sensitive patients.',
    fullBio:
      'Dr. Claire Bennett combines microscopic magnification with modern local anesthesia protocols to make root canal and emergency tooth-saving procedures remarkably calm and comfortable.',
    education: [
      'Doctor of Dental Surgery (DDS), University of Michigan',
      'Postdoctoral Certificate in Endodontics, Boston University',
    ],
    focusAreas: [
      'Microscopic Root Canal Treatment',
      'Dental Pain Diagnosis & Relief',
      'Cracked Tooth Preservation',
    ],
    languages: ['English', 'German'],
    consultationDays: 'Monday, Wednesday – Saturday',
    imageUrl: CLINIC_IMAGES.doctorClaire,
  },
];

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: 'general-checkup',
    title: 'General Dental Checkup',
    shortDescription:
      'Comprehensive oral exam, digital low-dose imaging, gum health screening, and a clear preventive care roadmap.',
    detailedDescription:
      'Our thorough 45-minute checkup evaluates every tooth, gum pocket, bite contact, and soft tissue area so subtle issues are caught early before discomfort develops.',
    duration: '45 minutes',
    recommendedFrequency: 'Every 6 months',
    steps: [
      'Medical & dental history review with your dentist',
      'Low-dose digital X-rays and intraoral camera scan',
      'Full tooth-by-tooth enamel and periodontal screening',
      'Personalized home care and preventive plan discussion',
    ],
    aftercareTip: 'Maintain your morning and evening 2-minute brushing routine between 6-month visits.',
    iconName: 'stethoscope',
  },
  {
    id: 'teeth-cleaning',
    title: 'Teeth Cleaning',
    shortDescription:
      'Gentle ultrasonic scaling and stain polishing to remove hardened tartar and leave gums fresh and healthy.',
    detailedDescription:
      'Even meticulous brushing leaves mineralized plaque in hard-to-reach zones. Our gentle hygiene cleaning clears tartar safely without harsh scraping.',
    duration: '45 minutes',
    recommendedFrequency: 'Every 6 months',
    steps: [
      'Plaque and tartar mapping along the gumline',
      'Warm-water ultrasonic scaling to lift buildup comfortably',
      'Fine mineral polishing for smooth, stain-free enamel',
      'Optional protective fluoride varnish application',
    ],
    aftercareTip: 'Wait 30 minutes before dark beverages if fluoride varnish is applied.',
    iconName: 'sparkles',
  },
  {
    id: 'tooth-filling',
    title: 'Tooth Filling',
    shortDescription:
      'Natural shade-matched composite fillings that seal cavities seamlessly and restore full chewing strength.',
    detailedDescription:
      'Using mercury-free, BPA-free composite resins matched precisely to your natural tooth shade, we restore decayed or chipped teeth discreetly in a single visit.',
    duration: '30 – 50 minutes',
    recommendedFrequency: 'As diagnosed',
    steps: [
      'Targeted numbing for complete patient comfort',
      'Gentle removal of softened decayed structure',
      'Layered bonding with shade-matched composite resin',
      'Precision bite check and smooth enamel polishing',
    ],
    aftercareTip: 'Avoid biting hard foods on the numbed side until normal sensation fully returns.',
    iconName: 'shield',
  },
  {
    id: 'braces-consultation',
    title: 'Braces Consultation',
    shortDescription:
      'Digital 3D bite assessment and tailored orthodontic plan comparing clear aligners and modern braces.',
    detailedDescription:
      'Discover how subtle tooth movement can improve chewing balance, gum cleanability, and smile symmetry—complete with a digital preview of projected alignment.',
    duration: '40 minutes',
    recommendedFrequency: 'Initial assessment',
    steps: [
      'Radiation-free 3D intraoral optical scan (no putty molds)',
      'Bite and crowding evaluation with our orthodontist',
      'Side-by-side comparison of clear aligners vs. ceramic braces',
      'Transparent timeline and phased care estimate',
    ],
    aftercareTip: 'Consistent daily flossing is especially important before and during orthodontic care.',
    iconName: 'smile',
  },
  {
    id: 'root-canal',
    title: 'Root Canal Treatment',
    shortDescription:
      'Calm, microscope-assisted endodontic therapy designed to relieve toothache and save your natural tooth.',
    detailedDescription:
      'Modern root canal care feels much like a routine filling. By gently clearing inflamed tissue inside the tooth root, we stop infection and preserve your natural bite.',
    duration: '60 – 90 minutes',
    recommendedFrequency: 'Single or two-visit treatment',
    steps: [
      'Deep local anesthesia for pain-free treatment',
      'Microscopic cleaning and disinfection of root canals',
      'Biocompatible sealing to prevent reinfection',
      'Protective restoration recommendation for long-term strength',
    ],
    aftercareTip: 'Chew gently on the opposite side until your final protective crown or restoration is placed.',
    iconName: 'heartPulse',
  },
  {
    id: 'teeth-whitening',
    title: 'Teeth Whitening',
    shortDescription:
      'Enamel-safe clinical brightening with desensitizing minerals for visibly fresher smiles without harsh sensitivity.',
    detailedDescription:
      'Our clinically supervised whitening lifts deep coffee, tea, and age-related staining several shades while guarding tooth enamel with soothing potassium nitrate and fluoride.',
    duration: '60 minutes',
    recommendedFrequency: 'Every 12 – 18 months',
    steps: [
      'Baseline shade matching and gum barrier protection',
      'Controlled clinical whitening gel application in short cycles',
      'Post-treatment enamel-soothing mineral serum',
      'Take-home maintenance guidance for lasting brightness',
    ],
    aftercareTip: 'Stick to light-colored foods and plain water for the first 24 hours after brightening.',
    iconName: 'sun',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'review-1',
    patientName: 'Hannah Alvarez',
    treatment: 'Teeth Cleaning & Daily Routine Plan',
    quote:
      'I used to dread dental cleanings because of sensitive gums. Dr. Jenkins took time to explain every step, and following the SmileCare morning and evening checklist cut my gum bleeding to zero by my next visit.',
    outcome: 'Zero gum sensitivity at 6-month follow-up',
  },
  {
    id: 'review-2',
    patientName: 'David Kowalski',
    treatment: 'Braces Consultation & Clear Aligners',
    quote:
      'Seeing a 3D scan of my bite instead of messy impressions made the consultation effortless. Dr. Foster walked me through realistic timelines with zero pressure.',
    outcome: '14-month clear aligner plan completed on schedule',
  },
  {
    id: 'review-3',
    patientName: 'Nadia Patel',
    treatment: 'Root Canal Treatment',
    quote:
      'I came in with severe molar pain and high anxiety. Dr. Bennett made sure I felt zero pain during the entire root canal procedure and checked in the very next morning.',
    outcome: 'Immediate pain relief and preserved natural molar',
  },
];

export const TIME_SLOTS: string[] = [
  '09:00 AM',
  '09:45 AM',
  '10:30 AM',
  '11:15 AM',
  '12:00 PM',
  '02:00 PM',
  '02:45 PM',
  '03:30 PM',
  '04:15 PM',
  '05:00 PM',
];

export const CONTACT_INFO = {
  clinicName: 'SmileCare Dental Clinic',
  addressLine1: '420 Harborview Medical Plaza, Suite 310',
  addressLine2: 'Seattle, WA 98101 (Sample Clinic Address)',
  phone: '(555) 234-8910',
  email: 'care@smilecare-demo.example',
  hours: [
    { day: 'Monday – Friday', time: '8:00 AM – 6:00 PM' },
    { day: 'Saturday', time: '9:00 AM – 3:00 PM' },
    { day: 'Sunday', time: 'Closed (Emergency Demo Line Only)' },
  ],
};
