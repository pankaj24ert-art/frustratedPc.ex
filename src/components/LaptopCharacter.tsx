import { AnimatePresence, motion } from 'framer-motion';
import { Volume2 } from 'lucide-react';
import { EMOTION_META } from '../lib/simulator';
import type { Emotion } from '../types';

interface LaptopCharacterProps {
  emotion: Emotion;
  dialogue: string;
  battery: number;
  workload: number;
  tabs: number;
  musicPlaying: boolean;
  isSpeaking: boolean;
  pulseKey: number;
}

export function LaptopCharacter({
  emotion,
  dialogue,
  battery,
  workload,
  tabs,
  musicPlaying,
  isSpeaking,
  pulseKey,
}: LaptopCharacterProps) {
  const meta = EMOTION_META[emotion];
  const accent = meta.accentHex;
  const visibleTabPeek = Math.min(8, Math.max(0, tabs - 1));

  // Subtle body bounce/shake tuned to emotional state
  const bodyAnimation =
    emotion === 'ANGRY'
      ? { x: [0, -3, 3, -2.5, 2.5, 0], y: [0, -1, 0, -1, 0], rotate: [0, -0.6, 0.6, 0] }
      : emotion === 'CRYING'
        ? { y: [0, 3, 0, 2, 0], rotate: [0, -0.8, 0.8, 0] }
        : emotion === 'SLEEPY'
          ? { y: [0, 5, 0], rotate: [0, 1.4, 0] }
          : emotion === 'EXHAUSTED'
            ? { y: [0, 4, 0], rotate: [0, -1, 0] }
            : isSpeaking
              ? { y: [0, -3, 0], scale: [1, 1.012, 1] }
              : { y: [0, -5, 0] };

  const bodyTransition =
    emotion === 'ANGRY'
      ? { duration: 0.45, repeat: Infinity, repeatDelay: 0.35 }
      : emotion === 'SLEEPY'
        ? { duration: 3.4, repeat: Infinity, ease: 'easeInOut' as const }
        : isSpeaking
          ? { duration: 0.55, repeat: Infinity, ease: 'easeInOut' as const }
          : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' as const };

  // Arm poses [leftRotate, rightRotate, leftY, rightY]
  const armPose = (() => {
    if (isSpeaking) return { lRot: -22, rRot: 28, lY: -8, rY: -12 };
    switch (emotion) {
      case 'HAPPY':
        return { lRot: -18, rRot: 22, lY: -6, rY: -8 };
      case 'CONFUSED':
        return { lRot: -10, rRot: 55, lY: 0, rY: -18 };
      case 'TIRED':
        return { lRot: 18, rRot: -18, lY: 8, rY: 8 };
      case 'EXHAUSTED':
        return { lRot: 28, rRot: -28, lY: 14, rY: 14 };
      case 'ANGRY':
        return { lRot: -52, rRot: 52, lY: -22, rY: -22 };
      case 'CRYING':
        return { lRot: -46, rRot: 46, lY: -16, rY: -16 };
      case 'SLEEPY':
        return { lRot: 22, rRot: -22, lY: 10, rY: 10 };
      case 'COMPLAINT':
        return { lRot: -26, rRot: 48, lY: -6, rY: -24 };
    }
  })();

  const lipColor = battery <= 20 ? '#ef4444' : battery <= 45 ? '#f59e0b' : '#22d3ee';

  return (
    <div className="relative flex flex-col items-center w-full max-w-[680px] mx-auto select-none">
      {/* Speech Bubble */}
      <div className="relative w-full max-w-[540px] mb-5 z-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${emotion}-${dialogue}`}
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative glass-panel px-5 py-3.5 rounded-2xl text-center"
            style={{
              borderColor: `${accent}55`,
              boxShadow: `0 0 28px ${accent}22`,
            }}
          >
            <div className="flex items-center justify-center gap-2 text-xs text-slate-400 mb-1">
              <span className="font-mono font-semibold tracking-wide" style={{ color: accent }}>
                {meta.label}
              </span>
              <span aria-hidden="true">·</span>
              <span>{meta.subtitle}</span>
              {isSpeaking && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-cyan-300">
                    <Volume2 className="w-3.5 h-3.5" />
                    Speaking
                  </span>
                </>
              )}
            </div>
            <p className="text-[15px] sm:text-base font-medium text-white leading-snug">
              "{dialogue}"
            </p>
            {/* Pointer arrow */}
            <div
              className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-4 h-4 rotate-45 bg-[#0c1326] border-r border-b"
              style={{ borderColor: `${accent}55` }}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Ambient Neon Glow behind character */}
      <motion.div
        className="relative w-full flex items-center justify-center"
        key={pulseKey}
        initial={{ scale: 0.985 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[440px] h-[240px] sm:h-[300px] rounded-full blur-[72px] opacity-35 transition-colors duration-500"
          style={{ backgroundColor: accent }}
        />

        {/* Character SVG */}
        <motion.svg
          viewBox="0 0 560 365"
          className="relative z-10 w-full max-w-[560px] h-auto overflow-visible"
          role="img"
          aria-label={`Animated cartoon laptop character feeling ${meta.label}`}
          animate={bodyAnimation}
          transition={bodyTransition}
        >
          <defs>
            <linearGradient id="lidGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="50%" stopColor="#111827" />
              <stop offset="100%" stopColor="#0b1120" />
            </linearGradient>
            <linearGradient id="screenGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0d1730" />
              <stop offset="65%" stopColor="#070c1a" />
              <stop offset="100%" stopColor="#0d1228" />
            </linearGradient>
            <linearGradient id="deckGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#26334d" />
              <stop offset="100%" stopColor="#0e1528" />
            </linearGradient>
            <filter id="neonGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Desk Shadow */}
          <ellipse cx="280" cy="340" rx="210" ry="18" fill={accent} opacity="0.16" />
          <ellipse cx="280" cy="340" rx="185" ry="12" fill="#020617" opacity="0.72" />

          {/* Stacked Chrome tabs peeking out the top bezel */}
          {Array.from({ length: visibleTabPeek }).map((_, idx) => {
            const xOffset = 148 + idx * 33;
            const colors = ['#22d3ee', '#818cf8', '#a855f7', '#38bdf8', '#f59e0b', '#f43f5e', '#34d399', '#c084fc'];
            return (
              <motion.g
                key={idx}
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.25 }}
              >
                <rect
                  x={xOffset}
                  y={36 - (idx % 2) * 3}
                  width="28"
                  height="18"
                  rx="5"
                  fill="#0f172a"
                  stroke={colors[idx % colors.length]}
                  strokeWidth="1.5"
                />
                <circle cx={xOffset + 8} cy={44 - (idx % 2) * 3} r="2.2" fill={colors[idx % colors.length]} />
                <line
                  x1={xOffset + 14}
                  y1={44 - (idx % 2) * 3}
                  x2={xOffset + 23}
                  y2={44 - (idx % 2) * 3}
                  stroke="#94a3b8"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </motion.g>
            );
          })}

          {/* Floating Music Notes */}
          {musicPlaying && (
            <g>
              <motion.text
                x="116"
                y="74"
                fill="#22d3ee"
                fontSize="24"
                fontWeight="700"
                animate={{ y: [0, -18, -28], opacity: [0.2, 1, 0], x: [0, -8, -14] }}
                transition={{ duration: 2.0, repeat: Infinity, ease: 'easeOut' }}
              >
                ♪
              </motion.text>
              <motion.text
                x="426"
                y="88"
                fill="#c084fc"
                fontSize="26"
                fontWeight="700"
                animate={{ y: [0, -22, -32], opacity: [0.2, 1, 0], x: [0, 8, 16] }}
                transition={{ duration: 2.2, repeat: Infinity, delay: 0.7, ease: 'easeOut' }}
              >
                ♫
              </motion.text>
            </g>
          )}

          {/* Steam Puffs (Angry / Exhausted) */}
          {(emotion === 'ANGRY' || emotion === 'EXHAUSTED') && (
            <g>
              {[136, 424].map((cx, i) => (
                <motion.g
                  key={cx}
                  animate={{ y: [0, -26], opacity: [0.85, 0], scale: [0.7, 1.35] }}
                  transition={{ duration: emotion === 'ANGRY' ? 0.9 : 1.8, repeat: Infinity, delay: i * 0.35 }}
                >
                  <circle cx={cx} cy={78} r="10" fill={emotion === 'ANGRY' ? '#fb7185' : '#cbd5e1'} opacity="0.55" />
                  <circle
                    cx={cx + (i === 0 ? -9 : 9)}
                    cy={68}
                    r="7"
                    fill={emotion === 'ANGRY' ? '#fca5a5' : '#e2e8f0'}
                    opacity="0.45"
                  />
                </motion.g>
              ))}
            </g>
          )}

          {/* Floating Zzz (Sleepy) */}
          {emotion === 'SLEEPY' && (
            <g fill="#c4b5fd" fontWeight="700" fontFamily="Bricolage Grotesque, sans-serif">
              <motion.text
                x="398"
                y="84"
                fontSize="22"
                animate={{ y: [0, -18], x: [0, 8], opacity: [0, 1, 0] }}
                transition={{ duration: 2.4, repeat: Infinity }}
              >
                Z
              </motion.text>
              <motion.text
                x="418"
                y="62"
                fontSize="16"
                animate={{ y: [0, -18], x: [0, 10], opacity: [0, 1, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, delay: 0.7 }}
              >
                z
              </motion.text>
              <motion.text
                x="434"
                y="46"
                fontSize="12"
                animate={{ y: [0, -16], x: [0, 10], opacity: [0, 1, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, delay: 1.4 }}
              >
                z
              </motion.text>
            </g>
          )}

          {/* Speaking Audio Wave Bars beside screen */}
          {isSpeaking && (
            <g fill={accent}>
              {[0, 1, 2].map((i) => (
                <motion.rect
                  key={`lwave-${i}`}
                  x={92 - i * 10}
                  y={140}
                  width="4.5"
                  height="28"
                  rx="2.5"
                  style={{ originY: '154px' }}
                  animate={{ scaleY: [0.35, 1.35, 0.5, 1.1, 0.35] }}
                  transition={{ duration: 0.65, repeat: Infinity, delay: i * 0.12 }}
                />
              ))}
              {[0, 1, 2].map((i) => (
                <motion.rect
                  key={`rwave-${i}`}
                  x={463 + i * 10}
                  y={140}
                  width="4.5"
                  height="28"
                  rx="2.5"
                  style={{ originY: '154px' }}
                  animate={{ scaleY: [0.4, 1.4, 0.45, 1.05, 0.4] }}
                  transition={{ duration: 0.65, repeat: Infinity, delay: i * 0.12 + 0.08 }}
                />
              ))}
            </g>
          )}

          {/* Left Arm */}
          <motion.g
            animate={{ rotate: armPose.lRot, y: armPose.lY }}
            transition={{ type: 'spring', stiffness: 180, damping: 16 }}
            style={{ originX: '122px', originY: '175px' }}
          >
            <path
              d="M 124 176 Q 76 178 58 148"
              fill="none"
              stroke="#64748b"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M 124 176 Q 76 178 58 148"
              fill="none"
              stroke={accent}
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.7"
            />
            {/* Hand */}
            <circle cx="54" cy="144" r="14" fill="#1e293b" stroke={accent} strokeWidth="2.5" />
            <circle cx="46" cy="136" r="4" fill="#cbd5e1" opacity="0.65" />
          </motion.g>

          {/* Right Arm */}
          <motion.g
            animate={{ rotate: armPose.rRot, y: armPose.rY }}
            transition={{ type: 'spring', stiffness: 180, damping: 16 }}
            style={{ originX: '438px', originY: '175px' }}
          >
            <path
              d="M 436 176 Q 484 178 502 148"
              fill="none"
              stroke="#64748b"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M 436 176 Q 484 178 502 148"
              fill="none"
              stroke={accent}
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.7"
            />
            {/* Hand */}
            <circle cx="506" cy="144" r="14" fill="#1e293b" stroke={accent} strokeWidth="2.5" />
            {emotion === 'COMPLAINT' && (
              <g transform="translate(494, 86) rotate(8)">
                <rect x="0" y="0" width="50" height="44" rx="6" fill="#f8fafc" stroke={accent} strokeWidth="2.5" />
                <line x1="9" y1="12" x2="41" y2="12" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
                <line x1="9" y1="22" x2="36" y2="22" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="9" y1="32" x2="28" y2="32" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />
              </g>
            )}
            <circle cx="514" cy="136" r="4" fill="#cbd5e1" opacity="0.65" />
          </motion.g>

          {/* Laptop Lid Outer Shell */}
          <rect
            x="118"
            y="48"
            width="324"
            height="210"
            rx="22"
            fill="url(#lidGrad)"
            stroke={accent}
            strokeWidth="2.6"
            filter="url(#neonGlow)"
            style={{ transition: 'stroke 350ms ease' }}
          />

          {/* Webcam Dot */}
          <circle cx="280" cy="61" r="3.2" fill="#0f172a" stroke="#475569" strokeWidth="1" />
          <circle cx="280" cy="61" r="1.3" fill={workload >= 80 ? '#ef4444' : '#22d3ee'} />

          {/* Inner Screen */}
          <rect
            x="132"
            y="70"
            width="296"
            height="172"
            rx="14"
            fill="url(#screenGrad)"
            stroke={`${accent}44`}
            strokeWidth="1.2"
          />

          {/* Subtle screen scanline / reflection */}
          <path d="M 140 78 L 235 78 L 160 234 L 140 234 Z" fill="#ffffff" opacity="0.035" />

          {/* Screen Workload Corner Indicator */}
          <text
            x="148"
            y="91"
            fill="#64748b"
            fontSize="10.5"
            fontFamily="JetBrains Mono, monospace"
          >
            LOAD {workload}%
          </text>
          <text
            x="412"
            y="91"
            textAnchor="end"
            fill={lipColor}
            fontSize="10.5"
            fontFamily="JetBrains Mono, monospace"
          >
            BAT {battery}%
          </text>

          {/* Cheek Blush / Stress Tint */}
          <ellipse
            cx="196"
            cy="182"
            rx="19"
            ry="8"
            fill={emotion === 'ANGRY' ? '#ef4444' : emotion === 'CRYING' ? '#ec4899' : accent}
            opacity={emotion === 'ANGRY' || emotion === 'CRYING' ? 0.34 : 0.16}
          />
          <ellipse
            cx="364"
            cy="182"
            rx="19"
            ry="8"
            fill={emotion === 'ANGRY' ? '#ef4444' : emotion === 'CRYING' ? '#ec4899' : accent}
            opacity={emotion === 'ANGRY' || emotion === 'CRYING' ? 0.34 : 0.16}
          />

          {/* Eyebrows */}
          <g stroke={accent} strokeWidth="6" strokeLinecap="round" fill="none">
            {emotion === 'HAPPY' && (
              <>
                <motion.path d="M 200 120 Q 220 109 240 120" animate={{ y: [0, -2, 0] }} transition={{ duration: 2.2, repeat: Infinity }} />
                <motion.path d="M 320 120 Q 340 109 360 120" animate={{ y: [0, -2, 0] }} transition={{ duration: 2.2, repeat: Infinity }} />
              </>
            )}
            {emotion === 'CONFUSED' && (
              <>
                <path d="M 198 124 Q 218 118 240 122" />
                <path d="M 320 118 Q 340 104 362 114" />
              </>
            )}
            {emotion === 'TIRED' && (
              <>
                <path d="M 198 124 L 242 118" />
                <path d="M 318 118 L 362 124" />
              </>
            )}
            {emotion === 'EXHAUSTED' && (
              <>
                <path d="M 196 128 L 242 117" />
                <path d="M 318 117 L 364 128" />
              </>
            )}
            {emotion === 'ANGRY' && (
              <>
                <path d="M 198 110 L 245 128" stroke="#fb7185" />
                <path d="M 315 128 L 362 110" stroke="#fb7185" />
              </>
            )}
            {emotion === 'CRYING' && (
              <>
                <path d="M 196 128 Q 218 120 242 114" stroke="#f472b6" />
                <path d="M 318 114 Q 342 120 364 128" stroke="#f472b6" />
              </>
            )}
            {emotion === 'SLEEPY' && (
              <>
                <path d="M 200 126 Q 220 122 240 126" opacity="0.65" />
                <path d="M 320 126 Q 340 122 360 126" opacity="0.65" />
              </>
            )}
            {emotion === 'COMPLAINT' && (
              <>
                <path d="M 198 113 L 244 124" stroke="#c084fc" />
                <path d="M 316 124 L 362 113" stroke="#c084fc" />
              </>
            )}
          </g>

          {/* Eyes */}
          <g>
            {emotion === 'SLEEPY' ? (
              <g fill="none" stroke={accent} strokeWidth="5.5" strokeLinecap="round">
                <path d="M 198 152 Q 220 164 242 152" />
                <path d="M 318 152 Q 340 164 362 152" />
              </g>
            ) : emotion === 'EXHAUSTED' ? (
              <g>
                {/* Heavy tired oval eyes with swirling bags */}
                <rect x="197" y="138" width="46" height="24" rx="12" fill={accent} opacity="0.2" stroke={accent} strokeWidth="3" />
                <rect x="317" y="138" width="46" height="24" rx="12" fill={accent} opacity="0.2" stroke={accent} strokeWidth="3" />
                <motion.circle cx="220" cy="150" r="5" fill="#fff" animate={{ cx: [216, 224, 216] }} transition={{ duration: 2.2, repeat: Infinity }} />
                <motion.circle cx="340" cy="150" r="5" fill="#fff" animate={{ cx: [344, 336, 344] }} transition={{ duration: 2.2, repeat: Infinity }} />
                <path d="M 200 171 Q 220 177 240 171" fill="none" stroke="#94a3b8" strokeWidth="2" opacity="0.6" />
                <path d="M 320 171 Q 340 177 360 171" fill="none" stroke="#94a3b8" strokeWidth="2" opacity="0.6" />
              </g>
            ) : emotion === 'CRYING' ? (
              <g>
                <rect x="197" y="134" width="46" height="32" rx="14" fill="#f472b6" opacity="0.26" stroke="#f472b6" strokeWidth="3" />
                <rect x="317" y="134" width="46" height="32" rx="14" fill="#f472b6" opacity="0.26" stroke="#f472b6" strokeWidth="3" />
                <circle cx="220" cy="148" r="7" fill="#fff" />
                <circle cx="340" cy="148" r="7" fill="#fff" />
                <circle cx="223" cy="145" r="2.5" fill="#f472b6" />
                <circle cx="343" cy="145" r="2.5" fill="#f472b6" />
                {/* Animated Tear Streams */}
                <motion.path
                  d="M 205 162 Q 198 188 205 212"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="6"
                  strokeLinecap="round"
                  opacity="0.85"
                  animate={{ pathLength: [0.3, 1, 0.3], opacity: [0.4, 0.95, 0.4] }}
                  transition={{ duration: 0.9, repeat: Infinity }}
                />
                <motion.path
                  d="M 355 162 Q 362 188 355 212"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="6"
                  strokeLinecap="round"
                  opacity="0.85"
                  animate={{ pathLength: [0.3, 1, 0.3], opacity: [0.4, 0.95, 0.4] }}
                  transition={{ duration: 0.9, repeat: Infinity, delay: 0.25 }}
                />
              </g>
            ) : emotion === 'ANGRY' ? (
              <g>
                <path d="M 196 135 L 244 147 L 242 162 Q 220 170 198 158 Z" fill="#ef4444" filter="url(#neonGlow)" />
                <path d="M 364 135 L 316 147 L 318 162 Q 340 170 362 158 Z" fill="#ef4444" filter="url(#neonGlow)" />
                <circle cx="224" cy="151" r="4.2" fill="#fff7ed" />
                <circle cx="336" cy="151" r="4.2" fill="#fff7ed" />
              </g>
            ) : (
              <motion.g
                style={{ originY: '149px' }}
                animate={{ scaleY: [1, 1, 0.12, 1, 1] }}
                transition={{ duration: 4.4, repeat: Infinity, times: [0, 0.9, 0.94, 0.98, 1] }}
              >
                {/* Left Eye */}
                <rect
                  x="199"
                  y={emotion === 'TIRED' ? 142 : 132}
                  width="42"
                  height={emotion === 'TIRED' ? 22 : 34}
                  rx={emotion === 'TIRED' ? 10 : 17}
                  fill={accent}
                  filter="url(#neonGlow)"
                />
                <circle cx={emotion === 'CONFUSED' ? 225 : 220} cy={emotion === 'TIRED' ? 152 : 147} r="6.5" fill="#060b18" />
                <circle cx={emotion === 'CONFUSED' ? 228 : 223} cy={emotion === 'TIRED' ? 149 : 143} r="2.6" fill="#ffffff" />

                {/* Right Eye */}
                <rect
                  x="319"
                  y={emotion === 'TIRED' ? 142 : 132}
                  width="42"
                  height={emotion === 'TIRED' ? 22 : 34}
                  rx={emotion === 'TIRED' ? 10 : 17}
                  fill={accent}
                  filter="url(#neonGlow)"
                />
                <circle cx={emotion === 'CONFUSED' ? 345 : 340} cy={emotion === 'TIRED' ? 152 : 147} r="6.5" fill="#060b18" />
                <circle cx={emotion === 'CONFUSED' ? 348 : 343} cy={emotion === 'TIRED' ? 149 : 143} r="2.6" fill="#ffffff" />
              </motion.g>
            )}
          </g>

          {/* Sweat Drop for Tired / Exhausted */}
          {(emotion === 'TIRED' || emotion === 'EXHAUSTED') && (
            <motion.path
              d="M 392 108 Q 402 124 392 132 Q 382 124 392 108 Z"
              fill="#38bdf8"
              animate={{ y: [0, 14], opacity: [0.95, 0.25] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          )}

          {/* Mouth (with real-time speaking lip-sync!) */}
          <g>
            {isSpeaking ? (
              <motion.ellipse
                cx="280"
                cy="202"
                rx="22"
                ry="11"
                fill={accent}
                animate={{ ry: [5, 14, 7, 16, 4, 12, 5], rx: [20, 26, 18, 24, 20] }}
                transition={{ duration: 0.42, repeat: Infinity, ease: 'easeInOut' }}
                filter="url(#neonGlow)"
              />
            ) : emotion === 'HAPPY' ? (
              <path
                d="M 244 192 Q 280 226 316 192"
                fill="none"
                stroke={accent}
                strokeWidth="6"
                strokeLinecap="round"
                filter="url(#neonGlow)"
              />
            ) : emotion === 'CONFUSED' ? (
              <path
                d="M 248 202 Q 266 190 280 202 T 312 197"
                fill="none"
                stroke={accent}
                strokeWidth="5.5"
                strokeLinecap="round"
              />
            ) : emotion === 'TIRED' ? (
              <path
                d="M 250 204 Q 280 194 310 204"
                fill="none"
                stroke={accent}
                strokeWidth="5.5"
                strokeLinecap="round"
              />
            ) : emotion === 'EXHAUSTED' ? (
              <ellipse cx="280" cy="204" rx="22" ry="11" fill="#0f172a" stroke={accent} strokeWidth="4.5" />
            ) : emotion === 'ANGRY' ? (
              <path
                d="M 244 212 L 260 196 L 274 208 L 288 196 L 302 208 L 316 196"
                fill="none"
                stroke="#ef4444"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#neonGlow)"
              />
            ) : emotion === 'CRYING' ? (
              <path
                d="M 246 214 Q 280 184 314 214"
                fill="none"
                stroke="#f472b6"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
            ) : emotion === 'SLEEPY' ? (
              <motion.ellipse
                cx="280"
                cy="204"
                rx="9"
                ry="8"
                fill="#0f172a"
                stroke={accent}
                strokeWidth="4"
                animate={{ ry: [5, 11, 5], rx: [7, 11, 7] }}
                transition={{ duration: 3.4, repeat: Infinity }}
              />
            ) : (
              <path
                d="M 244 198 Q 280 218 316 198"
                fill="none"
                stroke="#c084fc"
                strokeWidth="6"
                strokeLinecap="round"
              />
            )}
          </g>

          {/* Laptop Hinge */}
          <rect x="130" y="254" width="300" height="9" rx="4" fill="#0b1120" stroke="#334155" strokeWidth="1" />

          {/* Laptop Base / Keyboard Deck */}
          <path
            d="M 118 262 L 442 262 L 494 316 Q 498 324 488 326 L 72 326 Q 62 324 66 316 Z"
            fill="url(#deckGrad)"
            stroke={`${accent}66`}
            strokeWidth="2"
          />

          {/* Subtle Glowing Key Rows */}
          {[0, 1, 2].map((row) => {
            const y = 272 + row * 12;
            const inset = 122 - row * 11;
            const width = 316 + row * 22;
            const count = 11 + row;
            const keyW = (width - (count - 1) * 4) / count;
            return (
              <g key={row}>
                {Array.from({ length: count }).map((_, col) => (
                  <rect
                    key={col}
                    x={inset + col * (keyW + 4)}
                    y={y}
                    width={keyW}
                    height="8.5"
                    rx="2"
                    fill="#0b1224"
                    stroke={accent}
                    strokeOpacity="0.28"
                    strokeWidth="0.9"
                  />
                ))}
              </g>
            );
          })}

          {/* Trackpad */}
          <rect
            x="232"
            y="309"
            width="96"
            height="12"
            rx="4"
            fill="#0b1224"
            stroke="#475569"
            strokeWidth="1"
          />

          {/* Front Battery Glow Strip */}
          <rect x="170" y="326" width="220" height="5" rx="2.5" fill="#0f172a" />
          <motion.rect
            x="170"
            y="326"
            width={(220 * battery) / 100}
            height="5"
            rx="2.5"
            fill={lipColor}
            animate={{ width: (220 * battery) / 100 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            filter="url(#neonGlow)"
          />
        </motion.svg>
      </motion.div>
    </div>
  );
}
