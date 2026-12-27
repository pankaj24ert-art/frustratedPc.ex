import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, RefreshCw, Volume2, X } from 'lucide-react';
import type { EmojiAnimStyle, EmojiJoke } from '../lib/jokes';

interface JokePopupModalProps {
  open: boolean;
  joke: EmojiJoke | null;
  onNext: () => void;
  onSpeak: (text: string) => void;
  onClose: () => void;
}

function getWackyEmojiMotion(style: EmojiAnimStyle) {
  switch (style) {
    case 'hyper':
      return {
        animate: {
          x: [0, -10, 10, -8, 8, 0],
          y: [0, -14, 0, -10, 0],
          rotate: [0, -14, 14, -10, 10, 0],
          scale: [1, 1.12, 0.96, 1.1, 1],
        },
        transition: { duration: 1.05, repeat: Infinity, ease: 'easeInOut' as const },
      };
    case 'dizzy':
      return {
        animate: {
          rotate: [0, 18, -18, 22, -16, 0],
          scale: [1, 1.14, 0.94, 1.08, 1],
          y: [0, -6, 6, -4, 0],
        },
        transition: { duration: 1.9, repeat: Infinity, ease: 'easeInOut' as const },
      };
    case 'jump':
      return {
        animate: {
          y: [0, -28, 0, -18, 0],
          scaleX: [1, 0.9, 1.15, 0.94, 1],
          scaleY: [1, 1.16, 0.84, 1.1, 1],
          rotate: [0, -8, 8, -4, 0],
        },
        transition: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' as const },
      };
    case 'dramatic':
      return {
        animate: {
          rotate: [0, -20, 14, -26, 0],
          y: [0, 8, -10, 12, 0],
          scale: [1, 1.08, 0.95, 1.14, 1],
        },
        transition: { duration: 2.1, repeat: Infinity, ease: 'easeInOut' as const },
      };
    case 'groove':
      return {
        animate: {
          x: [0, -12, 0, 12, 0],
          y: [0, -8, 0, -8, 0],
          rotate: [-10, 10, -10, 10, -10],
          scale: [1, 1.07, 1, 1.07, 1],
        },
        transition: { duration: 1.6, repeat: Infinity, ease: 'easeInOut' as const },
      };
    case 'jelly':
    default:
      return {
        animate: {
          scaleX: [1, 1.24, 0.84, 1.14, 0.94, 1],
          scaleY: [1, 0.8, 1.22, 0.88, 1.08, 1],
          y: [0, 6, -16, 2, -6, 0],
        },
        transition: { duration: 1.55, repeat: Infinity, ease: 'easeInOut' as const },
      };
  }
}

const ORBIT_POSITIONS = [
  'top-2 left-6',
  'top-6 right-5',
  'bottom-2 left-10',
];

export function JokePopupModal({
  open,
  joke,
  onNext,
  onSpeak,
  onClose,
}: JokePopupModalProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!joke) return;
    try {
      await navigator.clipboard.writeText(`${joke.emoji} ${joke.text}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failures
    }
  };

  const wacky = joke ? getWackyEmojiMotion(joke.anim) : getWackyEmojiMotion('jelly');

  return (
    <AnimatePresence>
      {open && joke && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/78 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.84, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 12 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            className="relative glass-panel rounded-3xl max-w-lg w-full p-6 sm:p-8 text-center border overflow-hidden"
            style={{
              borderColor: `${joke.accentHex}70`,
              boxShadow: `0 0 64px ${joke.accentHex}35`,
            }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="joke-modal-title"
          >
            {/* Ambient radial glow behind emoji stage */}
            <div
              className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full blur-3xl opacity-40 transition-colors duration-300"
              style={{ backgroundColor: joke.accentHex }}
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close joke popup"
              className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer z-20"
            >
              <X className="w-4 h-4" />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={joke.id}
                initial={{ opacity: 0, scale: 0.55, rotate: -18 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.72, rotate: 16 }}
                transition={{ type: 'spring', stiffness: 280, damping: 17 }}
                className="relative z-10 space-y-5"
              >
                {/* Giant Animated Emoji Stage */}
                <div className="relative mx-auto w-56 h-48 sm:w-64 sm:h-52 flex items-center justify-center">
                  {/* Pulsing neon ring */}
                  <motion.div
                    className="absolute inset-4 rounded-full border-2"
                    style={{ borderColor: `${joke.accentHex}55` }}
                    animate={{ scale: [0.92, 1.08, 0.92], opacity: [0.4, 0.85, 0.4] }}
                    transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <motion.div
                    className="absolute inset-8 rounded-full border border-dashed"
                    style={{ borderColor: `${joke.accentHex}70` }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                  />

                  {/* Wacky Orbiting Mini Emojis */}
                  {joke.orbitEmojis.map((mini, idx) => (
                    <motion.span
                      key={`${joke.id}-${idx}`}
                      aria-hidden="true"
                      className={`absolute ${ORBIT_POSITIONS[idx]} text-3xl sm:text-4xl select-none drop-shadow-[0_6px_12px_rgba(0,0,0,0.5)]`}
                      animate={{
                        y: [0, idx % 2 === 0 ? -14 : 12, 0],
                        x: [0, idx === 1 ? 8 : -8, 0],
                        rotate: [0, idx % 2 === 0 ? 22 : -22, 0],
                        scale: [0.9, 1.2, 0.9],
                      }}
                      transition={{
                        duration: 1.8 + idx * 0.35,
                        repeat: Infinity,
                        delay: idx * 0.25,
                        ease: 'easeInOut',
                      }}
                    >
                      {mini}
                    </motion.span>
                  ))}

                  {/* Centerpiece Giant Wacky Emoji */}
                  <motion.div
                    animate={wacky.animate}
                    transition={wacky.transition}
                    className="relative z-10 text-[7.2rem] sm:text-[8.6rem] leading-none select-none drop-shadow-[0_14px_30px_rgba(0,0,0,0.55)]"
                    aria-hidden="true"
                  >
                    {joke.emoji}
                  </motion.div>
                </div>

                <div className="space-y-2.5">
                  <div
                    id="joke-modal-title"
                    className="font-mono text-xs font-semibold tracking-wide"
                    style={{ color: joke.accentHex }}
                  >
                    {joke.tag}
                  </div>
                  <p className="text-base sm:text-lg font-medium text-white leading-relaxed">
                    {joke.text}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Modal Buttons */}
            <div className="relative z-10 mt-7 flex flex-wrap items-center justify-center gap-2.5">
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={onNext}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold tracking-wide text-slate-950 bg-gradient-to-r from-cyan-400 to-purple-400 hover:brightness-110 transition-all cursor-pointer whitespace-nowrap"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                EK AUR JOKE
              </motion.button>

              <button
                type="button"
                onClick={() => onSpeak(joke.text)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold border border-white/15 bg-white/5 text-slate-100 hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Volume2 className="w-3.5 h-3.5 text-cyan-300" />
                Sunao
              </button>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold border border-white/15 bg-white/5 text-slate-100 hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
