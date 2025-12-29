
import React, { useState, useEffect } from 'react';
import { Scanner } from './components/Scanner';
import { MetricsDisplay } from './components/MetricsDisplay';
import { Diary } from './components/Diary';
import { Reports } from './components/Reports';
import { FoodEntry, UserProfile, FoodMetrics } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'scan' | 'diary' | 'reports' | 'profile'>('scan');
  const [entries, setEntries] = useState<FoodEntry[]>([]);
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('pixel_food_profile');
    return saved ? JSON.parse(saved) : { name: 'Pixel User', age: 25, weight: 70 };
  });
  const [pendingScan, setPendingScan] = useState<{ metrics: FoodMetrics; image: string } | null>(null);

  // Persistence
  useEffect(() => {
    const savedEntries = localStorage.getItem('pixel_food_entries');
    if (savedEntries) setEntries(JSON.parse(savedEntries));
  }, []);

  useEffect(() => {
    localStorage.setItem('pixel_food_entries', JSON.stringify(entries));
  }, [entries]);

  useEffect(() => {
    localStorage.setItem('pixel_food_profile', JSON.stringify(profile));
  }, [profile]);

  const handleScanResult = (metrics: FoodMetrics, image: string) => {
    setPendingScan({ metrics, image });
  };

  const confirmLog = () => {
    if (pendingScan) {
      const newEntry: FoodEntry = {
        ...pendingScan.metrics,
        id: Math.random().toString(36).substr(2, 9),
        timestamp: Date.now(),
        image: pendingScan.image
      };
      setEntries([newEntry, ...entries]);
      setPendingScan(null);
      setActiveTab('diary');
    }
  };

  return (
    <div className="max-w-md mx-auto h-screen flex flex-col bg-gray-50 relative overflow-hidden">
      {/* Header */}
      <header className="p-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-indigo-600 tracking-tight">Pixel Food Pulse</h1>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Smart Nutrition</p>
        </div>
        <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-xl shadow-sm border border-indigo-200">
          👤
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden">
        {pendingScan ? (
          <div className="h-full overflow-y-auto animate-in slide-in-from-bottom duration-500">
            <MetricsDisplay 
              metrics={pendingScan.metrics} 
              onConfirm={confirmLog} 
              onCancel={() => setPendingScan(null)} 
            />
          </div>
        ) : (
          <>
            {activeTab === 'scan' && <Scanner onResult={handleScanResult} />}
            {activeTab === 'diary' && <Diary entries={entries} />}
            {activeTab === 'reports' && <Reports entries={entries} profile={profile} />}
            {activeTab === 'profile' && (
              <div className="p-6 space-y-6">
                <h2 className="text-2xl font-bold">Settings & Profile</h2>
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                    <label className="text-xs font-bold text-gray-400 uppercase block mb-1">Age</label>
                    <input 
                      type="number" 
                      value={profile.age} 
                      onChange={(e) => setProfile({...profile, age: parseInt(e.target.value)})}
                      className="w-full text-xl font-bold focus:outline-none" 
                    />
                  </div>
                  <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                    <label className="text-xs font-bold text-gray-400 uppercase block mb-1">Weight (kg)</label>
                    <input 
                      type="number" 
                      value={profile.weight} 
                      onChange={(e) => setProfile({...profile, weight: parseInt(e.target.value)})}
                      className="w-full text-xl font-bold focus:outline-none" 
                    />
                  </div>
                </div>
                <div className="bg-yellow-50 p-4 rounded-2xl border border-yellow-100">
                    <p className="text-sm font-bold text-yellow-700">🕒 Reminders Active</p>
                    <p className="text-xs text-yellow-600 mt-1">Notification alerts for Breakfast (8AM), Lunch (1PM), and Dinner (7PM) are enabled.</p>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* Bottom Tab Bar */}
      <nav className="tab-bar border-t bg-white/80 backdrop-blur-md flex justify-around p-4">
        <TabButton active={activeTab === 'scan'} onClick={() => setActiveTab('scan')} icon="📸" label="Scan" />
        <TabButton active={activeTab === 'diary'} onClick={() => setActiveTab('diary')} icon="📖" label="Diary" />
        <TabButton active={activeTab === 'reports'} onClick={() => setActiveTab('reports')} icon="📊" label="Stats" />
        <TabButton active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} icon="⚙️" label="Me" />
      </nav>

      {/* Daily Report Reminder Mock - Simulating 9PM Report UI */}
      {activeTab === 'reports' && entries.length > 0 && (
         <div className="absolute top-20 left-4 right-4 bg-black/90 text-white p-4 rounded-2xl flex justify-between items-center z-50 animate-bounce">
            <span className="text-xs font-bold">✨ Your 9PM Daily Recap is Ready!</span>
            <button className="text-[10px] bg-indigo-500 px-2 py-1 rounded-full font-bold uppercase">View Now</button>
         </div>
      )}
    </div>
  );
};

const TabButton = ({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: string, label: string }) => (
  <button onClick={onClick} className={`flex flex-col items-center transition-all ${active ? 'scale-110 text-indigo-600' : 'text-gray-400'}`}>
    <span className="text-2xl mb-1">{icon}</span>
    <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
  </button>
);

export default App;
