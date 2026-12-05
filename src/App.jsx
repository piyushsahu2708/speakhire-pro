import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import PracticeModules from './pages/PracticeModules';
import MockAssessments from './pages/MockAssessments';
import AuthPage from './pages/AuthPage';

const API_BASE = import.meta.env.VITE_API_URL || 'https://APNA-RENDER-URL.onrender.com';

export default function App() {
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedModule, setSelectedModule] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState(null);

  // Page load hone par check karein ki user pehle se logged in hai ya nahi
  useEffect(() => {
    const token = localStorage.getItem('speakhire_token');
    if (!token) {
      setLoadingUser(false);
      return;
    }

    fetch(`${API_BASE}/api/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((userData) => setUser(userData))
      .catch(() => localStorage.removeItem('speakhire_token'))
      .finally(() => setLoadingUser(false));
  }, []);

  // Practice ke baad XP & Coins MongoDB mein save karein
  const handleEarnXp = async (points) => {
    const token = localStorage.getItem('speakhire_token');
    if (!token) return;

    try {
      const res = await fetch(`${API_BASE}/api/progress/xp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ xpEarned: points, coinsEarned: 10, minsPracticed: 2 }),
      });
      if (res.ok) {
        const updatedUser = await res.json();
        setUser(updatedUser);
      }
    } catch (err) {
      console.error('Failed to sync XP:', err);
    }
  };

  // Mock Test complete hone par score MongoDB mein save karein
  const handleCompleteMock = async (newRecord) => {
    const token = localStorage.getItem('speakhire_token');
    if (!token) return;

    try {
      const res = await fetch(`${API_BASE}/api/progress/mock`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          company: newRecord.company,
          score: newRecord.score,
          feedback: newRecord.feedback,
        }),
      });
      if (res.ok) {
        const updatedUser = await res.json();
        setUser(updatedUser);
      }
    } catch (err) {
      console.error('Failed to save mock score:', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('speakhire_token');
    setUser(null);
    setActiveTab('dashboard');
  };

  const handleStartPractice = (moduleName) => {
    setSelectedModule(moduleName);
    setActiveTab('practice');
  };

  const handleStartMock = (companyName) => {
    setSelectedCompany(companyName);
    setActiveTab('mocks');
  };

  if (loadingUser) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-300 flex items-center justify-center text-sm">
        Loading SpeakHire Pro...
      </div>
    );
  }

  if (!user) {
    return <AuthPage onAuthSuccess={(userData) => setUser(userData)} />;
  }

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
        onLogout={handleLogout}
      />

      <main className="flex-1 p-6 overflow-y-auto">
        {activeTab === 'dashboard' && (
          <Dashboard
            user={user}
            onStartPractice={handleStartPractice}
            onStartMock={handleStartMock}
          />
        )}
        {activeTab === 'practice' && (
          <PracticeModules initialModule={selectedModule} onEarnXp={handleEarnXp} />
        )}
        {activeTab === 'mocks' && (
          <MockAssessments
            initialCompany={selectedCompany}
            onCompleteMock={handleCompleteMock}
          />
        )}
      </main>
    </div>
  );
}