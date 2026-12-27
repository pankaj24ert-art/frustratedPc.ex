let audioCtx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freqStart: number,
  freqEnd: number,
  durationSec: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.06
) {
  const ctx = getContext();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), ctx.currentTime + durationSec);

    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(gainPeak, ctx.currentTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + durationSec + 0.02);
  } catch {
    // Audio playback blocked or unavailable; ignore gracefully.
  }
}

export type SoundCue =
  | 'tab'
  | 'app'
  | 'music'
  | 'print'
  | 'hour'
  | 'stress'
  | 'rest'
  | 'reset'
  | 'complaint'
  | 'achievement';

export function playSoundCue(cue: SoundCue, muted: boolean) {
  if (muted) return;
  switch (cue) {
    case 'tab':
      playTone(420, 620, 0.09, 'triangle', 0.05);
      break;
    case 'app':
      playTone(260, 480, 0.14, 'square', 0.03);
      break;
    case 'music':
      playTone(523, 659, 0.12, 'sine', 0.05);
      setTimeout(() => playTone(659, 784, 0.14, 'sine', 0.05), 85);
      break;
    case 'print':
      playTone(180, 220, 0.08, 'sawtooth', 0.025);
      setTimeout(() => playTone(210, 170, 0.11, 'sawtooth', 0.025), 90);
      break;
    case 'hour':
      playTone(300, 210, 0.18, 'triangle', 0.05);
      break;
    case 'stress':
      playTone(220, 110, 0.22, 'sawtooth', 0.045);
      setTimeout(() => playTone(165, 95, 0.24, 'sawtooth', 0.04), 120);
      break;
    case 'rest':
      playTone(440, 587, 0.18, 'sine', 0.05);
      setTimeout(() => playTone(587, 698, 0.24, 'sine', 0.04), 110);
      break;
    case 'reset':
      playTone(330, 660, 0.18, 'triangle', 0.05);
      break;
    case 'complaint':
      playTone(392, 523, 0.12, 'triangle', 0.05);
      setTimeout(() => playTone(523, 784, 0.2, 'sine', 0.05), 110);
      break;
    case 'achievement':
      playTone(523, 659, 0.11, 'sine', 0.05);
      setTimeout(() => playTone(659, 784, 0.11, 'sine', 0.05), 90);
      setTimeout(() => playTone(784, 1046, 0.22, 'sine', 0.05), 180);
      break;
  }
}
