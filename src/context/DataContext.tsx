import React, { createContext, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Task, Subject, StudySession, StudyState } from '../types';
import { differenceInDays, isYesterday, isToday, parseISO } from 'date-fns';

interface DataContextType extends StudyState {
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  addSession: (session: Omit<StudySession, 'id' | 'timestamp'>) => void;
  addSubject: (subject: Omit<Subject, 'id'>) => void;
  deleteSubject: (id: string) => void;
  updateStreak: () => void;
  login: (email: string, name: string) => void;
  logout: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const INITIAL_SUBJECTS: Subject[] = [
  { id: '1', name: 'Mathematics', color: '#8b5cf6', goalHours: 10 },
  { id: '2', name: 'Physics', color: '#3b82f6', goalHours: 8 },
  { id: '3', name: 'Computer Science', color: '#10b981', goalHours: 12 },
  { id: '4', name: 'Literature', color: '#f59e0b', goalHours: 5 },
];

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useLocalStorage<Task[]>('af_tasks', []);
  const [subjects, setSubjects] = useLocalStorage<Subject[]>('af_subjects', INITIAL_SUBJECTS);
  const [sessions, setSessions] = useLocalStorage<StudySession[]>('af_sessions', []);
  const [streak, setStreak] = useLocalStorage<number>('af_streak', 0);
  const [lastStudyDate, setLastStudyDate] = useLocalStorage<string | null>('af_last_date', null);
  const [currentUser, setCurrentUser] = useLocalStorage<any | null>('af_user', null);

  const totalFocusTime = useMemo(() => {
    return sessions
      .filter(s => s.type === 'focus')
      .reduce((acc, curr) => acc + curr.duration, 0);
  }, [sessions]);

  const addTask = (task: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...task,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setTasks([newTask, ...tasks]);
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const addSession = (session: Omit<StudySession, 'id' | 'timestamp'>) => {
    const newSession: StudySession = {
      ...session,
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
    };
    setSessions([newSession, ...sessions]);
    updateStreak();
  };

  const addSubject = (subject: Omit<Subject, 'id'>) => {
    setSubjects([...subjects, { ...subject, id: crypto.randomUUID() }]);
  };

  const deleteSubject = (id: string) => {
    setSubjects(subjects.filter(s => s.id !== id));
  };

  const login = (email: string, name: string) => {
    setCurrentUser({ id: crypto.randomUUID(), email, name });
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const updateStreak = () => {
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];

    if (!lastStudyDate) {
      setStreak(1);
      setLastStudyDate(todayStr);
      return;
    }

    const lastDate = parseISO(lastStudyDate);
    
    if (isToday(lastDate)) return;

    if (isYesterday(lastDate)) {
      setStreak(s => s + 1);
    } else {
      setStreak(1);
    }
    setLastStudyDate(todayStr);
  };

  const value = {
    tasks,
    subjects,
    sessions,
    streak,
    lastStudyDate,
    totalFocusTime,
    currentUser,
    addTask,
    updateTask,
    deleteTask,
    addSession,
    addSubject,
    deleteSubject,
    updateStreak,
    login,
    logout,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within a DataProvider');
  return context;
};
