import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { 
  Trophy, 
  Flame, 
  Target, 
  Clock, 
  Zap, 
  BrainCircuit, 
  CheckCircle2,
  CalendarDays
} from 'lucide-react';
import { getStudySuggestions } from '../services/geminiService';
import { format } from 'date-fns';
import { motion } from 'motion/react';

const MOTIVATIONAL_QUOTES = [
  "The secret of getting ahead is getting started.",
  "Your passion is waiting for your courage to catch up.",
  "Success is the sum of small efforts, repeated day in and day out.",
  "Don't wish it were easier; wish you were better.",
  "Focus on being productive instead of busy.",
  "The expert in anything was once a beginner.",
];

export const Dashboard: React.FC = () => {
  const { streak, tasks, totalFocusTime, subjects, currentUser } = useData();
  const [suggestions, setSuggestions] = useState<string | null>(null);
  const [loadingAI, setLoadingAI] = useState(false);
  const [quote, setQuote] = useState("");

  useEffect(() => {
    setQuote(MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)]);
    const fetchAI = async () => {
      setLoadingAI(true);
      const tips = await getStudySuggestions({ 
        tasks, 
        subjects, 
        sessions: [] // will be passed from state in real app
      });
      setSuggestions(tips);
      setLoadingAI(false);
    };
    fetchAI();
  }, []);

  const completedTasks = tasks.filter(t => t.completed).length;
  const pendingTasks = tasks.filter(t => !t.completed);
  const progressPercent = tasks.length > 0 ? (completedTasks / tasks.length) * 100 : 0;
  const hoursFocused = (totalFocusTime / 3600).toFixed(1);

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Welcome back, <span className="text-primary underline decoration-primary/30 underline-offset-4 font-extrabold">{currentUser?.name || 'Scholar'}!</span>
          </h2>
          <p className="text-muted-foreground mt-1 flex items-center gap-2">
            <CalendarDays className="w-4 h-4" />
            {format(new Date(), 'EEEE, MMMM do')}
          </p>
        </div>

        <div className="hidden lg:block max-w-xs text-right">
           <p className="text-xs italic text-muted-foreground leading-tight">
             &ldquo;{quote}&rdquo;
           </p>
        </div>
        
        <div className="flex items-center gap-4">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 px-4 py-2 bg-orange-500/10 text-orange-600 dark:text-orange-400 rounded-full border border-orange-500/20 shadow-sm shadow-orange-500/10"
          >
            <Flame className="w-5 h-5 fill-current animate-bounce" />
            <span className="font-bold">{streak} Day Streak</span>
          </motion.div>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Study Hours', value: `${hoursFocused}h`, icon: Clock, desc: 'Focus time today', color: 'bg-blue-500' },
          { label: 'Completed Tasks', value: `${completedTasks}`, icon: CheckCircle2, desc: `out of ${tasks.length} total`, color: 'bg-emerald-500' },
          { label: 'Study Streak', value: streak, icon: Flame, desc: 'Continuous days', color: 'bg-orange-500' },
          { label: 'Achievement Score', value: (streak * 10 + completedTasks * 5), icon: Trophy, desc: 'Points earned', color: 'bg-purple-500' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="overflow-hidden border-none shadow-md shadow-slate-200/50 dark:shadow-black/50">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">{stat.label}</p>
                    <h3 className="text-2xl font-bold">{stat.value}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{stat.desc}</p>
                  </div>
                  <div className={`p-3 rounded-2xl ${stat.color} text-white shadow-xl shadow-${stat.color.split('-')[1]}-500/20`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Progress vs AI Tips */}
        <Card className="lg:col-span-2 glass-card border-none">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl">Daily Productivity</CardTitle>
                <CardDescription>Estimated progress based on your tasks</CardDescription>
              </div>
              <Target className="w-6 h-6 text-primary opacity-50" />
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-primary">{Math.round(progressPercent)}% Overall Completion</span>
                <span className="text-muted-foreground">{completedTasks}/{tasks.length} Tasks Done</span>
              </div>
              <Progress value={progressPercent} className="h-4 rounded-full bg-slate-100 dark:bg-slate-800" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              {subjects.slice(0, 4).map(subject => (
                <div key={subject.id} className="p-4 rounded-2xl bg-white/50 dark:bg-white/5 border border-slate-100 dark:border-white/5 hover:border-primary/20 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-bold">{subject.name}</span>
                    <Badge variant="outline" className="text-[10px] uppercase font-mono tracking-widest">{subject.goalHours}h Goal</Badge>
                  </div>
                  <div className="flex items-center gap-3">
                    <Progress value={45} className="h-1.5 flex-1" />
                    <span className="text-[10px] font-medium text-muted-foreground whitespace-nowrap">4.5h left</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Insight Card */}
        <Card className="border-none shadow-xl shadow-primary/5 bg-gradient-to-br from-primary/5 to-transparent relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <BrainCircuit className="w-32 h-32 rotate-12" />
          </div>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Zap className="w-5 h-5 fill-current" />
              Smart Study AI
            </CardTitle>
            <CardDescription>Personalized productivity insights</CardDescription>
          </CardHeader>
          <CardContent>
            {loadingAI ? (
              <div className="space-y-3">
                <div className="h-4 bg-primary/10 rounded w-3/4 animate-pulse" />
                <div className="h-4 bg-primary/10 rounded w-full animate-pulse" />
                <div className="h-4 bg-primary/10 rounded w-2/3 animate-pulse" />
              </div>
            ) : (
              <div className="prose prose-sm dark:prose-invert">
                {suggestions ? (
                  <div className="text-sm space-y-4 leading-relaxed whitespace-pre-wrap">
                    {suggestions}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground italic">No suggestions available yet. Start studying to generate data!</p>
                )}
              </div>
            )}
            <button className="w-full mt-6 py-2 rounded-xl text-xs font-bold uppercase tracking-tighter bg-primary text-primary-foreground hover:opacity-90 transition-opacity shadow-lg shadow-primary/20">
              Refresh Suggestions
            </button>
          </CardContent>
        </Card>
      </div>

      {/* Pending Tasks & Quick View */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-10">
        <Card className="glass-card border-none">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Pending Missions</CardTitle>
              <CardDescription>Your most important tasks for today</CardDescription>
            </div>
            <Badge className="bg-primary/10 text-primary hover:bg-primary/20 transition-colors border-none py-1">
              {pendingTasks.length} Pending
            </Badge>
          </CardHeader>
          <CardContent className="space-y-4">
            {pendingTasks.slice(0, 5).map(task => (
              <div key={task.id} className="flex items-center gap-4 p-3 rounded-xl bg-white/50 dark:bg-white/5 border border-slate-100 dark:border-white/5">
                <div className={`w-1.5 h-10 rounded-full ${task.priority === 'high' ? 'bg-rose-500' : task.priority === 'medium' ? 'bg-amber-500' : 'bg-blue-500'}`} />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold truncate">{task.title}</h4>
                  <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{task.category}</span>
                </div>
                <div className="flex flex-col items-end">
                   <span className="text-[10px] font-bold opacity-50 uppercase">{format(new Date(task.dueDate), 'MMM d')}</span>
                   <Badge variant="ghost" className="text-[8px] uppercase tracking-tighter p-0">{task.priority}</Badge>
                </div>
              </div>
            ))}
            {pendingTasks.length === 0 && (
              <div className="text-center py-6 opacity-50 text-sm font-medium">
                No pending tasks. Great job!
              </div>
            )}
            {pendingTasks.length > 5 && (
              <p className="text-center text-[10px] font-black tracking-widest text-muted-foreground uppercase opacity-50">
                + {pendingTasks.length - 5} more tasks
              </p>
            )}
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl shadow-slate-200/50 dark:shadow-none bg-white dark:bg-slate-900 overflow-hidden relative">
           <CardHeader>
              <CardTitle>Quick Insights</CardTitle>
              <CardDescription>Your performance summary</CardDescription>
           </CardHeader>
           <CardContent className="flex flex-col items-center justify-center p-10 h-full relative z-10">
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-primary/20 blur-3xl animate-pulse" />
                <div className="relative w-32 h-32 rounded-full border-[10px] border-primary flex items-center justify-center">
                  <span className="text-3xl font-black">{streak}</span>
                </div>
              </div>
              <p className="text-lg font-bold">Continuous Mastery</p>
              <p className="text-sm text-muted-foreground text-center mt-2 px-6">You have maintained a {streak} day streak. Keep pushing your limits!</p>
           </CardContent>
           <div className="absolute top-0 right-0 p-4 rotate-12 opacity-[0.03]">
              <Trophy className="w-40 h-40" />
           </div>
        </Card>
      </div>
    </div>
  );
};
