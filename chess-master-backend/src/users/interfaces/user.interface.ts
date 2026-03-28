export type StudentPaymentStatus = 'current' | 'overdue';

export type UserRole = 'coach' | 'student' | 'super_admin';

export interface StudentProfile {
  elo: number;
  paymentStatus: StudentPaymentStatus;
}

export interface User {
  academyId?: string;
  email: string;
  firstName: string;
  googleId?: string;
  lastName: string;
  passwordHash?: string;
  role: UserRole;
  studentProfile?: StudentProfile;
}
