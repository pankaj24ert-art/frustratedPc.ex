import { motion } from 'framer-motion';
import {
  Clock,
  Code2,
  Coffee,
  Flame,
  Globe,
  Music,
  Printer,
  RotateCcw,
} from 'lucide-react';
import type { SimulatorActionType } from '../types';

interface ActivityPanelProps {
  musicPlaying: boolean;
  onAction: (action: SimulatorActionType) => void;
}

export function ActivityPanel({ musicPlaying, onAction }: ActivityPanelProps) {
  const buttons: {
    action: SimulatorActionType;
    label: string;
    detail: string;
    icon: typeof Globe;
    accent: string;
  }[] = [
    {
      action: 'OPEN_TAB',
      label: 'OPEN CHROME TAB',
      detail: '+1 tab · -2% battery',
      icon: Globe,
      accent: 'border-cyan-400/30 hover:border-cyan-300/70 hover:bg-cyan-500/10 text-cyan-200',
    },
    {
      action: 'RUN_VSCODE',
      label: 'RUN VS CODE',
      detail: '+1 heavy app · -6% battery',
      icon: Code2,
      accent: 'border-blue-400/30 hover:border-blue-300/70 hover:bg-blue-500/10 text-blue-200',
    },
    {
      action: 'TOGGLE_MUSIC',
      label: musicPlaying ? 'STOP YOUTUBE MUSIC' : 'PLAY YOUTUBE MUSIC',
      detail: musicPlaying ? 'Currently playing non-stop' : 'Adds background audio load',
      icon: Music,
      accent: musicPlaying
        ? 'border-cyan-300/70 bg-cyan-500/15 hover:bg-cyan-500/20 text-cyan-100'
        : 'border-purple-400/30 hover:border-purple-300/70 hover:bg-purple-500/10 text-purple-200',
    },
    {
      action: 'PRINT_DOC',
      label: 'PRINT DOCUMENT',
      detail: '+1 PDF · -3% battery',
      icon: Printer,
      accent: 'border-indigo-400/30 hover:border-indigo-300/70 hover:bg-indigo-500/10 text-indigo-200',
    },
    {
      action: 'WORK_HOUR',
      label: 'WORK FOR 1 MORE HOUR',
      detail: '+1 hr · -11% battery',
      icon: Clock,
      accent: 'border-amber-400/30 hover:border-amber-300/70 hover:bg-amber-500/10 text-amber-200',
    },
    {
      action: 'HEAVY_MULTITASK',
      label: 'START HEAVY MULTITASKING',
      detail: '+5 tabs, +2 apps, -16% battery',
      icon: Flame,
      accent: 'border-rose-400/35 hover:border-rose-300/80 hover:bg-rose-500/15 text-rose-200',
    },
  ];

  return (
    <section id="simulator" className="scroll-mt-24 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Activity Control Panel
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Push the laptop with simulated tasks — or give it a break before it snaps.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onAction('RESET')}
          className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 border border-white/15 bg-white/5 hover:bg-white/10 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          RESET SYSTEM
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {buttons.map((btn) => {
          const Icon = btn.icon;
          return (
            <motion.button
              key={btn.action}
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => onAction(btn.action)}
              className={`group text-left glass-panel rounded-2xl p-4 sm:p-5 border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${btn.accent}`}
            >
              <div className="flex items-center justify-between gap-3 mb-2">
                <Icon className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:scale-110" />
                <span className="text-[11px] font-mono text-slate-400 group-hover:text-slate-300 transition-colors">
                  {btn.detail}
                </span>
              </div>
              <div className="font-display text-sm sm:text-[15px] font-bold tracking-wide text-white whitespace-nowrap truncate">
                {btn.label}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Prominent Rest Action */}
      <motion.button
        type="button"
        whileTap={{ scale: 0.985 }}
        onClick={() => onAction('REST')}
        className="w-full glass-panel rounded-2xl p-4 sm:p-5 border border-emerald-400/30 hover:border-emerald-300/70 hover:bg-emerald-500/10 transition-all duration-200 flex flex-col sm:flex-row items-center justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center shrink-0">
            <Coffee className="w-5 h-5 text-emerald-300" />
          </div>
          <div className="text-left">
            <div className="font-display text-sm sm:text-base font-bold tracking-wide text-emerald-200">
              LET THE LAPTOP REST
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Closes 3 tabs, pauses music, cools down workload, and recharges +18% battery.
            </p>
          </div>
        </div>
        <span className="font-mono text-xs text-emerald-300 whitespace-nowrap shrink-0">
          Cool down mode
        </span>
      </motion.button>
    </section>
  );
}
