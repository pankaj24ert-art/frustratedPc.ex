import { useCallback, useEffect, useState } from 'react';

export interface VoiceOption {
  voice: SpeechSynthesisVoice;
  label: string;
  isPreferred: boolean;
}

function scoreVoice(v: SpeechSynthesisVoice): number {
  const lang = v.lang.toLowerCase();
  const name = v.name.toLowerCase();
  if (lang === 'hi-in') return 100;
  if (lang.startsWith('hi')) return 90;
  if (lang === 'en-in') return 85;
  if (name.includes('india') || name.includes('hindi') || name.includes('ravi') || name.includes('heera') || name.includes('neerja') || name.includes('lekha')) return 80;
  if (lang.startsWith('en-gb') || lang.startsWith('en-us')) return 50;
  if (lang.startsWith('en')) return 40;
  return 10;
}

export function useSpeech() {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [voices, setVoices] = useState<VoiceOption[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>('');
  const [rate, setRate] = useState<number>(1.0);
  const [pitch, setPitch] = useState<number>(1.0);
  const [status, setStatus] = useState<'idle' | 'speaking' | 'paused'>('idle');
  const [error, setError] = useState<string | null>(null);

  const loadVoices = useCallback(() => {
    if (!supported) return;
    const raw = window.speechSynthesis.getVoices();
    if (raw.length === 0) return;

    const sorted = [...raw]
      .map((voice) => ({
        voice,
        score: scoreVoice(voice),
      }))
      .sort((a, b) => b.score - a.score || a.voice.name.localeCompare(b.voice.name))
      .map(({ voice, score }) => ({
        voice,
        label: `${voice.name} (${voice.lang})`,
        isPreferred: score >= 80,
      }));

    setVoices(sorted);
    setSelectedVoiceURI((prev) => {
      if (prev && sorted.some((v) => v.voice.voiceURI === prev)) return prev;
      return sorted[0]?.voice.voiceURI || '';
    });
  }, [supported]);

  useEffect(() => {
    if (!supported) return;
    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
      window.speechSynthesis.cancel();
    };
  }, [supported, loadVoices]);

  const stop = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setStatus('idle');
    setError(null);
  }, [supported]);

  const speak = useCallback(
    (text: string) => {
      if (!supported) {
        setError('Your browser does not support SpeechSynthesis voice output.');
        return;
      }
      const clean = text.trim();
      if (!clean) return;

      window.speechSynthesis.cancel();
      setError(null);

      const utterance = new SpeechSynthesisUtterance(clean);
      const chosen = voices.find((v) => v.voice.voiceURI === selectedVoiceURI)?.voice;
      if (chosen) {
        utterance.voice = chosen;
        utterance.lang = chosen.lang;
      } else {
        utterance.lang = 'en-IN';
      }
      utterance.rate = rate;
      utterance.pitch = pitch;

      utterance.onstart = () => setStatus('speaking');
      utterance.onpause = () => setStatus('paused');
      utterance.onresume = () => setStatus('speaking');
      utterance.onend = () => setStatus('idle');
      utterance.onerror = (event) => {
        if (event.error === 'interrupted' || event.error === 'canceled') {
          setStatus('idle');
          return;
        }
        setStatus('idle');
        setError('Speech playback hit an issue in this browser. Try another voice.');
      };

      try {
        window.speechSynthesis.speak(utterance);
        setStatus('speaking');
      } catch {
        setStatus('idle');
        setError('Could not start voice playback.');
      }
    },
    [supported, voices, selectedVoiceURI, rate, pitch]
  );

  const pause = useCallback(() => {
    if (!supported) return;
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      setStatus('paused');
    }
  }, [supported]);

  const resume = useCallback(() => {
    if (!supported) return;
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setStatus('speaking');
    }
  }, [supported]);

  return {
    supported,
    voices,
    selectedVoiceURI,
    setSelectedVoiceURI,
    rate,
    setRate,
    pitch,
    setPitch,
    status,
    error,
    speak,
    pause,
    resume,
    stop,
  };
}
