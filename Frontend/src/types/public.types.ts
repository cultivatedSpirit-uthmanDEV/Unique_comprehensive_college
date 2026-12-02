export type AcademicTrack = 'JUNIOR_SECONDARY' | 'SENIOR_SECONDARY' | 'SIXTH_FORM';

export interface AcademicProgram {
  id: string;
  track: AcademicTrack;
  trackLabel: string;
  title: string;
  description: string;
  examBoards: string[];
  subjects: {
    code: string;
    name: string;
    category: 'Core' | 'Science' | 'Humanities' | 'Commercial' | 'Elective';
  }[];
  creditRequirement: string;
}

export interface NewsBulletinItem {
  id: string;
  title: string;
  summary: string;
  category: 'Admissions' | 'Academic' | 'Campus Life' | 'Notice';
  publishedAt: string;
  eventDate?: string;
  location?: string;
  featured?: boolean;
}

export interface LeadershipProfile {
  id: string;
  name: string;
  role: string;
  credentials: string;
  quote: string;
  tenure: string;
}

export interface AdmissionInquiryPayload {
  parentFullName: string;
  parentEmail: string;
  parentPhone: string;
  prospectiveStudentName: string;
  targetClass: 'JSS 1' | 'JSS 2' | 'SS 1' | 'SS 2' | 'Sixth Form (A-Level)';
  boardingPreference: 'Boarding (Lugard / Heritage)' | 'Day Scholar';
  preferredCampus: 'Victoria Island Campus';
  notes?: string;
}

export interface AdmissionInquiryResponse {
  referenceId: string;
  submittedAt: string;
  status: 'RECEIVED' | 'UNDER_REVIEW';
  nextStepMessage: string;
}
