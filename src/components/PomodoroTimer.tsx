import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useData } from '../context/DataContext';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Coffee, 
  Brain, 
  Settings2,
  Volume2,
  VolumeX,
  Plus,
  Minus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

type TimerMode = 'focus' | 'shortBreak' | 'longBreak';

const MODE_CONFIG = {
  focus: { label: 'Focus Time', duration: 25 * 60, color: 'text-primary', bg: 'bg-primary/10', icon: Brain },
  shortBreak: { label: 'Short Break', duration: 5 * 60, color: 'text-emerald-500', bg: 'bg-emerald-500/10', icon: Coffee },
  longBreak: { label: 'Long Break', duration: 15 * 60, color: 'text-blue-500', bg: 'bg-blue-500/10', icon: Coffee },
};

export const PomodoroTimer: React.FC = () => {
  const { addSession, subjects } = useData();
  const [mode, setMode] = useState<TimerMode>('focus');
  const [timeLeft, setTimeLeft] = useState(MODE_CONFIG.focus.duration);
  const [isActive, setIsActive] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [selectedSubjectId, setSelectedSubjectId] = useState(subjects[0]?.id || '');
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const resetTimer = useCallback(() => {
    setIsActive(false);
    setTimeLeft(MODE_CONFIG[mode].duration);
    if (timerRef.current) clearInterval(timerRef.current);
  }, [mode]);

  useEffect(() => {
    resetTimer();
  }, [mode, resetTimer]);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleTimerComplete();
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft]);

  const handleTimerComplete = () => {
    setIsActive(false);
    if (soundEnabled) {
      const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3');
      audio.play().catch(e => console.log('Audio blocked', e));
    }

    if (mode === 'focus') {
      addSession({
        subjectId: selectedSubjectId,
        duration: MODE_CONFIG.focus.duration,
        type: 'focus'
      });
      toast.success('Focus session completed! Time for a break.');
      setMode('shortBreak');
    } else {
      toast.info('Break ended! Ready to focus?');
      setMode('focus');
    }
  };

  const toggleTimer = () => setIsActive(!isActive);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = (timeLeft / MODE_CONFIG[mode].duration) * 100;
  const CurrentIcon = MODE_CONFIG[mode].icon;

  return (
    <div className="max-w-2xl mx-auto space-y-8 py-10">
      <div className="flex flex-col items-center gap-6">
        {/* Mode Selector */}
        <div className="flex p-1.5 bg-slate-100 dark:bg-slate-900 rounded-2xl gap-1">
          {(Object.keys(MODE_CONFIG) as TimerMode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={cn(
                "px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
                mode === m 
                  ? "bg-white dark:bg-slate-800 shadow-xl shadow-black/5 text-foreground" 
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {m.replace(/([A-Z])/g, ' $1')}
            </button>
          ))}
        </div>

        {/* Timer Main Card */}
        <Card className="w-full glass shadow-2xl border-none p-10 relative overflow-hidden flex flex-col items-center justify-center min-h-[400px]">
          <div className="absolute top-0 left-0 w-full h-1 bg-slate-100 dark:bg-slate-800">
             <motion.div 
               initial={{ width: '100%' }}
               animate={{ width: `${progress}%` }}
               className={cn("h-full transition-all", MODE_CONFIG[mode].color.replace('text', 'bg'))}
             />
          </div>

          <div className="absolute top-6 right-6 flex items-center gap-2">
            <button 
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-muted-foreground"
            >
              {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </button>
            <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-muted-foreground">
              <Settings2 className="w-5 h-5" />
            </button>
          </div>

          <div className="relative z-10 flex flex-col items-center">
            <motion.div 
              key={mode}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={cn("p-4 rounded-3xl mb-8", MODE_CONFIG[mode].bg)}
            >
              <CurrentIcon className={cn("w-10 h-10", MODE_CONFIG[mode].color)} />
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.h2 
                key={timeLeft}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-[120px] font-black leading-none tracking-tighter tabular-nums mb-4"
              >
                {formatTime(timeLeft)}
              </motion.h2>
            </AnimatePresence>
            
            <p className={cn("text-lg font-bold uppercase tracking-[0.3em] mb-10 opacity-70", MODE_CONFIG[mode].color)}>
              {MODE_CONFIG[mode].label}
            </p>

            <div className="flex items-center gap-6">
              <Button 
                variant="outline" 
                size="icon" 
                onClick={resetTimer}
                className="w-16 h-16 rounded-3xl border-2 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <RotateCcw className="w-6 h-6" />
              </Button>

              <Button 
                size="lg" 
                onClick={toggleTimer}
                className={cn(
                  "w-32 h-20 rounded-3xl text-2xl shadow-2xl transition-all active:scale-95",
                  isActive ? "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white" : "bg-primary text-white shadow-primary/30"
                )}
              >
                {isActive ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current" />}
              </Button>

              <div className="w-16 flex flex-col gap-2">
                <Button variant="ghost" size="icon" onClick={() => setTimeLeft(t => t + 60)} className="h-7 w-16 rounded-lg opacity-50 hover:opacity-100">
                  <Plus className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => setTimeLeft(t => Math.max(0, t - 60))}  className="h-7 w-16 rounded-lg opacity-50 hover:opacity-100">
                  <Minus className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Subject Context */}
        <div className="w-full flex items-center justify-between px-6 py-4 glass rounded-3xl border-none">
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Focusing On</span>
            <select 
              value={selectedSubjectId}
              onChange={(e) => setSelectedSubjectId(e.target.value)}
              className="bg-transparent font-bold text-lg outline-none"
            >
              {subjects.map(s => (
                <option key={s.id} value={s.id} className="text-foreground dark:bg-slate-900">{s.name}</option>
              ))}
            </select>
          </div>
          <div className="text-right">
             <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Daily Target</span>
             <p className="font-bold text-lg">3 / 8 Focus Blocks</p>
          </div>
        </div>
      </div>
    </div>
  );
};
