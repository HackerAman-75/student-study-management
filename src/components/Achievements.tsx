import React from 'react';
import { useData } from '../context/DataContext';
import { Card, CardContent } from './ui/card';
import { 
  Trophy, 
  Award, 
  Flame, 
  Zap, 
  Star, 
  Clock, 
  Target,
  ShieldCheck
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

export const Achievements: React.FC = () => {
  const { streak, totalFocusTime, tasks } = useData();
  const completedTasks = tasks.filter(t => t.completed).length;
  const hoursFocused = totalFocusTime / 3600;

  const ACHIEVEMENTS = [
    { 
      id: 'streak_3', 
      title: 'Consistency King', 
      desc: 'Reach a 3-day study streak', 
      icon: Flame, 
      progress: (streak / 3) * 100,
      achieved: streak >= 3,
      color: 'text-orange-500 bg-orange-500/10'
    },
    { 
      id: 'focus_10', 
      title: 'Deep Diver', 
      desc: 'Accumulate 10 focus hours', 
      icon: Clock, 
      progress: (hoursFocused / 10) * 100,
      achieved: hoursFocused >= 10,
      color: 'text-blue-500 bg-blue-500/10'
    },
    { 
      id: 'task_50', 
      title: 'Task Conqueror', 
      desc: 'Complete 50 tasks', 
      icon: CheckCircle, 
      progress: (completedTasks / 50) * 100,
      achieved: completedTasks >= 50,
      color: 'text-emerald-500 bg-emerald-500/10'
    },
    { 
      id: 'streak_7', 
      title: 'Academic Warrior', 
      desc: 'Reach a 7-day study streak', 
      icon: ShieldCheck, 
      progress: (streak / 7) * 100,
      achieved: streak >= 7,
      color: 'text-purple-500 bg-purple-500/10'
    },
    { 
      id: 'focus_50', 
      title: 'The Mastermind', 
      desc: 'Accumulate 50 focus hours', 
      icon: Zap, 
      progress: (hoursFocused / 50) * 100,
      achieved: hoursFocused >= 50,
      color: 'text-yellow-500 bg-yellow-500/10'
    },
    { 
      id: 'subject_all', 
      title: 'Well-Rounded', 
      desc: 'Study all subjects at least once', 
      icon: Target, 
      progress: 40,
      achieved: false,
      color: 'text-indigo-500 bg-indigo-500/10'
    }
  ];

  return (
    <div className="space-y-10 pb-10">
       <div className="flex flex-col items-center justify-center text-center py-10 space-y-4">
          <div className="relative">
            <div className="absolute -inset-4 bg-primary/20 blur-2xl rounded-full" />
            <Trophy className="w-16 h-16 text-primary relative z-10" />
          </div>
          <h2 className="text-4xl font-black tracking-tighter">Your Achievements</h2>
          <p className="max-w-md text-muted-foreground font-medium">Keep hitting your goals to unlock exclusive badges and level up your academic profile.</p>
       </div>

       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
         {ACHIEVEMENTS.map((a, i) => (
           <motion.div
             key={a.id}
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: i * 0.1 }}
           >
             <Card className={cn(
               "border-none relative overflow-hidden transition-all duration-500",
               a.achieved ? "bg-white dark:bg-slate-900 shadow-xl" : "bg-slate-50 dark:bg-slate-900/40 opacity-70 grayscale"
             )}>
                <CardContent className="p-8">
                  <div className="flex flex-col items-center text-center space-y-4">
                     <div className={cn("p-4 rounded-full transition-transform duration-500", a.color, a.achieved ? "scale-110" : "")}>
                       <a.icon className={cn("w-8 h-8", a.achieved ? "animate-pulse" : "")} />
                     </div>
                     <div className="space-y-1">
                        <h4 className="font-extrabold text-xl">{a.title}</h4>
                        <p className="text-sm text-muted-foreground">{a.desc}</p>
                     </div>
                     
                     <div className="w-full space-y-2 mt-4">
                        <div className="flex justify-between text-[10px] font-black uppercase tracking-widest opacity-50">
                           <span>Progress</span>
                           <span>{Math.round(a.progress)}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                           <motion.div 
                             initial={{ width: 0 }}
                             animate={{ width: `${Math.min(100, a.progress)}%` }}
                             className={cn("h-full", a.color.split(' ')[1])} 
                           />
                        </div>
                     </div>

                     {a.achieved && (
                       <div className="absolute top-4 right-4">
                         <div className="bg-primary/20 p-2 rounded-full backdrop-blur-sm">
                           <Award className="w-4 h-4 text-primary" />
                         </div>
                       </div>
                     )}
                  </div>
                </CardContent>
                
                {!a.achieved && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/5 dark:bg-white/5 backdrop-blur-[1px] pointer-events-none">
                     <div className="bg-white/90 dark:bg-black/90 px-4 py-1.5 rounded-full border shadow-xl flex items-center gap-2">
                        <Star className="w-3 h-3 text-muted-foreground" />
                        <span className="text-[10px] font-bold uppercase tracking-widest opacity-50">Locked</span>
                     </div>
                  </div>
                )}
             </Card>
           </motion.div>
         ))}
       </div>
    </div>
  );
};

const CheckCircle = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="3" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
