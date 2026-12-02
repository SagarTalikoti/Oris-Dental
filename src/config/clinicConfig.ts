export type CurrencyCode = 'USD' | 'GBP' | 'EUR' | 'AED';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  rateFromUsd: number;
  label: string;
  flag: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  headline: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  startingPriceUsd: number;
  durationLabel: string;
  highlights: string[];
  timeline: { step: string; title: string; detail: string }[];
  faqs: { question: string; answer: string }[];
}

export interface Specialist {
  id: string;
  name: string;
  role: string;
  category: 'Implantology' | 'Orthodontics' | 'Endodontics' | 'Aesthetic' | 'Surgery';
  bio: string;
  practicingSince: number;
  image: string;
  credentials: string[];
  languages: string[];
  education: string;
}

export interface TestimonialCase {
  id: string;
  category: 'Aesthetic dentistry' | 'Orthodontics' | 'Implantology' | 'Whitening';
  title: string;
  patientName: string;
  story: string;
  whatWeDid: string[];
  quote: string;
  duration: string;
  beforeImage: string;
  afterImage: string;
  patientImage: string;
}

export interface GoalOption {
  id: 'straighter' | 'replace' | 'whiten' | 'makeover';
  label: string;
  description: string;
  defaultMethod: MethodOption['id'];
  complexityBase: number;
  baseWeeks: number;
  recommendedSteps: string[];
}

export interface MethodOption {
  id: 'aligners' | 'veneers' | 'implants';
  label: string;
  baseCostPerToothUsd: number;
  maxArchCapUsd: number;
  minWeeks: number;
  maxWeeks: number;
  complexityBonus: number;
  stepsTemplate: (toothCount: number) => string[];
}

export interface PricingTier {
  id: string;
  name: string;
  subtitle: string;
  priceUsd: number;
  popular?: boolean;
  features: string[];
  turnaround: string;
}

export interface ClinicLocation {
  city: string;
  country: string;
  address: string;
  phone: string;
  hours: string;
  parking: string;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: 'USD', symbol: '$', rateFromUsd: 1, label: 'USD $', flag: '🇺🇸' },
  GBP: { code: 'GBP', symbol: '£', rateFromUsd: 0.79, label: 'GBP £', flag: '🇬🇧' },
  EUR: { code: 'EUR', symbol: '€', rateFromUsd: 0.92, label: 'EUR €', flag: '🇪🇺' },
  AED: { code: 'AED', symbol: 'AED ', rateFromUsd: 3.67, label: 'AED', flag: '🇦🇪' },
};

export function formatCurrency(amountUsd: number, currency: CurrencyCode): string {
  const cfg = CURRENCIES[currency];
  const converted = Math.round((amountUsd * cfg.rateFromUsd) / 10) * 10;
  return `${cfg.symbol}${converted.toLocaleString('en-US')}`;
}

