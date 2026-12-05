import React from 'react';
import { LayoutDashboard, Mic, Award, Sparkles, Flame, Coins, LogOut } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, user, onLogout }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'practice', label: 'Practice Modules', icon: Mic },
    { id: 'mocks', label: 'Mock Assessments', icon: Award },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 p-5 flex flex-col justify-between">
      <div className="space-y-8">
        <div className="flex items-center gap-2.5 px-2">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white leading-tight">SpeakHire Pro</h2>
            <p className="text-[11px] text-indigo-400 font-medium">{user?.tier || 'Placement Track'}</p>
          </div>
        </div>

        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition cursor-pointer ${
                  active
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3">
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Level {user?.gamification?.level || 1}</span>
            <span className="text-indigo-400 font-bold">{user?.gamification?.xp || 0} XP</span>
          </div>
          <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-800/80">
            <span className="flex items-center gap-1 text-amber-400 font-semibold">
              <Flame className="w-3.5 h-3.5" /> {user?.gamification?.streakDays || 1}d
            </span>
            <span className="flex items-center gap-1 text-yellow-400 font-semibold">
              <Coins className="w-3.5 h-3.5" /> {user?.gamification?.coins || 0}
            </span>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 py-2.5 bg-slate-800/70 hover:bg-rose-500/20 hover:text-rose-400 text-slate-400 rounded-xl text-xs font-semibold transition cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" /> Logout
        </button>
      </div>
    </aside>
  );
}