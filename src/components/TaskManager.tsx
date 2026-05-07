import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import { 
  Plus, 
  Trash2, 
  Calendar, 
  Tag, 
  Search, 
  SortAsc,
  AlertCircle
} from 'lucide-react';
import { Priority, Task } from '../types';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

export const TaskManager: React.FC = () => {
  const { tasks, addTask, updateTask, deleteTask } = useData();
  const [newTitle, setNewTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState('General');

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    
    addTask({
      title: newTitle,
      priority,
      category,
      completed: false,
      dueDate: new Date().toISOString(),
    });
    setNewTitle('');
  };

  const priorityOrder: Record<Priority, number> = { high: 0, medium: 1, low: 2 };
  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });

  const getPriorityColor = (p: Priority) => {
    switch (p) {
      case 'high': return 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20';
      case 'medium': return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20';
      case 'low': return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20';
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-3xl font-extrabold tracking-tight">Today&apos;s Focus</h2>
        <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 rounded-xl border">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input 
            placeholder="Search tasks..." 
            className="text-sm bg-transparent outline-none w-32 md:w-64"
          />
        </div>
      </div>

      {/* Add Task Form */}
      <Card className="glass shadow-xl border-none">
        <CardContent className="p-6">
          <form onSubmit={handleAddTask} className="flex flex-col md:flex-row items-end gap-4">
            <div className="flex-1 space-y-2 w-full">
              <label className="text-xs font-bold uppercase tracking-widest opacity-50 ml-1">Task Description</label>
              <Input 
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="What are we studying today?" 
                className="bg-white/50 dark:bg-white/5 border-none h-12 text-lg rounded-xl focus-visible:ring-primary shadow-inner"
              />
            </div>
            
            <div className="flex items-center gap-2 w-full md:w-auto">
              <div className="flex flex-col space-y-2 flex-1 md:flex-none">
                <label className="text-xs font-bold uppercase tracking-widest opacity-50 ml-1">Priority</label>
                <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                  {(['low', 'medium', 'high'] as Priority[]).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPriority(p)}
                      className={cn(
                        "px-3 py-2 text-[10px] font-black uppercase tracking-tighter rounded-lg transition-all",
                        priority === p ? "bg-white dark:bg-slate-700 shadow-sm" : "opacity-40 hover:opacity-100"
                      )}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              
              <Button type="submit" size="lg" className="h-12 px-8 rounded-xl shadow-lg shadow-primary/20 mt-6">
                <Plus className="w-5 h-5 mr-1" />
                Add
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Task List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <p className="text-sm text-muted-foreground font-medium">Showing {tasks.length} tasks</p>
          <div className="flex items-center gap-4">
             <button className="text-xs flex items-center gap-1 text-muted-foreground hover:text-primary">
               <SortAsc className="w-3 h-3" />
               Sort by Priority
             </button>
          </div>
        </div>

        <AnimatePresence mode="popLayout">
          {sortedTasks.map((task) => (
            <motion.div
              key={task.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <Card className={cn(
                "group relative overflow-hidden transition-all duration-300 border-none shadow-sm",
                task.completed ? "opacity-60 bg-slate-50 dark:bg-slate-900/50" : "bg-white dark:bg-slate-900 hover:shadow-xl hover:shadow-primary/5"
              )}>
                <CardContent className="p-4 flex items-center gap-4">
                  <div 
                    onClick={() => updateTask(task.id, { completed: !task.completed })}
                    className={cn(
                      "flex items-center justify-center w-8 h-8 rounded-full border-2 cursor-pointer transition-all",
                      task.completed 
                        ? "bg-primary border-primary text-white" 
                        : "border-slate-200 dark:border-slate-700 hover:border-primary/50"
                    )}
                  >
                    {task.completed && <CheckCircle2 className="w-5 h-5" />}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className={cn(
                      "font-semibold text-lg truncate transition-all",
                      task.completed && "line-through text-muted-foreground decoration-2"
                    )}>
                      {task.title}
                    </h4>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="flex items-center gap-1 text-xs text-muted-foreground font-medium uppercase tracking-widest">
                        <Tag className="w-3 h-3" />
                        {task.category}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground font-medium uppercase tracking-widest">
                        <Calendar className="w-3 h-3" />
                        {format(new Date(task.dueDate), 'MMM d')}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className={cn("px-3 py-1 font-black uppercase text-[9px] tracking-widest rounded-lg", getPriorityColor(task.priority))}>
                      {task.priority}
                    </Badge>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => deleteTask(task.id)}
                      className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-xl"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
                
                {/* Decorative Priority Sidebar */}
                <div className={cn(
                  "absolute h-full w-1 left-0 top-0",
                  task.priority === 'high' ? "bg-rose-500" : task.priority === 'medium' ? "bg-amber-500" : "bg-blue-500"
                )} />
              </Card>
            </motion.div>
          ))}
          
          {tasks.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-20 text-center">
              <div className="bg-slate-100 dark:bg-slate-800 w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-bold text-xl mb-1">No tasks for today</h3>
              <p className="text-muted-foreground text-sm">Add a task above to start your study flow.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const CheckCircle2 = ({ className }: { className?: string }) => (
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
