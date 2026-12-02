import {
  AcademicProgram,
  LeadershipProfile,
  NewsBulletinItem,
} from '../types/public.types';

export const MOCK_ACADEMIC_PROGRAMS: AcademicProgram[] = [
  {
    id: 'prog-jss',
    track: 'JUNIOR_SECONDARY',
    trackLabel: 'Junior Secondary (JSS 1 – 3)',
    title: 'Foundational Lower School & Pre-IGCSE Curriculum',
    description:
      'A rigorous three-year foundation blending the Nigerian Basic Education Standards with Cambridge Lower Secondary inquiry in sciences, mathematics, and humanities.',
    examBoards: ['BECE', 'Cambridge Checkpoint'],
    creditRequirement: '12 Core & Foundation Subjects',
    subjects: [
      { code: 'MTH-101', name: 'Core Mathematics', category: 'Core' },
      { code: 'ENG-101', name: 'English Studies & Rhetoric', category: 'Core' },
      { code: 'BSC-102', name: 'Integrated Basic Science', category: 'Science' },
      { code: 'CSC-104', name: 'Digital Literacy & Python Basics', category: 'Science' },
      { code: 'HIS-103', name: 'Nigerian & Global History', category: 'Humanities' },
      { code: 'FRN-105', name: 'French Language Immersion', category: 'Elective' },
    ],
  },
  {
    id: 'prog-sss',
    track: 'SENIOR_SECONDARY',
    trackLabel: 'Senior Secondary (SS 1 – 3)',
    title: 'Dual-Examination Track: WASSCE & Cambridge IGCSE',
    description:
      'Scholars specialize into Science, Humanities, or Commercial streams with structured preparation for both National WASSCE and Cambridge International examinations.',
    examBoards: ['WAEC / WASSCE', 'Cambridge IGCSE'],
    creditRequirement: '8 – 9 Credit Subjects (28+ Credit Units)',
    subjects: [
      { code: 'MTH-201', name: 'Pure & Further Mathematics', category: 'Science' },
      { code: 'PHY-201', name: 'Advanced Physics & Mechanics', category: 'Science' },
      { code: 'CHM-201', name: 'Organic & Inorganic Chemistry', category: 'Science' },
      { code: 'CSC-201', name: 'Computer Science & Algorithms', category: 'Science' },
      { code: 'ENG-201', name: 'English Language & Literature', category: 'Core' },
      { code: 'BIO-201', name: 'Biology & Genetics', category: 'Elective' },
      { code: 'CVE-201', name: 'Civic & Constitutional Ethics', category: 'Core' },
      { code: 'TDR-201', name: 'Technical Drawing & CAD', category: 'Elective' },
    ],
  },
  {
    id: 'prog-sixth',
    track: 'SIXTH_FORM',
    trackLabel: 'Sixth Form (A-Levels)',
    title: 'Pre-University Honours & Global University Placement',
    description:
      'Accelerated Cambridge International AS & A-Level preparation designed for Oxbridge, Ivy League, and premier Russell Group university matriculation.',
    examBoards: ['Cambridge International A-Levels (CAIE)', 'SAT / IELTS Prep'],
    creditRequirement: '3 – 4 Principal A-Level Subjects + Research Seminar',
    subjects: [
      { code: 'AL-MTH', name: 'Further Mathematics (9231)', category: 'Science' },
      { code: 'AL-PHY', name: 'Physics & Quantum Systems (9702)', category: 'Science' },
      { code: 'AL-ECN', name: 'Macroeconomics & Econometrics (9708)', category: 'Commercial' },
      { code: 'AL-LIT', name: 'Literature in English (9695)', category: 'Humanities' },
      { code: 'AL-CSC', name: 'Computer Science (9618)', category: 'Science' },
      { code: 'AL-GP', name: 'Global Perspectives & Research', category: 'Core' },
    ],
  },
];

export const MOCK_NEWS_BULLETIN: NewsBulletinItem[] = [
  {
    id: 'news-01',
    title: '2027/2028 Entrance Examination & Scholarship Window Open',
    summary:
      'Applications are open for JSS 1, SS 1 transfer candidates, and Sixth Form Merit Scholars. Computer-based assessments hold at Victoria Island Campus.',
    category: 'Admissions',
    publishedAt: 'Nov 14, 2026',
    eventDate: 'Jan 23, 2027 • 09:00 AM',
    location: 'Victoria Island Examination Hall',
    featured: true,
  },
  {
    id: 'news-02',
    title: 'Crestwood Scholars Achieve 98.4% A*–B Distinction in CAIE & WASSCE',
    summary:
      'Our graduating cohort recorded a 100% university placement rate across Imperial College London, University of Toronto, and University of Lagos.',
    category: 'Academic',
    publishedAt: 'Nov 08, 2026',
    featured: true,
  },
  {
    id: 'news-03',
    title: 'Harmattan Term Boarding Orientation & Biometric Smart-Pass Rollout',
    summary:
      'All Lugard House and Heritage Hall boarders should complete RFID Campus Pass synchronization at the Registry Desk before resumption.',
    category: 'Campus Life',
    publishedAt: 'Nov 02, 2026',
    eventDate: 'Sep 08, 2027',
    location: 'Lugard Boarding Hall, Victoria Island',
  },
  {
    id: 'news-04',
    title: 'Annual STEM, Robotics & Constitutional Debate Colloquium',
    summary:
      'Inter-house showcase featuring autonomous robotics prototypes, chemistry symposiums, and the Sixth Form parliamentary debate finals.',
    category: 'Notice',
    publishedAt: 'Oct 28, 2026',
    eventDate: 'Dec 05, 2026 • 11:00 AM',
    location: 'Crestwood Main Auditorium',
  },
];

export const MOCK_LEADERSHIP: LeadershipProfile[] = [
  {
    id: 'lead-1',
    name: 'Chief (Mrs.) Abisola Adeyemi, MFR',
    role: 'Proprietress & Chair, Board of Governors',
    credentials: 'M.Ed. Educational Leadership (UCL), Fellow NMS',
    quote:
      'We founded Crestwood to prove that a Nigerian secondary institution can deliver global academic rigor without sacrificing moral discipline or pastoral warmth.',
    tenure: 'Founder • Since 1998',
  },
  {
    id: 'lead-2',
    name: 'Dr. Olumide Alabi, Ph.D.',
    role: 'Academic Dean & Head of Sixth Form',
    credentials: 'Ph.D. Applied Physics (Imperial), CAIE Principal Examiner',
    quote:
      'Every scholar is mentored individually—tracking both continuous assessment mastery and analytical curiosity across our dual-track curriculum.',
    tenure: '14 Years at Crestwood',
  },
  {
    id: 'lead-3',
    name: 'Mr. Chinedu Okonkwo, B.Sc. (Ed)',
    role: 'Senior Physics Master & SS2 Gold Form Tutor',
    credentials: 'B.Sc. (Ed) Physics First Class, Certified Pastoral Lead',
    quote:
      'Excellence is built in daily habits: laboratory precision, structured study blocks, and mutual accountability within the form cohort.',
    tenure: '9 Years at Crestwood',
  },
];
