export type UserRole = 'ADMIN' | 'TEACHER' | 'STUDENT';

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  campus?: string;
  identifier?: string; // e.g., CW-2023-410 for students, Staff ID for teachers
}

export interface LoginPayload {
  identifier: string; // Email or Matriculation ID
  password: string;
  role?: UserRole;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
}

export interface PasswordResetRequest {
  email: string;
}
