import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Clock,
  Code2,
  Coffee,
  Flame,
  Globe,
  Keyboard,
  MessageSquareQuote,
  Minus,
  Music,
  Play,
  Plus,
  Printer,
  RotateCcw,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import {
  EMOTION_META,
  buildSelectionPreview,
  createEmptySelection,
} from '../lib/simulator';
import type { ManualTaskSelection, SimulatorActionType, SimulatorState } from '../types';

interface ActivityPanelProps {
  state: SimulatorState;
  onAction: (action: SimulatorActionType) => void;
  onApplyManualTasks: (selection: ManualTaskSelection) => void;
  onSpeakPreview: (text: string) => void;
}

type CounterKey = 'chromeTabs' | 'runVsCode' | 'printDocs' | 'startTyping' | 'workHours';

export function ActivityPanel({
  state,
  onAction,
  onApplyManualTasks,
  onSpeakPreview,
}: ActivityPanelProps) {
  const [mode, setMode] = useState<'manual' | 'quick'>('manual');
  const [selection, setSelection] = useState<ManualTaskSelection>(() => createEmptySelection());
  const [customDraft, setCustomDraft] = useState('');

  const preview = useMemo(
    () => buildSelectionPreview(state, selection),
    [state, selection]
  );

  const previewEmotionMeta = EMOTION_META[preview.projectedEmotion];

  const toggleCounter = (key: CounterKey, defaultVal = 1) => {
    setSelection((prev) => ({
      ...prev,
      [key]: prev[key] > 0 ? 0 : defaultVal,
    }));
  };

  const adjustCounter = (key: CounterKey, delta: number, max: number) => {
    setSelection((prev) => ({
      ...prev,
      [key]: Math.max(0, Math.min(max, prev[key] + delta)),
    }));
  };

  const handleAddCustomTask = () => {
    const clean = customDraft.trim().slice(0, 40);
    if (!clean) return;
    setSelection((prev) => {
      if (prev.customTasks.length >= 6 || prev.customTasks.some((t) => t.toLowerCase() === clean.toLowerCase())) {
        return prev;
      }
      return {
        ...prev,
        customTasks: [...prev.customTasks, clean],
      };
    });
    setCustomDraft('');
  };

  const handleRemoveCustomTask = (task: string) => {
    setSelection((prev) => ({
      ...prev,
      customTasks: prev.customTasks.filter((t) => t !== task),
    }));
  };

  const handleAssign = () => {
    if (preview.selectedCount === 0) return;
    onApplyManualTasks(selection);
    setSelection(createEmptySelection());
  };

  const counterTasks: {
    key: CounterKey;
    label: string;
    detail: string;
    unit: string;
    max: number;
    icon: typeof Globe;
    color: string;
  }[] = [
    {
      key: 'chromeTabs',
      label: 'Open Chrome Tabs',
      detail: '-2% battery / tab',
      unit: 'tabs',
      max: 20,
      icon: Globe,
      color: 'text-cyan-300',
    },
    {
      key: 'runVsCode',
      label: 'Run VS Code',
      detail: '-6% battery / window',
      unit: 'win',
      max: 5,
      icon: Code2,
      color: 'text-blue-300',
    },
    {
      key: 'printDocs',
      label: 'Print Documents',
      detail: '-3% battery / doc',
      unit: 'docs',
      max: 10,
      icon: Printer,
      color: 'text-purple-300',
    },
    {
      key: 'startTyping',
      label: 'Start Typing',
      detail: '-4% battery / session',
      unit: 'baar',
      max: 8,
      icon: Keyboard,
      color: 'text-indigo-300',
    },
    {
      key: 'workHours',
      label: 'Work More Hours',
      detail: '-11% battery / hour',
      unit: 'hr',
      max: 12,
      icon: Clock,
      color: 'text-amber-300',
    },
  ];

  const quickButtons: {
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
      label: state.musicPlaying ? 'STOP YOUTUBE MUSIC' : 'PLAY YOUTUBE MUSIC',
      detail: state.musicPlaying ? 'Currently playing non-stop' : 'Adds background audio load',
      icon: Music,
      accent: state.musicPlaying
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
      action: 'START_TYPING',
      label: 'START TYPING',
      detail: '+1 session · -4% battery',
      icon: Keyboard,
      accent: 'border-sky-400/30 hover:border-sky-300/70 hover:bg-sky-500/10 text-sky-200',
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
      accent: 'border-rose-400/35 hover:border-rose-300/80 hover:bg-rose-500/15 text-rose-200 sm:col-span-2 lg:col-span-3',
    },
  ];

  return (
    <section id="simulator" className="scroll-mt-24 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Activity Control Panel
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Manually pick the exact tasks you want to assign and preview what the laptop will say immediately.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="inline-flex items-center p-1 rounded-xl bg-slate-900/80 border border-white/10">
            <button
              type="button"
              onClick={() => setMode('manual')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'manual'
                  ? 'bg-cyan-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Manual Select
            </button>
            <button
              type="button"
              onClick={() => setMode('quick')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'quick'
                  ? 'bg-cyan-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Quick Buttons
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setSelection(createEmptySelection());
              onAction('RESET');
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 border border-white/15 bg-white/5 hover:bg-white/10 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            RESET SYSTEM
          </button>
        </div>
      </div>

      {mode === 'manual' ? (
        <div className="space-y-4">
          {/* Task Checkboxes & Count Steppers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {counterTasks.map((item) => {
              const Icon = item.icon;
              const value = selection[item.key];
              const active = value > 0;
              return (
                <div
                  key={item.key}
                  className={`glass-panel rounded-2xl p-4 border transition-colors duration-200 flex items-center justify-between gap-3 ${
                    active
                      ? 'border-cyan-400/55 bg-cyan-500/[0.07]'
                      : 'border-white/10 hover:border-white/25'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleCounter(item.key, 1)}
                    className="flex items-center gap-3 text-left flex-1 min-w-0 cursor-pointer"
                  >
                    <span
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                        active
                          ? 'bg-cyan-400 border-cyan-300 text-slate-950'
                          : 'border-slate-500 bg-slate-900/60'
                      }`}
                    >
                      {active && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </span>
                    <Icon className={`w-4 h-4 shrink-0 ${item.color}`} />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-white truncate">
                        {item.label}
                      </div>
                      <div className="text-[11px] font-mono text-slate-400">
                        {item.detail}
                      </div>
                    </div>
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      aria-label={`Decrease ${item.label}`}
                      onClick={() => adjustCounter(item.key, -1, item.max)}
                      disabled={value === 0}
                      className="w-7 h-7 rounded-lg border border-white/15 bg-white/5 text-slate-200 flex items-center justify-center hover:bg-white/10 disabled:opacity-35 cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono text-xs font-semibold tabular-nums text-white w-12 text-center">
                      {value} {item.unit}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase ${item.label}`}
                      onClick={() => adjustCounter(item.key, 1, item.max)}
                      disabled={value >= item.max}
                      className="w-7 h-7 rounded-lg border border-white/15 bg-white/5 text-slate-200 flex items-center justify-center hover:bg-white/10 disabled:opacity-35 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}

            {/* Boolean Toggle: Play YouTube Music */}
            <button
              type="button"
              onClick={() => setSelection((prev) => ({ ...prev, playMusic: !prev.playMusic }))}
              className={`glass-panel rounded-2xl p-4 border transition-colors duration-200 flex items-center justify-between gap-3 text-left cursor-pointer ${
                selection.playMusic
                  ? 'border-purple-400/60 bg-purple-500/[0.1]'
                  : 'border-white/10 hover:border-white/25'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                    selection.playMusic
                      ? 'bg-purple-400 border-purple-300 text-slate-950'
                      : 'border-slate-500 bg-slate-900/60'
                  }`}
                >
                  {selection.playMusic && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </span>
                <Music className="w-4 h-4 text-purple-300 shrink-0" />
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-white truncate">
                    Play YouTube Music
                  </div>
                  <div className="text-[11px] font-mono text-slate-400">
                    Background beats · -3% battery
                  </div>
                </div>
              </div>
              <span className="font-mono text-xs text-slate-300 shrink-0">
                {selection.playMusic ? 'Selected' : 'Off'}
              </span>
            </button>

            {/* Boolean Toggle: Heavy Multitasking */}
            <button
              type="button"
              onClick={() => setSelection((prev) => ({ ...prev, heavyMultitask: !prev.heavyMultitask }))}
              className={`glass-panel rounded-2xl p-4 border transition-colors duration-200 flex items-center justify-between gap-3 text-left cursor-pointer md:col-span-2 ${
                selection.heavyMultitask
                  ? 'border-rose-400/65 bg-rose-500/[0.1]'
                  : 'border-white/10 hover:border-white/25'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                    selection.heavyMultitask
                      ? 'bg-rose-400 border-rose-300 text-slate-950'
                      : 'border-slate-500 bg-slate-900/60'
                  }`}
                >
                  {selection.heavyMultitask && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </span>
                <Flame className="w-4 h-4 text-rose-300 shrink-0" />
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-white truncate">
                    Start Heavy Multitasking
                  </div>
                  <div className="text-[11px] font-mono text-slate-400">
                    Adds +5 tabs, +2 apps, +1 doc, +1 hr, music ON · -16% battery
                  </div>
                </div>
              </div>
              <span className="font-mono text-xs text-slate-300 shrink-0">
                {selection.heavyMultitask ? 'Selected' : 'Off'}
              </span>
            </button>
          </div>

          {/* Custom Task Adder */}
          <div className="glass-panel rounded-2xl p-4 border border-white/10 space-y-3">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                value={customDraft}
                maxLength={40}
                onChange={(e) => setCustomDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCustomTask();
                  }
                }}
                placeholder="Add your own task (e.g. Video Editing, Excel Sheet, PPT)..."
                className="flex-1 rounded-xl bg-slate-950/80 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
              />
              <button
                type="button"
                onClick={handleAddCustomTask}
                disabled={!customDraft.trim() || selection.customTasks.length >= 6}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-white/10 border border-white/15 text-white hover:bg-white/15 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add Task
              </button>
            </div>

            {selection.customTasks.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="text-slate-400">Custom tasks:</span>
                {selection.customTasks.map((task) => (
                  <button
                    key={task}
                    type="button"
                    onClick={() => handleRemoveCustomTask(task)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-purple-500/15 border border-purple-400/35 text-purple-100 hover:bg-purple-500/25 cursor-pointer"
                  >
                    <span>{task}</span>
                    <X className="w-3 h-3" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Live Preview: What the Laptop Will Say */}
          <div
            className="glass-panel rounded-2xl p-5 sm:p-6 border space-y-4 transition-colors duration-300"
            style={{
              borderColor:
                preview.selectedCount > 0 ? `${previewEmotionMeta.accentHex}66` : 'rgba(148,163,184,0.16)',
            }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <MessageSquareQuote
                  className="w-4 h-4 shrink-0"
                  style={{ color: previewEmotionMeta.accentHex }}
                />
                <span>Laptop Kya Bolega (Live Preview)</span>
              </div>
              <div className="text-xs font-mono text-slate-400 tabular-nums">
                {preview.selectedCount > 0 ? (
                  <>
                    Mood:{' '}
                    <span style={{ color: previewEmotionMeta.accentHex }}>
                      {previewEmotionMeta.label}
                    </span>
                    <span className="mx-2 text-slate-600">·</span>
                    Load: <span className="text-white">{preview.projectedWorkload}%</span>
                    <span className="mx-2 text-slate-600">·</span>
                    Battery: <span className="text-white">{preview.projectedBattery}%</span>
                  </>
                ) : (
                  'Select any task above to preview'
                )}
              </div>
            </div>

            <p className="text-[15px] sm:text-base font-medium text-slate-100 leading-relaxed">
              "{preview.message}"
            </p>

            {preview.selectedLabels.length > 0 && (
              <div className="text-xs font-mono text-slate-400">
                Selected ({preview.selectedCount}):{' '}
                <span className="text-cyan-300">{preview.selectedLabels.join(' · ')}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                disabled={preview.selectedCount === 0}
                onClick={handleAssign}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold tracking-wide bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-35 disabled:cursor-not-allowed transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                ASSIGN SELECTED TASKS
              </motion.button>

              <button
                type="button"
                disabled={preview.selectedCount === 0}
                onClick={() => onSpeakPreview(preview.message)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border border-purple-400/35 bg-purple-500/10 text-purple-200 hover:bg-purple-500/20 disabled:opacity-35 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Speak This Preview
              </button>

              <button
                type="button"
                disabled={preview.selectedCount === 0}
                onClick={() => setSelection(createEmptySelection())}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-medium border border-white/12 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white disabled:opacity-35 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:ml-auto"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickButtons.map((btn) => {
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
      )}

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
