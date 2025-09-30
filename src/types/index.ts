export type UserRole = 'student' | 'teacher' | 'mentor' | 'institute_admin' | 'admin';

export type RiskLevel = 'good' | 'medium' | 'at_risk';

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  photoUrl?: string;
  phone?: string;
}

export interface Student {
  id: string;
  userId: string;
  rollNumber: string;
  class: string;
  mentorId?: string;
  parentPhone?: string;
  parentEmail?: string;
  fullName: string;
  photoUrl?: string;
  email: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string;
  status: 'present' | 'absent' | 'late';
  subject?: string;
  teacherId: string;
}

export interface MarksRecord {
  id: string;
  studentId: string;
  subject: string;
  examType: 'quiz' | 'midterm' | 'final' | 'assignment';
  marksObtained: number;
  totalMarks: number;
  examDate: string;
  teacherId: string;
}

export interface FeesRecord {
  id: string;
  studentId: string;
  semester: string;
  totalAmount: number;
  paidAmount: number;
  dueDate: string;
  paymentStatus: 'paid' | 'partial' | 'pending';
}

export interface Meeting {
  id: string;
  studentId: string;
  mentorId: string;
  scheduledAt: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  notes?: string;
}

export interface Message {
  id: string;
  senderId: string;
  recipientId: string;
  studentId?: string;
  subject: string;
  body: string;
  channel: 'in_app' | 'sms' | 'email';
  sentAt: string;
}

export interface StudentAnalytics {
  studentId: string;
  attendancePercentage: number;
  averageMarks: number;
  feesStatus: 'paid' | 'partial' | 'pending';
  riskLevel: RiskLevel;
  lastContact?: string;
}