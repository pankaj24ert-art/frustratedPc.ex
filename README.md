# FrustratedPC.exe

> **"I'm Your Laptop, Not Your Employee!"**

An interactive AI-powered laptop simulator built for AI hackathons. Push a fictional cartoon laptop with Chrome tabs, VS Code, music, printed documents, and endless overtime — watch its facial expressions and Hinglish dialogue escalate from **Happy** to **Angry**, **Crying**, and **Complaint Mode** — then let **Google Gemini** generate a personalized sarcastic complaint letter and speak it aloud with animated lip-sync.

> **Disclaimer:** FrustratedPC.exe is 100% fictional entertainment. It never accesses, monitors, controls, or modifies your real computer, battery, browser tabs, or files.

## Features

- **Animated Cartoon Laptop Character:** Custom SVG + Framer Motion character with animated eyes, blinking, eyebrows, expressive arms, lip-sync mouth while speaking, stacked Chrome tab peeks, steam puffs, tear streams, floating `Zzz`, bouncing music notes, and dynamic neon glow.
- **8 Dynamic Emotional States:** `HAPPY`, `CONFUSED`, `TIRED`, `EXHAUSTED`, `ANGRY`, `CRYING`, `SLEEPY`, and `COMPLAINT`.
- **Live System Dashboard:** Tracks Battery %, Workload %, Frustration %, Chrome Tabs, Running Apps, Printed Docs, Working Hours, Music Status, Laptop Health, and 6 unlockable Achievements (`Tab Monster`, `Multitasking King`, `Battery Killer`, `Overwork Champion`, `Print Addict`, `DJ Overtime`).
- **Interactive Activity Simulator:** Open Chrome Tabs, Run VS Code, Play/Stop YouTube Music, Print Document, Work for 1 More Hour, Start Heavy Multitasking, Let the Laptop Rest, and Reset System.
- **Non-Repeating Hinglish Reactions:** Dynamic speech bubble dialogues and pop-up reaction toasts tailored to each emotion and action.
- **AI Complaint Generator (Gemini Backend):** Secure server-side `/api/complaint` endpoint powered by the official `@google/genai` SDK using the Interactions API (`ai.interactions.create`) with input validation, retry logic, configurable model ID, and a transparent offline fallback complaint if the API is unavailable.
- **Official Complaint Memo Card:** Displays `From / To / Subject`, live stats snapshot, Copy Complaint, Download `.txt`, Share Card, Generate Again, and Speak Complaint buttons.
- **Voice Output (SpeechSynthesis API):** Speaks the complaint aloud with `SPEAK MY COMPLAINT`, `PAUSE`, `RESUME`, and `STOP` controls, Hindi / Indian-English voice prioritization, dropdown voice selector, and speed & pitch sliders.
- **Synthesized Sound Effects:** Lightweight Web Audio API sound cues with a persistent Mute/Sound toggle.

## Technology Stack

- **Frontend:** React 19, Vite, TypeScript, Tailwind CSS v4, Framer Motion, Lucide React
- **Backend:** Node.js, Express (`server.ts`), `@google/genai` SDK, `dotenv`
- **Voice & Audio:** Browser Web Speech API (`speechSynthesis`) + Web Audio API

## Project Structure

```
.
├── server.ts                        # Express + Vite server & /api/complaint Gemini endpoint
├── index.html                       # Entry HTML with fonts & SEO metadata
├── metadata.json                    # App metadata & server-side Gemini capability
├── package.json                     # Scripts & dependencies
├── .env.example                     # Example environment variables (no secrets)
├── src/
│   ├── main.tsx                     # React entry point
│   ├── index.css                    # Tailwind v4 theme, glassmorphism & glow utilities
│   ├── types.ts                     # Shared TypeScript interfaces
│   ├── App.tsx                      # Main layout, state orchestration & toast system
│   ├── hooks/
│   │   └── useSpeech.ts             # SpeechSynthesis hook with voice ranking & controls
│   ├── lib/
│   │   ├── simulator.ts             # Workload/emotion engine, Hinglish dialogues & achievements
│   │   └── soundEffects.ts          # Web Audio API sound cue generator
│   └── components/
│       ├── LaptopCharacter.tsx      # Animated SVG cartoon laptop character
│       ├── DashboardStats.tsx       # Metrics, workload/battery bars & achievements
│       ├── ActivityPanel.tsx        # Simulator action buttons, rest & reset
│       ├── ComplaintSection.tsx     # AI complaint CTA, loading state & memo card
│       ├── VoiceControls.tsx        # Speak/pause/resume/stop & voice settings
│       └── AboutModal.tsx           # Fictional simulator disclaimer & info dialog
```

## Setup & Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` (or configure secrets in your hosting platform):
   ```env
   GEMINI_API_KEY="YOUR_API_KEY_HERE"
   GEMINI_MODEL="gemini-helium"
   ```
   Never expose `GEMINI_API_KEY` in frontend code.

3. **Run in development mode:**
   ```bash
   npm run dev
   ```
   The Express + Vite server runs on `http://localhost:3000`.

4. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

## API Endpoints

- `GET /api/health` — Returns server status, active model ID, and whether `GEMINI_API_KEY` is configured.
- `POST /api/complaint` — Validates simulator stats JSON and returns a unique ~150–230 word Hinglish complaint letter generated via Google Gemini (`ai.interactions.create`). If the API key is missing or the upstream API fails, returns an honest error status alongside a dynamic `fallbackComplaint` so the UI informs the user transparently.

## Testing the Core Flow

1. Open the app in your browser on port `3000`.
2. Observe the animated laptop character in `HAPPY` state.
3. Click **OPEN CHROME TAB**, **RUN VS CODE**, **PLAY YOUTUBE MUSIC**, **PRINT DOCUMENT**, **WORK FOR 1 MORE HOUR**, or **START HEAVY MULTITASKING** and watch the character shift mood, animate, and display Hinglish reactions.
4. Click **COMPLAIN ABOUT MY OWNER** to generate a personalized Hinglish complaint memo.
5. Press **SPEAK MY COMPLAINT** (adjust voice, speed, or pitch as desired) and watch the laptop lip-sync along.
6. Test **Copy Complaint**, **Download TXT**, **Share Card**, **Generate Again**, **LET THE LAPTOP REST**, and **RESET SYSTEM**.
