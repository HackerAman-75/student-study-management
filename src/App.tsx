import { useState } from 'react';
import { DataProvider, useData } from './context/DataContext';
import { Sidebar } from './components/Sidebar';
import { Toaster } from 'sonner';
import { Dashboard } from './components/Dashboard';
import { TaskManager } from './components/TaskManager';
import { PomodoroTimer } from './components/PomodoroTimer';
import { Analytics } from './components/Analytics';
import { Deadlines } from './components/Deadlines';
import { Achievements } from './components/Achievements';
import { Auth } from './components/Auth';
import { Settings } from './components/Settings';
import { motion, AnimatePresence } from 'motion/react';

function AppContent() {
  const { currentUser } = useData();
  const [activeTab, setActiveTab] = useState('dashboard');

  if (!currentUser) return <Auth />;

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'tasks': return <TaskManager />;
      case 'timer': return <PomodoroTimer />;
      case 'deadlines': return <Deadlines />;
      case 'analytics': return <Analytics />;
      case 'awards': return <Achievements />;
      case 'settings': return <Settings />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-[#F8FAFC] dark:bg-[#020617] text-foreground font-sans selection:bg-primary/20">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 overflow-y-auto overflow-x-hidden p-6 md:p-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="max-w-7xl mx-auto"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
      
      <Toaster position="top-right" expand={false} richColors />
    </div>
  );
}

export default function App() {
  return (
    <DataProvider>
      <AppContent />
    </DataProvider>
  );
}

