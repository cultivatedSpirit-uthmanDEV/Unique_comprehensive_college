export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    FORGOT_PASSWORD: '/auth/forgot-password',
    ME: '/auth/me',
  },
  PUBLIC: {
    ACADEMIC_CATALOG: '/public/academic-catalog',
    NEWS_BULLETIN: '/public/news-bulletin',
    ADMISSION_INQUIRY: '/admissions/inquiries',
  },
  STUDENT: {
    DOSSIER: (studentId: string) => `/students/${studentId}/dossier`,
    RESULTS: (studentId: string) => `/students/${studentId}/results`,
    BURSARY_LEDGER: (studentId: string) => `/students/${studentId}/bursary`,
  },
  TEACHER: {
    ASSIGNED_CLASSES: '/teacher/classes',
    MARK_SHEET: '/teacher/grades/mark-sheet',
    SUBMIT_GRADES: '/teacher/grades/submit',
  },
  ADMIN: {
    EXECUTIVE_STATS: '/admin/stats',
    APPROVAL_QUEUE: '/admin/results/approvals',
  },
} as const;
