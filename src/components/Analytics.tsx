import React from 'react';
import { useData } from '../context/DataContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { Trophy, Target, TrendingUp, Clock, Calendar } from 'lucide-react';
import { format, subDays, startOfWeek, endOfWeek, eachDayOfInterval } from 'date-fns';

export const Analytics: React.FC = () => {
  const { sessions, subjects } = useData();

  // Prepare Pie Chart Data (Time per Subject)
  const pieData = subjects.map(subject => {
    const totalSubjectTime = sessions
      .filter(s => s.subjectId === subject.id && s.type === 'focus')
      .reduce((acc, curr) => acc + curr.duration, 0);
    
    return {
      name: subject.name,
      value: Math.round(totalSubjectTime / 60), // in minutes
      color: subject.color
    };
  }).filter(d => d.value > 0);

  // Prepare Weekly Activity Data
  const last7Days = eachDayOfInterval({
    start: subDays(new Date(), 6),
    end: new Date()
  });

  const weeklyData = last7Days.map(day => {
    const dayStr = format(day, 'yyyy-MM-dd');
    const dayTime = sessions
      .filter(s => s.timestamp.startsWith(dayStr) && s.type === 'focus')
      .reduce((acc, curr) => acc + curr.duration, 0);
    
    return {
      name: format(day, 'EEE'),
      minutes: Math.round(dayTime / 60)
    };
  });

  const totalMinutes = pieData.reduce((acc, curr) => acc + curr.value, 0);
  const mostStudiedSubject = [...pieData].sort((a, b) => b.value - a.value)[0];

  return (
    <div className="space-y-8 pb-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          {/* Weekly Activity Area Chart */}
          <Card className="border-none shadow-xl shadow-slate-200/50 dark:shadow-none bg-white dark:bg-slate-900 overflow-hidden">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Focus Intensity</CardTitle>
                  <CardDescription>Minutes focused over the last 7 days</CardDescription>
                </div>
                <TrendingUp className="w-5 h-5 text-primary opacity-50" />
              </div>
            </CardHeader>
            <CardContent className="h-[300px] w-full pr-6">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyData}>
                  <defs>
                    <linearGradient id="colorMin" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 500 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 500 }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    itemStyle={{ fontWeight: 700, color: 'var(--primary)' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="minutes" 
                    stroke="var(--primary)" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorMin)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
             <Card className="border-none bg-primary/5 p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-xs font-bold text-primary uppercase tracking-widest">Total Focus</p>
                  <h4 className="text-2xl font-black">{(totalMinutes / 60).toFixed(1)} Hours</h4>
                </div>
             </Card>
             <Card className="border-none bg-purple-500/5 p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-purple-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
                  <Trophy className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-xs font-bold text-purple-500 uppercase tracking-widest">Top Subject</p>
                  <h4 className="text-2xl font-black">{mostStudiedSubject?.name || 'N/A'}</h4>
                </div>
             </Card>
          </div>
        </div>

        {/* Pie Chart Subject Distribution */}
        <Card className="border-none shadow-xl shadow-slate-200/50 dark:shadow-none bg-white dark:bg-slate-900">
          <CardHeader>
            <CardTitle>Subject Distribution</CardTitle>
            <CardDescription>Time allocated per subject</CardDescription>
          </CardHeader>
          <CardContent className="h-[400px] flex flex-col justify-center items-center">
            {pieData.length > 0 ? (
              <>
                <ResponsiveContainer width="100%" height="80%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={8}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="w-full space-y-2 mt-4 px-4 overflow-y-auto max-h-[150px]">
                  {pieData.map(item => (
                    <div key={item.name} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="font-medium">{item.name}</span>
                      </div>
                      <span className="text-muted-foreground font-mono">{item.value}m</span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center p-10 opacity-50">
                <div className="bg-slate-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                   <Target className="w-6 h-6" />
                </div>
                <p className="text-sm font-medium">Log your first study session to see analytics!</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Progress to Goals */}
      <section className="space-y-4">
        <h3 className="font-bold text-xl px-2">Weekly Goal Progress</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {subjects.map(subject => {
            const subjectTime = sessions
              .filter(s => s.subjectId === subject.id && s.type === 'focus')
              .reduce((acc, curr) => acc + curr.duration, 0);
            const hours = subjectTime / 3600;
            const progress = (hours / subject.goalHours) * 100;

            return (
              <Card key={subject.id} className="border-none shadow-sm hover:translate-y-[-4px] transition-all">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-bold text-sm">{subject.name}</span>
                    <span className={`text-[10px] font-black px-2 py-1 rounded bg-slate-100 dark:bg-slate-800`}>
                      {Math.round(progress)}%
                    </span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full transition-all duration-1000 ease-out" 
                      style={{ width: `${Math.min(100, progress)}%`, backgroundColor: subject.color }} 
                    />
                  </div>
                  <div className="flex justify-between items-center mt-3 text-[10px] text-muted-foreground font-bold tracking-tight">
                    <span>{hours.toFixed(1)}h COMPLETED</span>
                    <span>{subject.goalHours}h GOAL</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
};
