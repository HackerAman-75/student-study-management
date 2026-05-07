
export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  category: string;
  priority: Priority;
  completed: boolean;
  dueDate: string;
  createdAt: string;
}

export interface Subject {
  id: string;
  name: string;
  color: string;
  goalHours: number;
}

export interface StudySession {
  id: string;
  subjectId: string;
  duration: number; // in seconds
  timestamp: string;
  type: 'focus' | 'break';
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  achievedAt?: string;
  icon: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface StudyState {
  tasks: Task[];
  subjects: Subject[];
  sessions: StudySession[];
  streak: number;
  lastStudyDate: string | null;
  totalFocusTime: number;
  currentUser: User | null;
}