export const clinicConfig = {
  name: 'Oris Dental',
  web3formsAccessKey: 'b74df4f8-8943-4c8b-8ad7-6475758e4477',
  whatsappNumber: '918151959023',

  brand: {
    name: 'Oris Dental',
    tagline: 'Bespoke Cosmetic & Implant Dentistry',
    heroHeadline: 'Restore Your True Smile',
    heroSubcopy:
      'Using advanced technology, we deliver comprehensive treatments for a healthy, confident smile.',
    heroBadgeStat: '98%',
    heroBadgeLabel: 'clear dental patients',
    socialProofCount: '+2k',
    aboutHeading: 'Unveil excellence. Discover the Oris Dental difference.',
    aboutCopy:
      'Founded by internationally accredited prosthodontists and digital smile architects, Oris Dental pairs 3D CBCT guided precision with serene hospitality.',
    loyaltyDiscountRate: 0.1,
    loyaltyProgramName: 'Oris Dental member',
  },

  contact: {
    phone: '+1 (555) 014-8290',
    phoneHref: 'tel:+15550148290',
    whatsappNumber: '918151959023',
    whatsappUrl: 'https://wa.me/918151959023?text=Hello%20Oris%20Dental%2C%20I%20would%20like%20to%20book%20a%20private%20consultation.',
    email: 'concierge@orisdental.example',
    primaryAddress: '123 Harbor View Boulevard, Suite 400, North District 10001',
    secondaryAddress: '456 Maple Crescent, Clinical Quarter, Central Plaza 20002',
    visitHours: [
      { day: 'Mon – Fri', time: '08:30 – 19:30' },
      { day: 'Saturday', time: '09:00 – 17:00' },
      { day: 'Sunday', time: 'Emergency Concierge' },
    ],
  },

  locations: [
    {
      city: 'Main Flagship Studio',
      country: 'District One',
      address: '123 Harbor View Boulevard, Suite 400, North District 10001',
      phone: '+1 (555) 014-8290',
      hours: 'Mon–Fri 8:30 AM – 7:30 PM, Sat 9:00 AM – 5:00 PM',
      parking: 'Complimentary ground-level valet & private elevator access.',
    },
    {
      city: 'Clinical Quarter Studio',
      country: 'District Two',
      address: '456 Maple Crescent, Suite 210, Central Plaza 20002',
      phone: '+1 (555) 018-4420',
      hours: 'Mon–Fri 8:30 AM – 6:30 PM, Sat 9:30 AM – 4:00 PM',
      parking: 'Step-free patient entrance with reserved underground bays.',
    },
    {
      city: 'Westside Pavilion',
      country: 'District Three',
      address: '789 Oakridge Avenue, Floor 12, Westside Terrace 30003',
      phone: '+1 (555) 019-7730',
      hours: 'Mon–Sat 9:00 AM – 7:00 PM',
      parking: 'Dedicated patient drop-off lane & visitor garage.',
    },
  ] satisfies ClinicLocation[],

  stats: [
    { value: 15, suffix: '+', label: 'Years of excellence' },
    { value: 98, suffix: '%', label: 'Patient satisfaction rate' },
    { value: 5000, suffix: '+', label: 'Smiles transformed' },
    { value: 17, suffix: '', label: 'Certified experts' },
  ],

  reviewsSummary: {
    rating: '4.9',
    totalReviews: '2,140',
    platform: 'Verified Google & Doctify Reviews',
    highlights: [
      {
        author: 'Sophia Laurent',
        city: 'London, UK',
        rating: 5,
        treatment: 'Porcelain Veneers',
        text: 'From the 3D digital preview to final bonding, zero pain and indistinguishable from natural enamel.',
      },
      {
        author: 'Marcus Vance',
        city: 'New York, US',
        rating: 5,
        treatment: 'Guided Dental Implant',
        text: 'Completed my single-tooth ceramic implant in two calm visits. The CBCT workflow felt futuristic.',
      },
      {
        author: 'Amira Al-Mansoor',
        city: 'Dubai, UAE',
        rating: 5,
        treatment: 'Clear Aligners + Whitening',
        text: 'Finished aligners in 5 months with remote check-ins while traveling between Dubai and Zurich.',
      },
    ],
  },

  services: [
    {
      id: 'aesthetic',
      slug: 'aesthetic-dentistry',
      title: 'Aesthetic dentistry',
      headline: 'Smile design, tailored to you',
      shortDescription:
        'Ultra-thin hand-layered porcelain veneers and biomimetic bonding crafted to match your facial proportions.',
      fullDescription:
        'Our Digital Smile Design protocol maps your facial symmetry, lip dynamics, and natural enamel translucency before touching a single tooth. You preview and test-drive your bespoke veneers in 3D before final ceramic fabrication.',
      image: '/images/service-aesthetic-640.webp',
      startingPriceUsd: 1450,
      durationLabel: '2 visits · 10 days',
      highlights: [
        'Minimal-prep Swiss lithium disilicate porcelain',
        'Live 3D mock-up trial smile before bonding',
        'Custom shade layering under polarized light',
        '10-year clinical porcelain warranty',
      ],
      timeline: [
        { step: '01', title: '3D Facial & Intraoral Scan', detail: 'Zero messy impressions; sub-20 micron digital capture.' },
        { step: '02', title: 'Trial Smile Preview', detail: 'Preview your exact new proportions in-mouth and adjust live.' },
        { step: '03', title: 'Master Ceramist Crafting', detail: 'Hand-finished porcelain with natural micro-texture.' },
        { step: '04', title: 'Precision Microscope Bonding', detail: 'Isolation-controlled adhesion for decades of strength.' },
      ],
      faqs: [
        {
          question: 'Do porcelain veneers require aggressive tooth shaving?',
          answer: 'No. Over 85% of our veneer cases use minimal-prep or no-prep protocols removing less than 0.3mm of enamel.',
        },
        {
          question: 'How long do luxury porcelain veneers last?',
          answer: 'With routine hygiene visits, hand-layered lithium disilicate veneers routinely last 15 to 20+ years.',
        },
      ],
    },
    {
      id: 'orthodontics',
      slug: 'orthodontics',
      title: 'Orthodontics',
      headline: 'Precision alignment, invisible comfort',
      shortDescription:
        'AI-simulated clear aligners and discreet lingual orthodontics engineered for predictable, fast arch harmony.',
      fullDescription:
        'Move teeth gently with medical-grade smart-track aligners backed by 3D root-position CBCT modeling. Track weekly micro-movements through our concierge app with minimal in-clinic visits.',
      image: '/images/service-orthodontics-640.webp',
      startingPriceUsd: 3400,
      durationLabel: '4–9 months',
      highlights: [
        'Full 3D ClinCheck root & bone simulation',
        'Virtually invisible BPA-free multi-layer trays',
        'Remote progress monitoring for frequent flyers',
        'Includes custom Vivera retainers & post-care whitening',
      ],
      timeline: [
        { step: '01', title: 'CBCT & Bite Mapping', detail: 'Evaluate jaw alignment, airway, and root trajectories.' },
        { step: '02', title: 'Digital Outcome Simulation', detail: 'See week-by-week movement before ordering aligners.' },
        { step: '03', title: 'Precision Aligner Fitting', detail: 'Tooth-colored micro-attachments for controlled torque.' },
        { step: '04', title: 'Retention & Polish', detail: 'Custom 3D-printed retainers to lock in symmetry.' },
      ],
      faqs: [
        {
          question: 'How often do I need to visit the clinic?',
          answer: 'Typically every 8–10 weeks, or remotely every 2 weeks if you travel internationally.',
        },
        {
          question: 'Can aligners fix overbites and crowding?',
          answer: 'Yes. Combined with discreet micro-attachments, clear aligners resolve mild to complex malocclusions.',
        },
      ],
    },
    {
      id: 'implantology',
      slug: 'implantology',
      title: 'Implantology',
      headline: 'Smile restoration, built to last',
      shortDescription:
        '3D computer-guided titanium & ceramic implants restoring natural bite force and seamless gum aesthetics.',
      fullDescription:
        'Using low-dose 3D CBCT imaging and surgical guides milled to 0.1mm tolerances, our implantologists place biocompatible Swiss Straumann and zirconia implants with keyhole comfort and rapid osseointegration.',
      image: '/images/service-implantology-640.webp',
      startingPriceUsd: 2600,
      durationLabel: '1-day guided placement',
      highlights: [
        'Swiss Straumann titanium or metal-free zirconia options',
        '3D-printed surgical guide for flapless keyhole precision',
        'Same-day temporary aesthetic tooth available',
        'Lifetime implant fixture guarantee',
      ],
      timeline: [
        { step: '01', title: '3D CBCT Bone Density Scan', detail: 'Map nerve canals and bone volume in three dimensions.' },
        { step: '02', title: 'Digital Surgical Guide', detail: 'Virtual placement verified before your surgical visit.' },
        { step: '03', title: 'Gentle Keyhole Placement', detail: 'Painless twilight or local anesthesia in under 45 minutes.' },
        { step: '04', title: 'Custom Zirconia Crown', detail: 'Emergence-profiled ceramic tooth indistinguishable from natural.' },
      ],
      faqs: [
        {
          question: 'Is dental implant surgery painful?',
          answer: 'Guided keyhole placement eliminates large incisions. Most patients compare recovery to a simple filling.',
        },
        {
          question: 'Can I leave with a tooth the same day?',
          answer: 'For front teeth and full-arch cases, we routinely fit an immediate aesthetic provisional crown on day one.',
        },
      ],
    },
    {
      id: 'whitening',
      slug: 'whitening',
      title: 'Whitening',
      headline: 'Luminous enamel, zero sensitivity',
      shortDescription:
        'Cold-light medical LED brightening paired with nano-hydroxyapatite remineralization for up to 8 shades lift.',
      fullDescription:
        'Forget harsh peroxide strips. Our cold-LED clinical activation system uses buffered pH-neutral gel followed by nano-hydroxyapatite enamel sealing to brighten deeply while strengthening tooth structure.',
      image: '/images/service-whitening-640.webp',
      startingPriceUsd: 590,
      durationLabel: '60-minute single visit',
      highlights: [
        'Up to 8 VITA shades brighter in 60 minutes',
        'Nano-hydroxyapatite desensitizing enamel shield',
        'Includes bespoke take-home top-up trays',
        'Safe for sensitive teeth & existing enamel work',
      ],
      timeline: [
        { step: '01', title: 'Digital Spectrophotometry', detail: 'Measure baseline VITA shade objectively.' },
        { step: '02', title: 'Gum Barrier & Remineralization', detail: 'Protect soft tissue with liquid light-cured isolation.' },
        { step: '03', title: '3x15-Min Cold LED Cycles', detail: 'Even oxygen-radical lift without thermal nerve irritation.' },
        { step: '04', title: 'Hydroxyapatite Gloss Seal', detail: 'Close micro-tubules for instant glassy luster.' },
      ],
      faqs: [
        {
          question: 'Will my teeth feel sensitive afterward?',
          answer: 'Our buffered gel and post-treatment hydroxyapatite serum eliminate zingers in over 96% of patients.',
        },
        {
          question: 'How long do whitening results last?',
          answer: 'Typically 18–24 months, extended indefinitely using your custom take-home maintenance kit.',
        },
      ],
    },
    {
      id: 'surgical',
      slug: 'surgical-dentistry',
      title: 'Surgical dentistry',
      headline: 'Gentle precision, faster recovery',
      shortDescription:
        'Painless wisdom tooth microsurgery, gum sculpting, and PRF biologics that accelerate natural healing.',
      fullDescription:
        'Every surgical procedure integrates piezoelectric ultrasonic bone instruments and Platelet-Rich Fibrin (PRF) harvested naturally from your own healing factors to minimize swelling and halve recovery time.',
      image: '/images/service-surgical-640.webp',
      startingPriceUsd: 850,
      durationLabel: '45-minute microsurgery',
      highlights: [
        'Piezosurgery ultrasonic precision spares soft tissue',
        'Autologous PRF growth-factor healing membranes',
        'IV sedation & anxiety-free comfort suite',
        '24/7 direct surgeon recovery concierge',
      ],
      timeline: [
        { step: '01', title: '3D Nerve & Sinus Assessment', detail: 'Zero guesswork before delicate extractions or grafts.' },
        { step: '02', title: 'Sedation & Comfort Setup', detail: 'Noise-canceling audio and gentle local/IV sedation.' },
        { step: '03', title: 'Ultrasonic Microsurgery', detail: 'Atraumatic removal preserving surrounding bone architecture.' },
        { step: '04', title: 'PRF Biologic Closure', detail: 'Natural fibrin matrix accelerates tissue regeneration.' },
      ],
      faqs: [
        {
          question: 'Do you offer sleep sedation for anxious patients?',
          answer: 'Yes. Board-certified anesthesiologists provide tailored twilight sedation in our private recovery suites.',
        },
        {
          question: 'What is PRF and why use it?',
          answer: 'Platelet-Rich Fibrin uses your body’s own healing proteins to significantly reduce post-op swelling.',
        },
      ],
    },
  ] satisfies ServiceItem[],

  specialists: [
    {
      id: 'doc-1',
      name: 'Dr. Elena Rostova',
      role: 'Endodontist',
      category: 'Endodontics',
      bio: 'Microscope-guided root therapy & pain-free biomimetic preservation for complex restorative cases.',
      practicingSince: 2014,
      image: '/images/doc-1.webp',
      credentials: ['DDS, Columbia University', 'Master of Endodontics, Zurich', 'AAE Board Certified'],
      languages: ['English', 'French', 'Russian'],
      education: 'Columbia University College of Dental Medicine',
    },
    {
      id: 'doc-2',
      name: 'Dr. Julian Vance',
      role: 'Implantologist',
      category: 'Implantology',
      bio: 'Specializes in 3D CBCT guided full-arch reconstruction and immediate-load ceramic implants.',
      practicingSince: 2011,
      image: '/images/doc-2.webp',
      credentials: ['DMD, Harvard School of Dental Medicine', 'ITI Fellow', 'Dipl. Oral Implantology'],
      languages: ['English', 'German'],
      education: 'Harvard School of Dental Medicine',
    },
    {
      id: 'doc-3',
      name: 'Dr. Clara Lin',
      role: 'Orthodontist',
      category: 'Orthodontics',
      bio: 'Digital clear-aligner architect designing balanced facial profiles and airway-friendly arches.',
      practicingSince: 2016,
      image: '/images/doc-3.webp',
      credentials: ['DDS, UCSF', 'Diamond Apex Aligner Provider', 'MSc Craniofacial Orthopedics'],
      languages: ['English', 'Mandarin'],
      education: 'University of California, San Francisco',
    },
    {
      id: 'doc-4',
      name: 'Dr. Arjun Mehta',
      role: 'Periodontist',
      category: 'Surgery',
      bio: 'Microsurgical gum aesthetics, pinhole soft-tissue grafting, and PRF regenerative bone therapy.',
      practicingSince: 2013,
      image: '/images/doc-4.webp',
      credentials: ['BDS, King’s College London', 'FDSRCS Eng', 'European Federation of Periodontology'],
      languages: ['English', 'Hindi', 'Arabic'],
      education: 'King’s College London Dental Institute',
    },
    {
      id: 'doc-5',
      name: 'Dr. Naomi Okafor',
      role: 'Aesthetic Dentist',
      category: 'Aesthetic',
      bio: 'No-prep porcelain veneer artist focusing on ultra-natural enamel light transmission.',
      practicingSince: 2015,
      image: '/images/doc-5.webp',
      credentials: ['DDS, NYU', 'AACD Accredited Member', 'Digital Smile Design Instructor'],
      languages: ['English', 'Spanish'],
      education: 'New York University College of Dentistry',
    },
    {
      id: 'doc-6',
      name: 'Dr. Henrik Lindqvist',
      role: 'Oral Surgeon',
      category: 'Surgery',
      bio: 'Piezosurgery specialist for atraumatic extractions, sinus elevation, and zygomatic implants.',
      practicingSince: 2009,
      image: '/images/doc-6.webp',
      credentials: ['DDS, Karolinska Institutet', 'Fellow Royal College of Surgeons', 'OMS Board'],
      languages: ['English', 'Swedish', 'Norwegian'],
      education: 'Karolinska Institutet, Stockholm',
    },
    {
      id: 'doc-7',
      name: 'Dr. Camille Laurent',
      role: 'Aesthetic Dentist',
      category: 'Aesthetic',
      bio: 'Composite bonding and hand-layered Swiss ceramic smile makeovers tailored to lip dynamics.',
      practicingSince: 2017,
      image: '/images/doc-7.webp',
      credentials: ['DDS, Université Paris Cité', 'ESCD Certified Member'],
      languages: ['English', 'French'],
      education: 'Université Paris Cité',
    },
    {
      id: 'doc-8',
      name: 'Dr. Marcus Thorne',
      role: 'Implantologist',
      category: 'Implantology',
      bio: 'Single-day ceramic zirconia implants and digital full-mouth occlusal rehabilitation.',
      practicingSince: 2012,
      image: '/images/doc-8.webp',
      credentials: ['BDS, University of Sydney', 'FRACDS', 'EAO Certified Implantologist'],
      languages: ['English'],
      education: 'University of Sydney',
    },
    {
      id: 'doc-9',
      name: 'Dr. Hana Takahashi',
      role: 'Orthodontist',
      category: 'Orthodontics',
      bio: 'Adult clear-aligner biomechanics and discreet lingual braces for executive professionals.',
      practicingSince: 2018,
      image: '/images/doc-9.webp',
      credentials: ['DDS, Tokyo Medical & Dental Univ.', 'MOrth RCS'],
      languages: ['English', 'Japanese'],
      education: 'Tokyo Medical and Dental University',
    },
    {
      id: 'doc-10',
      name: 'Dr. Tariq Al-Zahra',
      role: 'Implantologist',
      category: 'Implantology',
      bio: 'Computer-guided implantology and complex full-arch aesthetics for international patients.',
      practicingSince: 2014,
      image: '/images/doc-10.webp',
      credentials: ['DDS, Boston University', 'Diplomate ICOI'],
      languages: ['English', 'Arabic'],
      education: 'Boston University Henry M. Goldman School',
    },
    {
      id: 'doc-11',
      name: 'Dr. Zoe Kensington',
      role: 'Aesthetic Dentist',
      category: 'Aesthetic',
      bio: 'Minimally invasive smile brightening, enamel micro-abrasion, and ultra-thin porcelain.',
      practicingSince: 2018,
      image: '/images/doc-11.webp',
      credentials: ['BDS, UCL Eastman', 'BACD Full Member'],
      languages: ['English', 'Italian'],
      education: 'UCL Eastman Dental Institute',
    },
    {
      id: 'doc-12',
      name: 'Dr. Lukas Weber',
      role: 'Endodontist',
      category: 'Endodontics',
      bio: '3D CBCT micro-endodontics and complex retreatment preserving natural tooth roots.',
      practicingSince: 2015,
      image: '/images/doc-12.webp',
      credentials: ['Dr. med. dent., University of Zurich', 'SSE Specialist'],
      languages: ['English', 'German', 'Swiss German'],
      education: 'University of Zurich',
    },
    {
      id: 'doc-13',
      name: 'Dr. Sofia Rossi',
      role: 'Aesthetic Dentist',
      category: 'Aesthetic',
      bio: 'Biomimetic adhesive restorations and natural-shade porcelain design with zero bulk.',
      practicingSince: 2016,
      image: '/images/doc-13.webp',
      credentials: ['DDS, University of Milan', 'Academy of Biomimetic Dentistry'],
      languages: ['English', 'Italian', 'Spanish'],
      education: 'University of Milan',
    },
    {
      id: 'doc-14',
      name: 'Dr. Daniel Brooks',
      role: 'Oral Surgeon',
      category: 'Surgery',
      bio: 'Sedation-assisted third molar microsurgery and guided bone regeneration.',
      practicingSince: 2010,
      image: '/images/doc-14.webp',
      credentials: ['DDS, MD, University of Pennsylvania', 'AAOMS Fellow'],
      languages: ['English'],
      education: 'University of Pennsylvania',
    },
    {
      id: 'doc-15',
      name: 'Dr. Mei Chen',
      role: 'Orthodontist',
      category: 'Orthodontics',
      bio: '3D digital smile expansion and accelerated aligner therapy with facial symmetry focus.',
      practicingSince: 2019,
      image: '/images/doc-15.webp',
      credentials: ['DMD, University of Melbourne', 'ASO Certified'],
      languages: ['English', 'Cantonese', 'Mandarin'],
      education: 'University of Melbourne',
    },
    {
      id: 'doc-16',
      name: 'Dr. Omar Hassan',
      role: 'Periodontist',
      category: 'Surgery',
      bio: 'Laser-assisted gum contouring and peri-implant tissue sculpting for natural crowns.',
      practicingSince: 2015,
      image: '/images/doc-16.webp',
      credentials: ['DDS, University of Michigan', 'ABP Diplomate'],
      languages: ['English', 'Arabic'],
      education: 'University of Michigan',
    },
    {
      id: 'doc-17',
      name: 'Dr. Grace Sterling',
      role: 'Endodontist',
      category: 'Endodontics',
      bio: 'Painless single-visit microscopic root care and regenerative pulp therapies.',
      practicingSince: 2017,
      image: '/images/doc-17.webp',
      credentials: ['DDS, UCLA', 'Board-Eligible Endodontist'],
      languages: ['English', 'Portuguese'],
      education: 'UCLA School of Dentistry',
    },
  ] satisfies Specialist[],

  calculator: {
    goals: [
      {
        id: 'straighter',
        label: 'Straighter teeth',
        description: 'Harmonize crowding, spacing & bite alignment',
        defaultMethod: 'aligners',
        complexityBase: 32,
        baseWeeks: 14,
        recommendedSteps: [
          '3D intraoral & root scan',
          'Digital smile movement simulation',
          'Custom clear aligner sequence',
          'Night retainers & gloss polish',
        ],
      },
      {
        id: 'replace',
        label: 'Replace missing tooth',
        description: 'Permanent 3D-guided implant & ceramic crown',
        defaultMethod: 'implants',
        complexityBase: 54,
        baseWeeks: 12,
        recommendedSteps: [
          '3D CBCT bone density scan',
          'Guided keyhole implant placement',
          'Custom zirconia crown design',
          'Healing & occlusal follow-ups',
        ],
      },
      {
        id: 'whiten',
        label: 'Whiten smile',
        description: 'Brighten shade & refine natural enamel luster',
        defaultMethod: 'veneers',
        complexityBase: 18,
        baseWeeks: 2,
        recommendedSteps: [
          'Digital VITA shade mapping',
          'Cold-LED enamel brightening',
          'Hydroxyapatite gloss sealing',
          'Custom home touch-up trays',
        ],
      },
      {
        id: 'makeover',
        label: 'Complete makeover',
        description: 'Full arch porcelain artistry & bite harmony',
        defaultMethod: 'veneers',
        complexityBase: 64,
        baseWeeks: 6,
        recommendedSteps: [
          'Digital Smile Design 3D preview',
          'Live trial smile mock-up',
          'Hand-layered porcelain veneers',
          'Microscope bonding & polish',
        ],
      },
    ] satisfies GoalOption[],

    methods: [
      {
        id: 'aligners',
        label: 'Aligners',
        baseCostPerToothUsd: 380,
        maxArchCapUsd: 6200,
        minWeeks: 12,
        maxWeeks: 36,
        complexityBonus: 12,
        stepsTemplate: (n: number) => [
          `${Math.max(1, n)} targeted tooth movements`,
          '3D ClinCheck root simulation',
          'Medical-grade clear aligner sets',
          'Custom 3D-printed retainers',
        ],
      },
      {
        id: 'veneers',
        label: 'Veneers',
        baseCostPerToothUsd: 1450,
        maxArchCapUsd: 16800,
        minWeeks: 2,
        maxWeeks: 6,
        complexityBonus: 18,
        stepsTemplate: (n: number) => [
          `${Math.max(1, n)} hand-layered ceramic unit${n === 1 ? '' : 's'}`,
          '3D facial & smile trial preview',
          'Minimal-prep Swiss porcelain',
          'Microscope bonding & follow-up',
        ],
      },
      {
        id: 'implants',
        label: 'Implants',
        baseCostPerToothUsd: 2600,
        maxArchCapUsd: 24500,
        minWeeks: 8,
        maxWeeks: 20,
        complexityBonus: 26,
        stepsTemplate: (n: number) => [
          `${Math.max(1, n)} guided dental implant${n === 1 ? '' : 's'}`,
          '3D guided implant surgery',
          'Custom zirconia crowns',
          'Healing & follow-ups',
        ],
      },
    ] satisfies MethodOption[],
  },

  testimonials: [
    {
      id: 'case-1',
      category: 'Aesthetic dentistry',
      title: "Christina's smile, transformed",
      patientName: 'Christina K.',
      story:
        'Christina wanted to close subtle gaps and brighten worn edges without looking artificial. Using Digital Smile Design and ultra-thin porcelain veneers, we preserved 95% of her natural enamel.',
      whatWeDid: [
        'Digital 3D smile trial preview',
        '8 minimal-prep Swiss porcelain veneers',
        'Laser gum symmetry sculpting',
      ],
      quote: '“I finally smile in every photo without holding back—and nobody can tell I have veneers.”',
      duration: '10 days · 2 visits',
      beforeImage: '/images/before-1-760.webp',
      afterImage: '/images/after-1-760.webp',
      patientImage: '/images/patient-1-760.webp',
    },
    {
      id: 'case-2',
      category: 'Orthodontics',
      title: "Daniel's arch, effortlessly aligned",
      patientName: 'Daniel R.',
      story:
        'As an executive traveling weekly, Daniel needed discreet crowding correction with minimal clinic visits. AI-planned clear aligners refined his bite in 20 weeks.',
      whatWeDid: [
        '3D CBCT root trajectory scan',
        '18 custom smart-track aligner stages',
        'Cold-LED finishing brightening',
      ],
      quote: '“Clients never noticed my aligners on video calls, and the final symmetry exceeded my expectations.”',
      duration: '5 months',
      beforeImage: '/images/before-2-760.webp',
      afterImage: '/images/after-2-760.webp',
      patientImage: '/images/patient-2-760.webp',
    },
    {
      id: 'case-3',
      category: 'Implantology',
      title: "Elena's confidence, restored",
      patientName: 'Elena M.',
      story:
        'After a fractured lateral tooth left Elena hiding her smile, Dr. Vance placed a 3D-guided ceramic implant with an immediate provisional crown in a single calm visit.',
      whatWeDid: [
        'Keyhole 3D-guided implant placement',
        'PRF regenerative soft-tissue support',
        'Hand-shaded zirconia final crown',
      ],
      quote: '“Zero surgical pain and the ceramic crown matches my surrounding teeth down to the finest detail.”',
      duration: '1-day placement',
      beforeImage: '/images/before-3-760.webp',
      afterImage: '/images/after-3-760.webp',
      patientImage: '/images/patient-3-760.webp',
    },
    {
      id: 'case-4',
      category: 'Whitening',
      title: "Liam's radiance, renewed",
      patientName: 'Liam T.',
      story:
        'Years of espresso left deep intrinsic staining on healthy enamel. One buffered cold-LED session and hydroxyapatite gloss seal lifted his smile by 7 shades with zero sensitivity.',
      whatWeDid: [
        'Spectrophotometer shade mapping',
        '3x15-min cold-LED oxygen brightening',
        'Nano-hydroxyapatite enamel shield',
      ],
      quote: '“Sixty minutes on my lunch break and zero zingers—my teeth look naturally luminous.”',
      duration: '60 minutes',
      beforeImage: '/images/before-4-760.webp',
      afterImage: '/images/after-4-760.webp',
      patientImage: '/images/patient-4-760.webp',
    },
  ] satisfies TestimonialCase[],

  pricingTiers: [
    {
      id: 'brightening',
      name: 'Luminous Glow',
      subtitle: 'Enamel Brightening & Polish',
      priceUsd: 590,
      turnaround: 'Single 60-min visit',
      features: [
        'Digital VITA shade analysis',
        'Cold-LED medical brightening (up to 8 shades)',
        'Nano-hydroxyapatite desensitizing serum',
        'Bespoke take-home maintenance trays',
      ],
    },
    {
      id: 'aligners-tier',
      name: 'Invisible Architecture',
      subtitle: 'Complete Clear Aligner Care',
      priceUsd: 3800,
      popular: true,
      turnaround: '4–8 months',
      features: [
        '3D CBCT & intraoral scan + outcome preview',
        'Full series of medical-grade clear aligners',
        'Remote concierge progress tracking',
        'Complimentary post-treatment whitening & retainers',
      ],
    },
    {
      id: 'veneer-implant',
      name: 'Bespoke Smile Suite',
      subtitle: 'Porcelain Veneers or Guided Implant',
      priceUsd: 2600,
      turnaround: 'Per tooth · 10-yr warranty',
      features: [
        'Digital Smile Design 3D trial mock-up',
        'Swiss lithium disilicate or Straumann zirconia',
        'Microscope precision placement',
        'VIP lounge & 10-year clinical guarantee',
      ],
    },
  ] satisfies PricingTier[],

  avatars: [
    '/images/avatar-1.webp',
    '/images/avatar-2.webp',
    '/images/avatar-3.webp',
  ],
};

export function getResponsiveWebpSrcSet(url760or640: string): string {
  if (url760or640.endsWith('-760.webp')) {
    const base = url760or640.slice(0, -9);
    return `${base}-480.webp 480w, ${base}-760.webp 760w`;
  }
  if (url760or640.endsWith('-640.webp')) {
    const base = url760or640.slice(0, -9);
    return `${base}-380.webp 380w, ${base}-640.webp 640w`;
  }
  return url760or640;
}
