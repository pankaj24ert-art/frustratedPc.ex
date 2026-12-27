import { AnimatePresence, motion } from 'framer-motion';
import { ShieldCheck, X } from 'lucide-react';

interface AboutModalProps {
  open: boolean;
  onClose: () => void;
}

export function AboutModal({ open, onClose }: AboutModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel rounded-2xl max-w-lg w-full p-6 sm:p-7 border border-cyan-400/30 space-y-4"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="about-title"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="about-title" className="font-display text-xl font-bold text-white">
                  About FrustratedPC.exe
                </h2>
                <p className="text-xs text-cyan-300 mt-0.5">
                  "I'm Your Laptop, Not Your Employee!"
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close about dialog"
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              FrustratedPC.exe is a playful AI hackathon simulator that imagines what your laptop would say if it acted like an overworked human employee. Stack Chrome tabs, launch VS Code, print documents, and watch its expressions shift from happy to angry, crying, and complaint mode.
            </p>

            <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4 flex items-start gap-3 text-xs text-slate-300 leading-relaxed">
              <ShieldCheck className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
              <span>
                This is 100% fictional entertainment. It never accesses, monitors, controls, or modifies your real computer, browser tabs, battery, or files.
              </span>
            </div>

            <div className="text-xs text-slate-400 pt-1">
              Built with React, Vite, Tailwind CSS, Framer Motion, Web Speech API, Express, and Google Gemini via the server-side Interactions API.
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-xl text-xs font-semibold bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition-colors cursor-pointer"
              >
                Got it
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
