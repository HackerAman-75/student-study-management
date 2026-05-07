import { 
  LayoutDashboard, 
  CheckSquare, 
  Clock, 
  Calendar, 
  BarChart2, 
  Settings as SettingsIcon, 
  LogOut,
  Flame,
  Award,
  Sun,
  Moon
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'tasks', label: 'Today\'s Tasks', icon: CheckSquare },
  { id: 'timer', label: 'Study Timer', icon: Clock },
  { id: 'deadlines', label: 'Deadlines', icon: Calendar },
  { id: 'analytics', label: 'Analytics', icon: BarChart2 },
  { id: 'awards', label: 'Achievements', icon: Award },
  { id: 'settings', label: 'Manage Subjects', icon: SettingsIcon },
];

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { logout, currentUser } = useData();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className="flex flex-col h-full glass border-r p-4 w-64 z-50">
      <div className="flex items-center justify-between px-2 mb-10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary rounded-xl shadow-lg shadow-primary/20">
            <Flame className="w-6 h-6 text-white animate-pulse" />
          </div>
          <h1 className="font-bold text-xl tracking-tight">AcademiaFlow</h1>
        </div>
      </div>

      <div className="px-2 mb-6">
        <div className="p-3 rounded-2xl bg-primary/5 border border-primary/10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-black text-xs">
            {currentUser?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
             <p className="text-[10px] font-black uppercase tracking-widest text-primary">Student Profile</p>
             <p className="text-sm font-bold truncate">{currentUser?.name}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group text-sm font-medium",
              activeTab === item.id 
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
                : "hover:bg-accent text-muted-foreground hover:text-foreground"
            )}
          >
            <item.icon className={cn(
              "w-5 h-5 transition-transform group-hover:scale-110",
              activeTab === item.id ? "text-white" : "text-muted-foreground"
            )} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-border/50 space-y-2">
        <button 
          onClick={() => setIsDark(!isDark)}
          className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground transition-all"
        >
          <div className="flex items-center gap-3">
            {isDark ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            {isDark ? 'Dark Mode' : 'Light Mode'}
          </div>
          <div className={cn(
            "w-8 h-4 rounded-full relative transition-colors",
            isDark ? "bg-primary" : "bg-slate-200"
          )}>
            <div className={cn(
              "absolute top-1 w-2 h-2 rounded-full bg-white transition-all",
              isDark ? "left-5" : "left-1"
            )} />
          </div>
        </button>
        
        <button 
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </div>
  );
};
