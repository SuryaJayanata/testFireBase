import type { LucideIcon } from 'lucide-react';

export type NavLink = {
  href: string;
  label: string;
  icon: LucideIcon;
  badge?: number;
};

export type UserRole = 'Teacher' | 'Student';

export type Class = {
  id: string;
  name: string;
  code: string;
  teacher: string;
  studentCount: number;
};

export type Assignment = {
  id: string;
  classId: string;
  title: string;
  description: string;
  keywords: string[];
  submissions: Submission[];
};

export type Submission = {
  id: string;
  studentId: string;
  studentName: string;
  assignmentId: string;
  fileUrl?: string; // a mock URL to a file
  submittedAt: Date;
  grade: number | null;
  reasoning: string | null;
  appeal: Appeal | null;
};

export type Appeal = {
  id: string;
  reason: string;
  status: 'Pending' | 'Reviewed' | 'Resolved';
  submittedAt: Date;
};
