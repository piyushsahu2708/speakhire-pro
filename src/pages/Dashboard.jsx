import React from 'react';
import {
  Sparkles, Target, ChevronRight, Flame, Clock, Zap, Coins, Award, Lock, CheckCircle2, RotateCcw,
} from 'lucide-react';
import SkillRing from '../components/SkillRing';

const companies = [
  { name: 'Wipro', rounds: '10 Rounds • 12m' },
  { name: 'Accenture', rounds: '14 Rounds • 20m' },
  { name: 'Capgemini', rounds: '12 Rounds • 15m' },
  { name: 'Cognizant', rounds: '12 Rounds • 15m' },
  { name: 'Infosys', rounds: '12 Rounds • 15m' },
];

export default function Dashboard({ user, onStartPractice, onStartMock }) {
  const { gamification, skills, weakTopics, recentMocks, achievements } = user;
  const xpProgress = Math.min(100, Math.round((gamification.xp / gamification.nextLevelXp) * 100));
  const lowestTopic = [...weakTopics].sort((a, b) => a.accuracy - b.accuracy)[0];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xl font-bold text-white shrink-0">
            {user.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-xl font-bold text-white">Welcome back, {user.name}</h1>
              {user.isPremium && (
                <span className="px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider bg-amber-500/15 text-amber-400 border border-amber-500/30 rounded-full">
                  Premium
                </span>
              )}
            </div>
            <div className="mt-2.5 w-64 sm:w-80">
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span className="font-semibold text-indigo-400">Level {gamification.level}</span>
                <span>{gamification.xp} / {gamification.nextLevelXp} XP</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${xpProgress}%` }} />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <StatCard icon={Flame} color="text-orange-400" label="Daily Streak" value={`${gamification.streakDays} Days`} />
          <StatCard icon={Clock} color="text-sky-400" label="Practice Time" value={`${gamification.totalPracticeMins} Min`} />
          <StatCard icon={Zap} color="text-indigo-400" label="Total XP" value={gamification.xp} />
          <StatCard icon={Coins} color="text-amber-400" label="Coins" value={gamification.coins} />
        </div>
      </div>

      <div className="bg-gradient-to-r from-indigo-950/80 to-slate-900 border border-indigo-500/30 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="p-2.5 bg-indigo-500/20 rounded-xl text-indigo-400 shrink-0 mt-0.5">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">AI Coach Insight</span>
            <p className="text-sm text-slate-200 mt-1">
              <strong className="text-white">{lowestTopic.topic}</strong> errors spotted in recent tests ({lowestTopic.accuracy}% accuracy). Recommend doing 5 targeted grammar drills today.
            </p>
          </div>
        </div>
        <button
          onClick={() => onStartPractice('Grammar Core Checks')}
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl transition shrink-0 cursor-pointer"
        >
          Practice Now
        </button>
      </div>

      <div>
        <h2 className="text-base font-semibold text-slate-200 mb-3">Communication Profile Overview</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {skills.map((skill) => (
            <SkillRing key={skill.label} label={skill.label} percentage={skill.percentage} color={skill.color} />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <h2 className="text-base font-semibold text-white flex items-center gap-2 mb-4">
              <Target className="w-4 h-4 text-rose-400" /> Weak Areas & Priority Topics
            </h2>
            <div className="space-y-4">
              {weakTopics.map((item) => (
                <div key={item.topic}>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-300 font-medium">{item.topic}</span>
                    <span className="text-slate-400">{item.accuracy}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${item.accuracy < 65 ? 'bg-rose-500' : 'bg-amber-500'}`}
                      style={{ width: `${item.accuracy}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button
            onClick={() => onStartPractice('Grammar Core Checks')}
            className="mt-6 w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-indigo-400 text-xs font-semibold rounded-xl border border-slate-700 transition cursor-pointer"
          >
            Launch Targeted Practice ({lowestTopic.topic})
          </button>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h2 className="text-base font-semibold text-white mb-4">Company-Wise Interview Preparations</h2>
          <div className="space-y-2.5">
            {companies.map((comp) => (
              <div
                key={comp.name}
                onClick={() => onStartMock(comp.name)}
                className="flex items-center justify-between p-3.5 bg-slate-950/70 hover:bg-slate-800/70 border border-slate-800 rounded-xl cursor-pointer transition group"
              >
                <div>
                  <h3 className="text-sm font-semibold text-white">{comp.name}</h3>
                  <p className="text-xs text-slate-400">{comp.rounds}</p>
                </div>
                <span className="text-xs font-semibold text-indigo-400 flex items-center gap-1">
                  Start prep <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h2 className="text-base font-semibold text-white mb-4">Recent Mock Assessment Records</h2>
          <div className="space-y-3">
            {recentMocks.map((mock) => (
              <div key={mock.id} className="p-4 bg-slate-950/70 border border-slate-800 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-bold text-sm text-white">{mock.company} Assessment</span>
                    <span className="text-xs text-slate-500">• {mock.date}</span>
                    <span className="px-2 py-0.5 text-xs font-semibold bg-emerald-500/15 text-emerald-400 rounded-md">
                      {mock.score}%
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{mock.feedback}</p>
                </div>
                <button
                  onClick={() => onStartMock(mock.company)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 rounded-lg shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Re-attempt
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h2 className="text-base font-semibold text-white mb-4 flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-400" /> Achievements
          </h2>
          <div className="space-y-3">
            {achievements.map((ach) => (
              <div
                key={ach.title}
                className={`p-3 rounded-xl border flex items-center gap-3 ${
                  ach.unlocked ? 'bg-slate-950/80 border-amber-500/30' : 'bg-slate-950/30 border-slate-800/60 opacity-55'
                }`}
              >
                {ach.unlocked ? (
                  <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" />
                ) : (
                  <Lock className="w-5 h-5 text-slate-500 shrink-0" />
                )}
                <div>
                  <p className="text-xs font-bold text-white">{ach.title}</p>
                  <p className="text-[11px] text-slate-400">{ach.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, color, label, value }) {
  return (
    <div className="bg-slate-950/80 border border-slate-800 px-3.5 py-2.5 rounded-xl">
      <div className="flex items-center gap-1.5 text-xs text-slate-400">
        <Icon className={`w-3.5 h-3.5 ${color}`} />
        <span>{label}</span>
      </div>
      <p className="text-base font-bold text-white mt-1">{value}</p>
    </div>
  );
}