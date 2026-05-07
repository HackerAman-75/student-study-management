import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Plus, Trash2, Library, Palette, Target } from 'lucide-react';
import { toast } from 'sonner';

export const Settings: React.FC = () => {
  const { subjects, addSubject, deleteSubject } = useData();
  const [newSubName, setNewSubName] = useState('');
  const [newSubColor, setNewSubColor] = useState('#8b5cf6');
  const [newSubGoal, setNewSubGoal] = useState(10);

  const handleAddSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubName.trim()) return;
    
    addSubject({
      name: newSubName,
      color: newSubColor,
      goalHours: newSubGoal
    });
    setNewSubName('');
    toast.success(`Subject ${newSubName} added!`);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <h2 className="text-3xl font-extrabold tracking-tight">Subject Management</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1 glass-card border-none">
          <CardHeader>
            <CardTitle className="text-xl">Add Subject</CardTitle>
            <CardDescription>Define a new study area</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddSubject} className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest opacity-50">Name</label>
                <Input 
                  value={newSubName}
                  onChange={(e) => setNewSubName(e.target.value)}
                  placeholder="e.g. Advanced AI"
                  className="rounded-xl bg-white/50 dark:bg-white/5 border-none shadow-inner"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest opacity-50">Theme Color</label>
                <div className="flex items-center gap-4">
                  <Input 
                    type="color" 
                    value={newSubColor} 
                    onChange={(e) => setNewSubColor(e.target.value)}
                    className="w-12 h-12 p-1 rounded-xl border-none bg-transparent cursor-pointer"
                  />
                  <span className="font-mono text-sm opacity-50">{newSubColor}</span>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest opacity-50">Hours Goal / Week</label>
                <Input 
                  type="number" 
                  value={newSubGoal}
                  onChange={(e) => setNewSubGoal(Number(e.target.value))}
                  className="rounded-xl bg-white/50 dark:bg-white/5 border-none shadow-inner"
                />
              </div>
              <Button type="submit" className="w-full h-12 rounded-xl font-bold shadow-lg shadow-primary/20">
                <Plus className="w-4 h-4 mr-2" />
                Add Subject
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="md:col-span-2 glass-card border-none">
          <CardHeader>
            <CardTitle className="text-xl">Active Subjects</CardTitle>
            <CardDescription>Manage your current curriculum</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {subjects.map(subject => (
                <div 
                  key={subject.id} 
                  className="p-4 rounded-2xl bg-white/50 dark:bg-white/5 border border-slate-100 dark:border-white/5 group relative overflow-hidden transition-all hover:shadow-lg"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: subject.color }} />
                    <h4 className="font-bold">{subject.name}</h4>
                  </div>
                  <div className="flex items-center justify-between text-xs font-bold text-muted-foreground uppercase tracking-widest">
                    <span>Goal: {subject.goalHours}h</span>
                    <button 
                      onClick={() => deleteSubject(subject.id)}
                      className="opacity-0 group-hover:opacity-100 text-destructive hover:scale-110 transition-all p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="absolute right-[-10px] bottom-[-10%] opacity-[0.03] rotate-12">
                    <Library className="w-20 h-20" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
