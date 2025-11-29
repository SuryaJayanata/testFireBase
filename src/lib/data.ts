import type { Class, Assignment, Submission, Appeal } from './types';

export const mockClasses: Class[] = [
  { id: 'C101', name: 'Introduction to Physics', code: 'PHY-2024', teacher: 'Dr. Evelyn Reed', studentCount: 28 },
  { id: 'C102', name: 'World History: Ancient Civilizations', code: 'HIS-101A', teacher: 'Dr. Evelyn Reed', studentCount: 35 },
  { id: 'C103', name: 'Creative Writing Workshop', code: 'ENG-3W', teacher: 'Dr. Evelyn Reed', studentCount: 15 },
];

export const mockAppeals: (Submission & { appeal: Appeal })[] = [
    {
        id: 'S001-A01',
        studentId: 'S001',
        studentName: 'Alice Johnson',
        assignmentId: 'A01',
        submittedAt: new Date('2024-10-25T10:00:00Z'),
        grade: 75,
        reasoning: 'The submission covered most keywords, but missed the concept of "thermodynamic equilibrium".',
        appeal: {
          id: 'APL01',
          reason: 'I believe my explanation in paragraph 3 covers the concept of thermodynamic equilibrium, even if I did not use the exact term. I described the state where temperature is uniform throughout the system.',
          status: 'Pending',
          submittedAt: new Date('2024-10-26T09:00:00Z'),
        },
    },
];

export const mockAssignments: Assignment[] = [
  {
    id: 'A01',
    classId: 'C101',
    title: 'Essay: The Laws of Thermodynamics',
    description: 'Write a 3-page essay explaining the three laws of thermodynamics with real-world examples.',
    keywords: ['entropy', 'energy conservation', 'absolute zero', 'thermodynamic equilibrium', 'closed system'],
    submissions: mockAppeals,
  },
  {
    id: 'A02',
    classId: 'C101',
    title: 'Lab Report: Projectile Motion',
    description: 'Submit your lab report on the projectile motion experiment conducted last week.',
    keywords: ['gravity', 'trajectory', 'velocity', 'launch angle', 'air resistance'],
    submissions: [],
  },
  {
    id: 'A03',
    classId: 'C102',
    title: 'Research Paper: The Roman Empire',
    description: 'A detailed research paper on the rise and fall of the Roman Empire.',
    keywords: ['Julius Caesar', 'Augustus', 'Constantinople', 'Roman Republic', 'aqueduct'],
    submissions: [],
  },
];
