import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Award, Info, Laugh, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { AboutModal } from './components/AboutModal';
import { ActivityPanel } from './components/ActivityPanel';
import { ComplaintSection } from './components/ComplaintSection';
import { DashboardStats } from './components/DashboardStats';
import { JokePopupModal } from './components/JokePopupModal';
import { LaptopCharacter } from './components/LaptopCharacter';
import { VoiceControls } from './components/VoiceControls';
import { useSpeech } from './hooks/useSpeech';
import { EMOJI_JOKES, shuffleJokeIds } from './lib/jokes';
import type { EmojiJoke } from './lib/jokes';
import {
  EMOTION_DIALOGUES,
  EMOTION_META,
  applyManualSelection,
  applySimulatorAction,
  computeAchievements,
  createInitialState,
  pickNonRepeating,
} from './lib/simulator';
import { playSoundCue } from './lib/soundEffects';
import type {
  ComplaintResult,
  ManualTaskSelection,
  ReactionToast,
  SimulatorActionType,
  SimulatorState,
} from './types';

const MUTE_KEY = 'frustratedpc-muted';

export default function App() {
  const [state, setState] = useState<SimulatorState>(() => createInitialState());
  const [pulseKey, setPulseKey] = useState(0);
  const [muted, setMuted] = useState<boolean>(() => {
    try {
      return localStorage.getItem(MUTE_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [aboutOpen, setAboutOpen] = useState(false);
  const [jokeOpen, setJokeOpen] = useState(false);
  const [activeJoke, setActiveJoke] = useState<EmojiJoke | null>(null);
  const jokeQueueRef = useRef<number[]>(shuffleJokeIds());
  const [complaint, setComplaint] = useState<ComplaintResult | null>(null);
  const [generating, setGenerating] = useState(false);
  const [toasts, setToasts] = useState<ReactionToast[]>([]);

  const toastIdRef = useRef(0);
  const unlockedIdsRef = useRef<Set<string>>(new Set());
  const complaintSectionRef = useRef<HTMLDivElement>(null);
  const speech = useSpeech();

  const achievements = useMemo(
    () =>
      computeAchievements({
        tabs: state.tabs,
        runningApps: state.runningApps,
        battery: state.battery,
        workingHours: state.workingHours,
        printedDocs: state.printedDocs,
        heavyMultitaskingCount: state.heavyMultitaskingCount,
        musicPlaying: state.musicPlaying,
      }),
    [
      state.tabs,
      state.runningApps,
      state.battery,
      state.workingHours,
      state.printedDocs,
      state.heavyMultitaskingCount,
      state.musicPlaying,
    ]
  );

  const pushToast = useCallback((message: string, tone: ReactionToast['tone']) => {
    const id = ++toastIdRef.current;
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(MUTE_KEY, String(muted));
    } catch {
      // Ignore storage errors
    }
  }, [muted]);

  // Trigger toast + chime when new achievements unlock
  useEffect(() => {
    for (const ach of achievements) {
      if (ach.unlocked && !unlockedIdsRef.current.has(ach.id)) {
        unlockedIdsRef.current.add(ach.id);
        pushToast(`Achievement unlocked: ${ach.title}`, 'achievement');
        playSoundCue('achievement', muted);
      }
    }
  }, [achievements, muted, pushToast]);

  const handleAction = useCallback(
    (action: SimulatorActionType) => {
      const { next, toastMessage, toastTone } = applySimulatorAction(state, action);
      setState(next);
      setPulseKey((k) => k + 1);

      if (action === 'RESET') {
        unlockedIdsRef.current.clear();
        setComplaint(null);
        speech.stop();
        playSoundCue('reset', muted);
        pushToast(toastMessage, 'relief');
        return;
      }

      switch (action) {
        case 'OPEN_TAB':
          playSoundCue('tab', muted);
          break;
        case 'RUN_VSCODE':
          playSoundCue('app', muted);
          break;
        case 'TOGGLE_MUSIC':
          playSoundCue('music', muted);
          break;
        case 'PRINT_DOC':
          playSoundCue('print', muted);
          break;
        case 'START_TYPING':
          playSoundCue('tab', muted);
          break;
        case 'WORK_HOUR':
          playSoundCue('hour', muted);
          break;
        case 'HEAVY_MULTITASK':
          playSoundCue('stress', muted);
          break;
        case 'REST':
          playSoundCue('rest', muted);
          break;
      }

      // Show occasional pop-up reaction messages (always on heavy spikes, rest, or critical moods)
      const shouldShowToast =
        action === 'HEAVY_MULTITASK' ||
        action === 'REST' ||
        next.emotion === 'ANGRY' ||
        next.emotion === 'CRYING' ||
        next.totalActions % 2 === 1;

      if (shouldShowToast) {
        pushToast(toastMessage, toastTone);
      }
    },
    [state, muted, pushToast, speech]
  );

  const handleApplyManualTasks = useCallback(
    (selection: ManualTaskSelection) => {
      const { next, preview } = applyManualSelection(state, selection);
      if (preview.selectedCount === 0) return;
      setState(next);
      setPulseKey((k) => k + 1);
      playSoundCue(
        next.emotion === 'ANGRY' || next.emotion === 'CRYING' ? 'stress' : 'app',
        muted
      );
      pushToast(
        `Assigned ${preview.selectedCount} selected ${preview.selectedCount === 1 ? 'task' : 'tasks'}!`,
        next.emotion === 'ANGRY' || next.emotion === 'CRYING' ? 'danger' : 'warn'
      );
    },
    [state, muted, pushToast]
  );

  const handleSpeakPreview = useCallback(
    (text: string) => {
      speech.speak(text);
    },
    [speech]
  );

  const handleOpenJoke = useCallback(() => {
    if (jokeQueueRef.current.length === 0) {
      jokeQueueRef.current = shuffleJokeIds(activeJoke?.id);
    }
    const nextId = jokeQueueRef.current.shift();
    const found = EMOJI_JOKES.find((j) => j.id === nextId) || EMOJI_JOKES[0];
    setActiveJoke(found);
    setJokeOpen(true);
    playSoundCue('achievement', muted);
  }, [activeJoke, muted]);

  const handleGenerateComplaint = useCallback(async () => {
    setGenerating(true);
    speech.stop();
    playSoundCue('complaint', muted);

    // Put laptop into complaint mode immediately for lively reaction
    setState((prev) => ({
      ...prev,
      emotion: 'COMPLAINT',
      complaintMode: true,
      dialogue: pickNonRepeating(EMOTION_DIALOGUES.COMPLAINT, prev.dialogue),
    }));

    complaintSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });

    const snapshot = {
      battery: state.battery,
      tabs: state.tabs,
      runningApps: state.runningApps,
      printedDocs: state.printedDocs,
      typingSessions: state.typingSessions,
      workingHours: state.workingHours,
      workload: state.workload,
      emotion: state.emotion,
      musicPlaying: state.musicPlaying,
    };

    try {
      const response = await fetch('/api/complaint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          battery: state.battery,
          tabs: state.tabs,
          runningApps: state.runningApps,
          appNames: state.appNames,
          printedDocs: state.printedDocs,
          typingSessions: state.typingSessions,
          workingHours: state.workingHours,
          musicPlaying: state.musicPlaying,
          heavyMultitaskingCount: state.heavyMultitaskingCount,
          customTasks: state.customTasks,
          workload: state.workload,
          frustration: state.frustration,
          emotion: state.emotion,
          recentActions: state.recentActions,
          toneSeed: Math.floor(Math.random() * 100000),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        complaint?: string;
        fallbackComplaint?: string;
        source?: 'gemini';
        model?: string;
        generatedAt?: string;
        error?: string;
      };

      if (response.ok && data.complaint) {
        setComplaint({
          text: data.complaint,
          source: 'gemini',
          model: data.model || 'gemini-helium',
          generatedAt: data.generatedAt || new Date().toISOString(),
          statsSnapshot: snapshot,
        });
        pushToast('Fresh complaint letter delivered!', 'info');
      } else if (data.fallbackComplaint) {
        setComplaint({
          text: data.fallbackComplaint,
          source: 'fallback',
          model: data.model || 'offline-backup',
          generatedAt: new Date().toISOString(),
          warning: data.error || 'Live Gemini API is currently unavailable. Showing an offline backup letter.',
          statsSnapshot: snapshot,
        });
        pushToast('Live AI unavailable — loaded backup complaint.', 'warn');
      } else {
        throw new Error(data.error || 'Failed to generate complaint letter.');
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Network error reaching the complaint server.';
      pushToast(message, 'danger');
    } finally {
      setGenerating(false);
    }
  }, [state, muted, pushToast, speech]);

  const handleSpeakComplaint = useCallback(() => {
    if (!complaint) return;
    speech.speak(complaint.text);
  }, [complaint, speech]);

  const emotionMeta = EMOTION_META[state.emotion];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen cyber-grid-bg flex flex-col">
        {/* Top Bar Contract: Brand | Nav Links | Controls */}
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050814]/80 backdrop-blur-xl">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
            <a
              href="#hero"
              className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-white whitespace-nowrap shrink-0"
            >
              Frustrated<span className="text-cyan-400">PC</span>.exe
            </a>

            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
              <a href="#hero" className="hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0">
                Character
              </a>
              <a href="#dashboard" className="hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0">
                Dashboard
              </a>
              <a href="#simulator" className="hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0">
                Simulator
              </a>
              <a href="#complaint" className="hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0">
                Complaint
              </a>
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border border-white/12 bg-white/5 text-slate-200 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {muted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4 text-cyan-300" />}
                <span className="hidden sm:inline">{muted ? 'Muted' : 'Sound'}</span>
              </button>
              <button
                type="button"
                onClick={() => setAboutOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border border-white/12 bg-white/5 text-slate-200 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Info className="w-4 h-4 text-purple-300" />
                <span>About</span>
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-16 sm:space-y-20">
          {/* Hero Section with Centerpiece Laptop Character */}
          <section id="hero" className="scroll-mt-24 flex flex-col items-center text-center space-y-6">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs sm:text-sm text-cyan-300 tracking-wide">
                "I'm Your Laptop, Not Your Employee!"
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance]">
                Push this laptop too hard and hear it rant.
              </h1>
              <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
                Open Chrome tabs, run VS Code, print PDFs, and track its mood — then let Gemini write its official Hinglish complaint letter and read it aloud.
              </p>
            </div>

            <LaptopCharacter
              emotion={state.emotion}
              dialogue={state.dialogue}
              battery={state.battery}
              workload={state.workload}
              tabs={state.tabs}
              musicPlaying={state.musicPlaying}
              isSpeaking={speech.status === 'speaking'}
              pulseKey={pulseKey}
            />

            {/* Quick Status Summary Line + Hero Action */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleGenerateComplaint}
                disabled={generating}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-display text-sm font-bold text-white bg-gradient-to-r from-purple-600 via-indigo-500 to-cyan-500 neon-cta hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
              >
                <Sparkles className="w-4 h-4" />
                COMPLAIN ABOUT MY OWNER
              </button>
              <button
                type="button"
                onClick={handleOpenJoke}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-display text-sm font-bold text-amber-200 border border-amber-400/40 bg-amber-500/12 hover:bg-amber-500/20 hover:border-amber-300/70 transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Laugh className="w-4 h-4 text-amber-300" />
                MOOD FRESH JOKE
              </button>
              <a
                href="#simulator"
                className="px-5 py-3 rounded-xl text-sm font-semibold text-slate-200 border border-white/15 bg-white/5 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
              >
                Open Activity Simulator
              </a>
            </div>

            <div className="text-xs font-mono text-slate-400 tabular-nums">
              Battery <span className="text-white">{state.battery}%</span>
              <span className="mx-2 text-slate-600">·</span>
              Workload <span className="text-white">{state.workload}%</span>
              <span className="mx-2 text-slate-600">·</span>
              Mood <span style={{ color: emotionMeta.accentHex }}>{emotionMeta.label}</span>
              <span className="mx-2 text-slate-600">·</span>
              Tabs <span className="text-white">{state.tabs}</span>
            </div>
          </section>

          {/* System Dashboard */}
          <DashboardStats state={state} achievements={achievements} />

          {/* Activity Simulator */}
          <ActivityPanel
            state={state}
            onAction={handleAction}
            onApplyManualTasks={handleApplyManualTasks}
            onSpeakPreview={handleSpeakPreview}
          />

          {/* AI Complaint Generator + Memo Card */}
          <div ref={complaintSectionRef} className="space-y-6">
            <ComplaintSection
              complaint={complaint}
              loading={generating}
              onGenerate={handleGenerateComplaint}
              onSpeakComplaint={handleSpeakComplaint}
              isSpeaking={speech.status === 'speaking'}
            />

            {/* Voice Control Panel */}
            <VoiceControls
              supported={speech.supported}
              voices={speech.voices}
              selectedVoiceURI={speech.selectedVoiceURI}
              onSelectVoice={speech.setSelectedVoiceURI}
              rate={speech.rate}
              onRateChange={speech.setRate}
              pitch={speech.pitch}
              onPitchChange={speech.setPitch}
              status={speech.status}
              error={speech.error}
              hasComplaint={Boolean(complaint)}
              onSpeak={handleSpeakComplaint}
              onPause={speech.pause}
              onResume={speech.resume}
              onStop={speech.stop}
            />
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-white/10 mt-16 py-7 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
            <div className="font-display font-semibold text-slate-200">
              FrustratedPC.exe
            </div>
            <div>Made with AI and a little frustration.</div>
            <div>Fictional simulator · Never accesses your real device</div>
          </div>
        </footer>

        {/* Reaction Toasts */}
        <div
          aria-live="polite"
          className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-[calc(100vw-2rem)] sm:max-w-sm pointer-events-none"
        >
          <AnimatePresence>
            {toasts.map((toast) => {
              const toneClass =
                toast.tone === 'achievement'
                  ? 'border-purple-400/55 bg-[#12102c]/95 text-purple-100'
                  : toast.tone === 'danger'
                    ? 'border-rose-400/50 bg-[#1f0d1b]/95 text-rose-100'
                    : toast.tone === 'warn'
                      ? 'border-amber-400/45 bg-[#1d170b]/95 text-amber-100'
                      : toast.tone === 'relief'
                        ? 'border-emerald-400/45 bg-[#0a1d19]/95 text-emerald-100'
                        : 'border-cyan-400/45 bg-[#0b182d]/95 text-cyan-100';

              return (
                <motion.div
                  key={toast.id}
                  initial={{ opacity: 0, y: 16, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 24, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className={`pointer-events-auto rounded-xl border px-4 py-3 text-xs sm:text-sm font-medium shadow-xl backdrop-blur-md flex items-center gap-2.5 ${toneClass}`}
                >
                  {toast.tone === 'achievement' && (
                    <Award className="w-4 h-4 text-purple-300 shrink-0" />
                  )}
                  <span>{toast.message}</span>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <JokePopupModal
          open={jokeOpen}
          joke={activeJoke}
          onNext={handleOpenJoke}
          onSpeak={handleSpeakPreview}
          onClose={() => setJokeOpen(false)}
        />
        <AboutModal open={aboutOpen} onClose={() => setAboutOpen(false)} />
      </div>
    </MotionConfig>
  );
}
