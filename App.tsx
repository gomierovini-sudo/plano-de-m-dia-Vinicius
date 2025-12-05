import React, { useState } from 'react';
import Sidebar from './components/Layout/Sidebar';
import DashboardView from './components/Views/DashboardView';
import CalendarView from './components/Views/CalendarView';
import AdsView from './components/Views/AdsView';
import AiAssistantView from './components/Views/AiAssistantView';
import { Task, ViewState } from './types';
import { INITIAL_TASKS, WEEKLY_SCHEDULE, AD_CAMPAIGNS } from './constants';
import { Menu } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => 
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView tasks={tasks} toggleTask={toggleTask} />;
      case 'calendar':
        return <CalendarView schedule={WEEKLY_SCHEDULE} />;
      case 'ads':
        return <AdsView campaigns={AD_CAMPAIGNS} />;
      case 'ai-assistant':
        return <AiAssistantView />;
      default:
        return <DashboardView tasks={tasks} toggleTask={toggleTask} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      <Sidebar 
        currentView={currentView} 
        onChangeView={setCurrentView} 
        isOpen={isSidebarOpen}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      <main className="flex-1 lg:ml-64 transition-all duration-300">
        {/* Mobile Header */}
        <div className="lg:hidden h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sticky top-0 z-10">
          <div className="flex items-center gap-2">
             <span className="bg-orange-600 text-white p-1 rounded-md font-bold text-sm">NP</span>
             <span className="font-bold text-slate-800">Neco's Manager</span>
          </div>
          <button onClick={() => setIsSidebarOpen(true)} className="text-slate-600 p-2 hover:bg-slate-50 rounded-lg">
            <Menu size={24} />
          </button>
        </div>

        {/* Content Area */}
        <div className="p-4 sm:p-8">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
