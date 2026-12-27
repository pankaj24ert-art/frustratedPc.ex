import { Pause, Play, Square, Volume2 } from 'lucide-react';
import type { VoiceOption } from '../hooks/useSpeech';

interface VoiceControlsProps {
  supported: boolean;
  voices: VoiceOption[];
  selectedVoiceURI: string;
  onSelectVoice: (uri: string) => void;
  rate: number;
  onRateChange: (rate: number) => void;
  pitch: number;
  onPitchChange: (pitch: number) => void;
  status: 'idle' | 'speaking' | 'paused';
  error: string | null;
  hasComplaint: boolean;
  onSpeak: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
}

export function VoiceControls({
  supported,
  voices,
  selectedVoiceURI,
  onSelectVoice,
  rate,
  onRateChange,
  pitch,
  onPitchChange,
  status,
  error,
  hasComplaint,
  onSpeak,
  onPause,
  onResume,
  onStop,
}: VoiceControlsProps) {
  return (
    <section id="voice" className="glass-panel rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/10">
        <div>
          <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
            <Volume2 className="w-5 h-5 text-cyan-300" />
            Voice Control Panel
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Let the laptop read its complaint aloud with animated lip-sync.
          </p>
        </div>
        <span className="font-mono text-xs text-slate-400">
          {!supported
            ? 'Unsupported browser'
            : status === 'speaking'
              ? 'Speaking now'
              : status === 'paused'
                ? 'Playback paused'
                : 'Ready to speak'}
        </span>
      </div>

      {!supported ? (
        <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 p-4 text-sm text-amber-200">
          Your browser does not support SpeechSynthesis voice playback. You can still read, copy, or download the complaint letter above.
        </div>
      ) : (
        <>
          {/* Transport Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={!hasComplaint}
              onClick={onSpeak}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold tracking-wide bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              <Volume2 className="w-4 h-4" />
              SPEAK MY COMPLAINT
            </button>

            <button
              type="button"
              disabled={status !== 'speaking'}
              onClick={onPause}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border border-white/15 bg-white/5 text-slate-100 hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Pause className="w-3.5 h-3.5" />
              PAUSE
            </button>

            <button
              type="button"
              disabled={status !== 'paused'}
              onClick={onResume}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border border-white/15 bg-white/5 text-slate-100 hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              RESUME
            </button>

            <button
              type="button"
              disabled={status === 'idle'}
              onClick={onStop}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border border-rose-400/30 bg-rose-500/10 text-rose-200 hover:bg-rose-500/20 disabled:opacity-35 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Square className="w-3.5 h-3.5" />
              STOP
            </button>
          </div>

          {/* Voice, Speed, Pitch Controls */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-300">Voice</span>
              <select
                value={selectedVoiceURI}
                onChange={(e) => onSelectVoice(e.target.value)}
                disabled={voices.length === 0}
                className="w-full rounded-xl bg-slate-950/80 border border-white/15 px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-400"
              >
                {voices.length === 0 ? (
                  <option value="">Default browser voice</option>
                ) : (
                  voices.map((v) => (
                    <option key={v.voice.voiceURI} value={v.voice.voiceURI}>
                      {v.isPreferred ? `★ ${v.label}` : v.label}
                    </option>
                  ))
                )}
              </select>
            </label>

            <label className="block space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-300">Speed</span>
                <span className="font-mono text-cyan-300 tabular-nums">{rate.toFixed(2)}x</span>
              </div>
              <input
                type="range"
                min={0.65}
                max={1.5}
                step={0.05}
                value={rate}
                onChange={(e) => onRateChange(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </label>

            <label className="block space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-300">Pitch</span>
                <span className="font-mono text-purple-300 tabular-nums">{pitch.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0.6}
                max={1.45}
                step={0.05}
                value={pitch}
                onChange={(e) => onPitchChange(Number(e.target.value))}
                className="w-full accent-purple-400 cursor-pointer"
              />
            </label>
          </div>

          {error && (
            <p className="text-xs text-amber-300 border border-amber-400/25 bg-amber-500/10 rounded-xl px-3.5 py-2.5">
              {error}
            </p>
          )}
        </>
      )}
    </section>
  );
}
