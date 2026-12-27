import { motion } from 'framer-motion';
import {
  Activity,
  Award,
  BatteryCharging,
  Clock,
  Globe,
  Layers,
  Music,
  Printer,
  ShieldAlert,
} from 'lucide-react';
import { EMOTION_META } from '../lib/simulator';
import type { Achievement, SimulatorState } from '../types';

interface DashboardStatsProps {
  state: SimulatorState;
  achievements: Achievement[];
}

function getWorkloadBarStyle(workload: number) {
  if (workload >= 85) return 'from-rose-500 via-red-500 to-orange-500';
  if (workload >= 65) return 'from-orange-500 via-amber-500 to-yellow-400';
  if (workload >= 40) return 'from-indigo-500 via-purple-500 to-amber-400';
  return 'from-cyan-400 via-sky-500 to-indigo-500';
}

function getBatteryBarStyle(battery: number) {
  if (battery <= 20) return 'from-rose-600 to-orange-500';
  if (battery <= 45) return 'from-amber-500 to-yellow-400';
  return 'from-emerald-400 to-cyan-400';
}

function getHealthTextClass(health: SimulatorState['health']) {
  switch (health) {
    case 'Critical':
      return 'text-rose-400';
    case 'Exhausted':
      return 'text-orange-300';
    case 'Stressed':
      return 'text-amber-300';
    default:
      return 'text-emerald-300';
  }
}

export function DashboardStats({ state, achievements }: DashboardStatsProps) {
  const emotionMeta = EMOTION_META[state.emotion];
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  const metrics = [
    {
      label: 'Chrome Tabs',
      value: String(state.tabs),
      sub: state.tabs >= 15 ? 'RAM crying' : state.tabs >= 8 ? 'Getting crowded' : 'Manageable',
      icon: Globe,
      color: 'text-cyan-300',
    },
    {
      label: 'Running Apps',
      value: String(state.runningApps),
      sub: state.appNames.slice(0, 2).join(', ') + (state.appNames.length > 2 ? ` +${state.appNames.length - 2}` : ''),
      icon: Layers,
      color: 'text-indigo-300',
    },
    {
      label: 'Printed Docs',
      value: String(state.printedDocs),
      sub: state.printedDocs === 0 ? 'Paper tray calm' : state.printedDocs >= 5 ? 'Xerox mode active' : 'Printer humming',
      icon: Printer,
      color: 'text-purple-300',
    },
    {
      label: 'Working Hours',
      value: `${state.workingHours}h`,
      sub: state.workingHours >= 10 ? 'Overtime alert' : state.workingHours >= 6 ? 'Needs tea break' : 'Fresh shift',
      icon: Clock,
      color: 'text-sky-300',
    },
    {
      label: 'Music Status',
      value: state.musicPlaying ? 'Playing' : 'Paused',
      sub: state.musicPlaying ? 'YouTube Music on' : 'Silence mode',
      icon: Music,
      color: state.musicPlaying ? 'text-cyan-300' : 'text-slate-400',
    },
    {
      label: 'Laptop Health',
      value: state.health,
      sub: `Mood: ${emotionMeta.label}`,
      icon: ShieldAlert,
      color: getHealthTextClass(state.health),
    },
  ];

  return (
    <section id="dashboard" className="scroll-mt-24 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            System Dashboard
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Live fictional telemetry reacting to every tab, app, and hour of overtime.
          </p>
        </div>
        <div className="text-xs font-mono text-slate-400 tabular-nums">
          Emotion: <span style={{ color: emotionMeta.accentHex }}>{emotionMeta.label}</span>
          <span className="mx-2 text-slate-600">·</span>
          Typing: <span className="text-slate-200">{state.typingSessions}</span>
          <span className="mx-2 text-slate-600">·</span>
          Actions: <span className="text-slate-200">{state.totalActions}</span>
        </div>
      </div>

      {/* Primary Two Animated Meters: Workload & Battery */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass-panel rounded-2xl p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4 mb-3">
            <div className="flex items-center gap-2.5 text-sm font-medium text-slate-200">
              <Activity className="w-4 h-4 text-purple-300" />
              <span>Workload Meter</span>
            </div>
            <span className="font-mono text-2xl font-bold tabular-nums text-white">
              {state.workload}%
            </span>
          </div>
          <div className="h-3.5 w-full rounded-full bg-slate-900/90 overflow-hidden border border-white/10">
            <motion.div
              className={`h-full rounded-full bg-gradient-to-r ${getWorkloadBarStyle(state.workload)}`}
              initial={false}
              animate={{ width: `${state.workload}%` }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between text-xs text-slate-400">
            <span>{state.workload >= 85 ? 'Critical fan takeoff' : state.workload >= 60 ? 'Heavy sweating' : 'Within safe limits'}</span>
            <span className="font-mono tabular-nums">Frustration {state.frustration}%</span>
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4 mb-3">
            <div className="flex items-center gap-2.5 text-sm font-medium text-slate-200">
              <BatteryCharging className="w-4 h-4 text-cyan-300" />
              <span>Battery Remaining</span>
            </div>
            <span className="font-mono text-2xl font-bold tabular-nums text-white">
              {state.battery}%
            </span>
          </div>
          <div className="h-3.5 w-full rounded-full bg-slate-900/90 overflow-hidden border border-white/10">
            <motion.div
              className={`h-full rounded-full bg-gradient-to-r ${getBatteryBarStyle(state.battery)}`}
              initial={false}
              animate={{ width: `${state.battery}%` }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between text-xs text-slate-400">
            <span>{state.battery <= 15 ? 'Plug charger immediately!' : state.battery <= 40 ? 'Running low on caffeine' : 'Ready for duty'}</span>
            <span className="font-mono tabular-nums">Rest breaks {state.restCount}</span>
          </div>
        </div>
      </div>

      {/* 6 Secondary Live Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {metrics.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="glass-panel rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3 transition-colors duration-200 hover:border-cyan-400/30"
            >
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>{item.label}</span>
                <Icon className={`w-4 h-4 ${item.color}`} />
              </div>
              <div>
                <div className="font-mono text-2xl font-semibold tabular-nums text-white">
                  {item.value}
                </div>
                <p className="text-xs text-slate-400 mt-1 truncate">{item.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Active Apps Line + Achievements */}
      <div className="glass-panel rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/10">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Award className="w-4 h-4 text-purple-300" />
            <span>Achievements Unlocked</span>
          </div>
          <span className="font-mono text-xs text-slate-400 tabular-nums">
            {unlockedCount} / {achievements.length} earned
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4 pt-4">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              className={`flex items-start justify-between gap-3 pb-3 border-b border-white/5 sm:border-b-0 sm:pb-0 transition-opacity ${
                ach.unlocked ? 'opacity-100' : 'opacity-45'
              }`}
            >
              <div>
                <div className="text-sm font-semibold text-white">{ach.title}</div>
                <div className="text-xs text-slate-400 mt-0.5">{ach.description}</div>
              </div>
              <span
                className={`font-mono text-[11px] font-semibold shrink-0 mt-0.5 ${
                  ach.unlocked ? 'text-cyan-300' : 'text-slate-500'
                }`}
              >
                {ach.unlocked ? 'UNLOCKED' : 'LOCKED'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
