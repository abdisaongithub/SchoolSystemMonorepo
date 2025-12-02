export interface Student {
  id: string;
  name: string;
  grade: string;
}

export interface Teacher {
  id: string;
  name: string;
  subject: string;
}

export interface Driver {
  id: string;
  name: string;
  route: string;
}

export const students: Student[] = [
  { id: '1', name: 'Alice Johnson', grade: '10th' },
  { id: '2', name: 'Bob Smith', grade: '11th' },
  { id: '3', name: 'Charlie Brown', grade: '9th' },
];

export const teachers: Teacher[] = [
  { id: '1', name: 'Mr. Anderson', subject: 'Math' },
  { id: '2', name: 'Ms. Davis', subject: 'Science' },
  { id: '3', name: 'Mrs. Wilson', subject: 'History' },
];

export const drivers: Driver[] = [
  { id: '1', name: 'John Doe', route: 'Route A' },
  { id: '2', name: 'Jane Smith', route: 'Route B' },
];
