import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Calendar } from './ui/calendar';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { 
  Calendar as CalendarIcon, 
  MapPin, 
  Clock, 
  AlertTriangle,
  Plus,
  ArrowRight
} from 'lucide-react';
import { format, isSameDay } from 'date-fns';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export const Deadlines: React.FC = () => {
  const { tasks, addTask, subjects } = useData();
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [showAdd, setShowAdd] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState(subjects[0]?.name || 'General');
  const [newPriority, setNewPriority] = useState<'low' | 'medium' | 'high'>('medium');

  const deadlineTasks = tasks.filter(t => !t.completed).sort((a,b) => 
    new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
  );

  const selectedDateTasks = deadlineTasks.filter(t => 
    date && isSameDay(new Date(t.dueDate), date)
  );

  const handleCreateDeadline = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !date) return;
    
    addTask({
      title: newTitle,
      category: newCategory,
      priority: newPriority,
      completed: false,
      dueDate: date.toISOString(),
    });
    
    setNewTitle('');
    setShowAdd(false);
    toast.success('Deadline saved successfully!');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10">
      {/* Calendar Column */}
      <div className="lg:col-span-5 space-y-6">
        <h2 className="text-3xl font-extrabold tracking-tight">Academic Calendar</h2>
        <Card className="glass border-none shadow-2xl p-4">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-xl w-full"
            modifiers={{
              hasDeadline: tasks.map(t => new Date(t.dueDate))
            }}
            modifiersClassNames={{
              hasDeadline: "bg-primary/20 text-primary font-bold rounded-lg"
            }}
          />
        </Card>

        <AnimatePresence>
          {showAdd && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <Card className="glass-card border-none p-6 space-y-4">
                <h4 className="font-bold flex items-center gap-2">
                  <Plus className="w-4 h-4 text-primary" />
                  New Deadline on {date ? format(date, 'MMM d') : 'selected date'}
                </h4>
                <form onSubmit={handleCreateDeadline} className="space-y-4">
                  <Input 
                    placeholder="Event Title..." 
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="rounded-xl bg-white/50 dark:bg-white/5 border-none shadow-inner"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <select 
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="p-2 rounded-xl bg-white/50 dark:bg-white/5 border-none text-xs font-bold uppercase tracking-widest outline-none"
                    >
                      <option value="General">General</option>
                      {subjects.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                    </select>
                    <select 
                      value={newPriority}
                      onChange={(e) => setNewPriority(e.target.value as any)}
                      className="p-2 rounded-xl bg-white/50 dark:bg-white/5 border-none text-xs font-bold uppercase tracking-widest outline-none"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                  <div className="flex gap-2">
                    <Button type="button" variant="ghost" onClick={() => setShowAdd(false)} className="flex-1 rounded-xl">Cancel</Button>
                    <Button type="submit" className="flex-1 rounded-xl shadow-lg shadow-primary/20">Save</Button>
                  </div>
                </form>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        <Card className="border-none bg-primary text-primary-foreground p-6 rounded-3xl relative overflow-hidden group">
           <div className="relative z-10">
             <h4 className="text-xl font-bold mb-2">Study Efficiency</h4>
             <p className="text-sm opacity-80 mb-6">You're 15% more productive in the mornings. Plan high-priority tasks then!</p>
             <button className="px-6 py-2 bg-white text-primary rounded-xl text-xs font-bold uppercase tracking-widest shadow-xl shadow-black/10">
               View Patterns
             </button>
           </div>
           <MapPin className="absolute -bottom-6 -right-6 w-32 h-32 opacity-10 group-hover:scale-110 transition-transform" />
        </Card>
      </div>

      {/* Deadlines List Column */}
      <div className="lg:col-span-7 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-xl px-2">Upcoming Deadlines</h3>
          <button 
            onClick={() => setShowAdd(true)}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary hover:opacity-80 transition-opacity"
          >
            <Plus className="w-4 h-4" />
            Add Event
          </button>
        </div>

        <div className="space-y-4">
          {selectedDateTasks.length > 0 ? (
            <div className="bg-primary/5 p-4 rounded-2xl border border-primary/10 mb-6">
               <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Schedule for {format(date!, 'PP')}</p>
               <p className="text-sm font-medium">{selectedDateTasks.length} events found.</p>
            </div>
          ) : null}

          {deadlineTasks.map((task, i) => (
            <motion.div 
              key={task.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className={cn(
                "border-none shadow-sm group hover:shadow-md transition-all cursor-pointer overflow-hidden",
                date && isSameDay(new Date(task.dueDate), date) ? "ring-2 ring-primary ring-offset-2" : ""
              )}>
                <CardContent className="p-0 flex flex-col sm:flex-row h-full">
                  <div className={cn(
                    "sm:w-32 flex flex-col items-center justify-center p-4",
                    task.priority === 'high' ? "bg-rose-50 dark:bg-rose-950/20" : "bg-slate-50 dark:bg-slate-900"
                  )}>
                    <span className="text-xs font-black uppercase tracking-tighter opacity-50">{format(new Date(task.dueDate), 'MMM')}</span>
                    <span className="text-3xl font-black tabular-nums">{format(new Date(task.dueDate), 'd')}</span>
                    <span className="text-[10px] font-black uppercase opacity-50">{format(new Date(task.dueDate), 'EEE')}</span>
                  </div>

                  <div className="flex-1 p-5 flex flex-col justify-center gap-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="font-bold text-lg group-hover:text-primary transition-colors">{task.title}</h4>
                        <div className="flex items-center gap-3 mt-1">
                           <span className="text-xs text-muted-foreground flex items-center gap-1">
                             <Clock className="w-3 h-3" />
                             {format(new Date(task.dueDate), 'hh:mm a')}
                           </span>
                           <Badge variant="secondary" className="text-[8px] uppercase tracking-widest">{task.category}</Badge>
                        </div>
                      </div>
                      
                      {task.priority === 'high' && (
                        <div className="animate-pulse">
                          <AlertTriangle className="w-5 h-5 text-rose-500" />
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}

          {deadlineTasks.length === 0 && (
            <div className="py-20 text-center opacity-50">
              <CalendarIcon className="w-12 h-12 mx-auto mb-4" />
              <p className="font-medium text-sm">No upcoming deadlines. You're all clear!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
