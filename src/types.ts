export type Emotion =
  | 'HAPPY'
  | 'CONFUSED'
  | 'TIRED'
  | 'EXHAUSTED'
  | 'ANGRY'
  | 'CRYING'
  | 'SLEEPY'
  | 'COMPLAINT';

export type LaptopHealth = 'Happy' | 'Stressed' | 'Exhausted' | 'Critical';

export type SimulatorActionType =
  | 'OPEN_TAB'
  | 'RUN_VSCODE'
  | 'TOGGLE_MUSIC'
  | 'PRINT_DOC'
  | 'WORK_HOUR'
  | 'HEAVY_MULTITASK'
  | 'REST'
  | 'RESET';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
}

export interface SimulatorState {
  battery: number;
  tabs: number;
  runningApps: number;
  appNames: string[];
  printedDocs: number;
  workingHours: number;
  musicPlaying: boolean;
  heavyMultitaskingCount: number;
  workload: number;
  frustration: number;
  emotion: Emotion;
  health: LaptopHealth;
  dialogue: string;
  recentActions: string[];
  restCount: number;
  totalActions: number;
  complaintMode: boolean;
}

export interface ComplaintResult {
  text: string;
  source: 'gemini' | 'fallback';
  model: string;
  generatedAt: string;
  warning?: string;
  statsSnapshot: {
    battery: number;
    tabs: number;
    runningApps: number;
    printedDocs: number;
    workingHours: number;
    workload: number;
    emotion: Emotion;
    musicPlaying: boolean;
  };
}

export interface ReactionToast {
  id: number;
  message: string;
  tone: 'info' | 'warn' | 'danger' | 'achievement' | 'relief';
}
