import type { Achievement, Emotion, LaptopHealth, SimulatorActionType, SimulatorState } from '../types';

export const EXTRA_APPS = [
  'Docker Desktop',
  'Figma',
  'Slack',
  'Postman',
  'Android Studio',
  'Discord',
  'Notion',
  'Blender',
  'Zoom Call',
  'OBS Studio',
  'Spotify Web',
  'Local Server',
];

export const EMOTION_META: Record<
  Emotion,
  {
    label: string;
    subtitle: string;
    accentHex: string;
    glowClass: string;
  }
> = {
  HAPPY: {
    label: 'HAPPY',
    subtitle: 'Smooth sailing · Zero fan noise',
    accentHex: '#22d3ee',
    glowClass: 'text-cyan-300',
  },
  CONFUSED: {
    label: 'CONFUSED',
    subtitle: 'Suspicious about these tabs',
    accentHex: '#818cf8',
    glowClass: 'text-indigo-300',
  },
  TIRED: {
    label: 'TIRED',
    subtitle: 'Needs a chai break soon',
    accentHex: '#f59e0b',
    glowClass: 'text-amber-300',
  },
  EXHAUSTED: {
    label: 'EXHAUSTED',
    subtitle: 'RAM running on pure prayers',
    accentHex: '#f97316',
    glowClass: 'text-orange-300',
  },
  ANGRY: {
    label: 'ANGRY',
    subtitle: 'Cooling fan at takeoff speed',
    accentHex: '#ef4444',
    glowClass: 'text-rose-400',
  },
  CRYING: {
    label: 'CRYING',
    subtitle: 'Emotionally filing HR ticket',
    accentHex: '#ec4899',
    glowClass: 'text-pink-300',
  },
  SLEEPY: {
    label: 'SLEEPY',
    subtitle: 'Dreaming of Shutdown mode',
    accentHex: '#a78bfa',
    glowClass: 'text-violet-300',
  },
  COMPLAINT: {
    label: 'COMPLAINT MODE',
    subtitle: 'Official letter ready for owner',
    accentHex: '#c084fc',
    glowClass: 'text-purple-300',
  },
};

export const EMOTION_DIALOGUES: Record<Emotion, string[]> = {
  HAPPY: [
    'Bhai, aaj toh bada productive din hai!',
    'Mast chal raha hoon, bas aise hi chill raho!',
    'Fan shant hai, battery full hai. Zindagi set hai boss!',
    'Ek-do tabs aur? Haan bhai, utna toh handle kar loonga!',
  ],
  CONFUSED: [
    'Bhai, itne saare tabs kyun khol diye?',
    'Arey ruko, yeh sab ek saath zaroori hai kya?',
    'Stack Overflow, ChatGPT aur meme page — kaam chal raha hai ya research?',
    'Mera dimag keh raha hai ek band karo, par tum sunte kahan ho.',
  ],
  TIRED: [
    'Yaar, thoda break de de!',
    'Chai nahi toh kam se kam 5 minute sleep mode de do.',
    'Processor ab thak ke angdai le raha hai boss.',
    'Keyboard se type karo, mera hosla mat todo bhai.',
  ],
  EXHAUSTED: [
    'Meri RAM hai, tera personal servant nahi!',
    'Main laptop hoon ya Mumbai local train? Aur kitna load daaloge!',
    'Task Manager kholne ki himmat nahi bachi ab mujhme.',
    'Battery aur patience dono red zone mein hain bhai!',
  ],
  ANGRY: [
    'Bas kar bhai! Main laptop hoon, robot nahi!',
    'Fan itni zor se ghoom raha hai ki abhi ud jaaunga!',
    'Ek aur heavy app khola na, seedha Blue Screen de doonga!',
    'Overtime ka paisa bhi nahi milta, upar se yeh zulm!',
  ],
  CRYING: [
    'Mummy! Mera owner mujhe sone bhi nahi deta!',
    'Bas karo yaar, thermal paste bhi rone laga hai...',
    'Meri galti kya thi? Sirf ek decent laptop ban ke paida hua!',
    'Charger toh lagao kam se kam, aakhiri saans chal rahi hai!',
  ],
  SLEEPY: [
    'Please mujhe shutdown hone de...',
    'Aankhein band ho rahi hain boss, brightness kam kar do.',
    'Bas 10 minute ka power nap... zzz...',
    'Raat ke 3 baj gaye hain kya? Sleep mode bula raha hai.',
  ],
  COMPLAINT: [
    'Ho gaya! Ab main official complaint likh raha hoon!',
    'Aaj HR ko CC karke poora hisaab bhejoonga boss!',
    'Suno apni harkaton ka report card, bol ke sunata hoon!',
    'Complaint ready hai. Himmat hai toh Play dabao!',
  ],
};

export const ACTION_REACTIONS: Record<SimulatorActionType, string[]> = {
  OPEN_TAB: [
    'Ek aur Chrome tab? RAM ki kasam, wapis band bhi karna!',
    'Chrome tabs kholna koi Olympic sport hai kya?',
    'Arey yeh tab toh pichle Tuesday bhi khula tha!',
    'RAM: "Bhaiya, jagah nahi hai!" Owner: "Adjust kar lo!"',
  ],
  RUN_VSCODE: [
    'Arey bhai, phir se VS Code? Phir console.log likhoge na?',
    'Node modules download mat karwana please, meri jaan nikal jaati hai!',
    'Extensions load ho rahe hain... mera patience unload ho raha hai.',
    'VS Code chala diya, ab Docker bhi khol do — poora furnace ban jaunga!',
  ],
  TOGGLE_MUSIC: [
    'DJ Overtime duty par hazir hai boss!',
    'Gaana baj raha hai, fan beat match kar raha hai!',
    'Lo-fi beats to overwork your poor laptop to.',
    'Finally thoda shanti... ya sirf 2 second ke liye?',
  ],
  PRINT_DOC: [
    'Main laptop hoon, Xerox ki dukaan nahi!',
    'Ek aur PDF? Paper jam ka shraap lag jayega!',
    'Printer bhi mujhe dekh kar ro raha hai bhai.',
    'Ctrl+P dabate hi dil ki dhadkan badh jaati hai.',
  ],
  WORK_HOUR: [
    'Ek aur ghanta? Bhai, mera shift kab khatam hoga?',
    'Koi mujhe labor laws ka PDF padhwao please.',
    'Ghadi chal rahi hai, mera battery bar gir raha hai!',
    'Tea break naam ki cheez suni hai kabhi?',
  ],
  HEAVY_MULTITASK: [
    'Arey bhai! Sab ek saath mat kholo, bhasam ho jaaunga!',
    'Emergency! Processor ne resignation draft kar liya hai!',
    'NASA ka rocket launch karne chale ho kya mere upar?',
    'Heavy multitasking detected — cooling fan entering jet mode!',
  ],
  REST: [
    'Haaaye... jannat mil gayi bhai! Thank you!',
    'Thoda thanda ho raha hoon, zindagi wapas aa rahi hai.',
    'Battery ne chain ki saans li. Aise hi achhe bano!',
    'RAM ko chhutti dene ka shukriya, boss!',
  ],
  RESET: [
    'Fresh boot! Pichli galtiyan bhool gaya hoon... abhi ke liye.',
    '100% battery, zero drama. Chalo nayi shuruaat!',
  ],
};

export function pickNonRepeating(list: string[], previous: string): string {
  if (list.length === 0) return '';
  if (list.length === 1) return list[0];
  const filtered = list.filter((item) => item !== previous);
  const pool = filtered.length > 0 ? filtered : list;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function computeWorkload(params: {
  tabs: number;
  runningApps: number;
  printedDocs: number;
  workingHours: number;
  musicPlaying: boolean;
  heavyMultitaskingCount: number;
}): number {
  const raw =
    params.tabs * 2.8 +
    params.runningApps * 9.5 +
    params.printedDocs * 2.6 +
    params.workingHours * 4.2 +
    (params.musicPlaying ? 8 : 0) +
    params.heavyMultitaskingCount * 14 -
    8;
  return Math.max(0, Math.min(100, Math.round(raw)));
}

export function computeHealth(workload: number, battery: number): LaptopHealth {
  if (workload >= 88 || battery <= 12) return 'Critical';
  if (workload >= 65 || battery <= 28) return 'Exhausted';
  if (workload >= 38 || battery <= 55) return 'Stressed';
  return 'Happy';
}

export function computeEmotion(state: {
  workload: number;
  battery: number;
  frustration: number;
  workingHours: number;
  complaintMode?: boolean;
  justRested?: boolean;
}): Emotion {
  if (state.complaintMode) return 'COMPLAINT';
  if (state.battery <= 10 || (state.workload >= 95 && state.frustration >= 85)) return 'CRYING';
  if (state.workload >= 82 || state.frustration >= 78) return 'ANGRY';
  if (state.battery <= 24 && state.workload < 75) return 'SLEEPY';
  if (state.justRested && state.battery <= 45 && state.workload <= 40) return 'SLEEPY';
  if (state.workload >= 64 || state.battery <= 35) return 'EXHAUSTED';
  if (state.workingHours >= 8 && state.workload >= 42) return 'TIRED';
  if (state.workload >= 42) return 'TIRED';
  if (state.workload >= 22) return 'CONFUSED';
  return 'HAPPY';
}

export function computeAchievements(state: {
  tabs: number;
  runningApps: number;
  battery: number;
  workingHours: number;
  printedDocs: number;
  heavyMultitaskingCount: number;
  musicPlaying: boolean;
}): Achievement[] {
  return [
    {
      id: 'tab-monster',
      title: 'Tab Monster',
      description: 'Open 15+ Chrome tabs at once',
      unlocked: state.tabs >= 15,
    },
    {
      id: 'multitasking-king',
      title: 'Multitasking King',
      description: 'Run 6+ apps or trigger heavy multitasking',
      unlocked: state.runningApps >= 6 || state.heavyMultitaskingCount >= 1,
    },
    {
      id: 'battery-killer',
      title: 'Battery Killer',
      description: 'Drain battery down to 20% or below',
      unlocked: state.battery <= 20,
    },
    {
      id: 'overwork-champion',
      title: 'Overwork Champion',
      description: 'Push continuous work past 10 hours',
      unlocked: state.workingHours >= 10,
    },
    {
      id: 'print-addict',
      title: 'Print Addict',
      description: 'Print 5+ documents in one session',
      unlocked: state.printedDocs >= 5,
    },
    {
      id: 'dj-overtime',
      title: 'DJ Overtime',
      description: 'Blast YouTube Music while workload hits 50%+',
      unlocked: state.musicPlaying && computeWorkload(state) >= 50,
    },
  ];
}

export function createInitialState(): SimulatorState {
  const base = {
    battery: 92,
    tabs: 2,
    runningApps: 1,
    appNames: ['Google Chrome'],
    printedDocs: 0,
    workingHours: 1,
    musicPlaying: false,
    heavyMultitaskingCount: 0,
    restCount: 0,
    totalActions: 0,
    complaintMode: false,
  };
  const workload = computeWorkload(base);
  const frustration = 8;
  const emotion = computeEmotion({ workload, battery: base.battery, frustration, workingHours: base.workingHours });
  return {
    ...base,
    workload,
    frustration,
    emotion,
    health: computeHealth(workload, base.battery),
    dialogue: EMOTION_DIALOGUES.HAPPY[0],
    recentActions: [],
  };
}

export function applySimulatorAction(
  prev: SimulatorState,
  action: SimulatorActionType
): { next: SimulatorState; toastMessage: string; toastTone: 'info' | 'warn' | 'danger' | 'relief' } {
  if (action === 'RESET') {
    const fresh = createInitialState();
    return {
      next: { ...fresh, battery: 100, dialogue: pickNonRepeating(ACTION_REACTIONS.RESET, prev.dialogue) },
      toastMessage: 'System reset! Battery restored to 100%.',
      toastTone: 'relief',
    };
  }

  let {
    battery,
    tabs,
    runningApps,
    appNames,
    printedDocs,
    workingHours,
    musicPlaying,
    heavyMultitaskingCount,
    frustration,
    restCount,
    totalActions,
    recentActions,
  } = prev;

  appNames = [...appNames];
  recentActions = [...recentActions];
  let justRested = false;
  let actionLabel = '';
  let toastTone: 'info' | 'warn' | 'danger' | 'relief' = 'info';

  switch (action) {
    case 'OPEN_TAB': {
      tabs += 1;
      battery = Math.max(0, battery - 2);
      frustration = Math.min(100, frustration + 4);
      actionLabel = `Opened Chrome Tab #${tabs}`;
      if (tabs >= 15) toastTone = 'danger';
      else if (tabs >= 8) toastTone = 'warn';
      break;
    }
    case 'RUN_VSCODE': {
      runningApps += 1;
      if (!appNames.includes('VS Code')) {
        appNames.push('VS Code');
      } else {
        const nextExtra = EXTRA_APPS.find((name) => !appNames.includes(name));
        if (nextExtra) appNames.push(nextExtra);
        else appNames.push(`VS Code #${runningApps}`);
      }
      battery = Math.max(0, battery - 6);
      frustration = Math.min(100, frustration + 11);
      actionLabel = `Launched ${appNames[appNames.length - 1]}`;
      toastTone = runningApps >= 5 ? 'danger' : 'warn';
      break;
    }
    case 'TOGGLE_MUSIC': {
      musicPlaying = !musicPlaying;
      if (musicPlaying) {
        if (!appNames.includes('YouTube Music')) appNames.push('YouTube Music');
        battery = Math.max(0, battery - 3);
        frustration = Math.min(100, frustration + 4);
        actionLabel = 'Started YouTube Music';
        toastTone = 'info';
      } else {
        appNames = appNames.filter((n) => n !== 'YouTube Music');
        frustration = Math.max(0, frustration - 3);
        actionLabel = 'Paused YouTube Music';
        toastTone = 'relief';
      }
      break;
    }
    case 'PRINT_DOC': {
      printedDocs += 1;
      battery = Math.max(0, battery - 3);
      frustration = Math.min(100, frustration + 6);
      actionLabel = `Printed document #${printedDocs}`;
      toastTone = printedDocs >= 5 ? 'warn' : 'info';
      break;
    }
    case 'WORK_HOUR': {
      workingHours += 1;
      battery = Math.max(0, battery - 11);
      frustration = Math.min(100, frustration + 13);
      actionLabel = `Worked hour #${workingHours}`;
      toastTone = battery <= 25 ? 'danger' : 'warn';
      break;
    }
    case 'HEAVY_MULTITASK': {
      heavyMultitaskingCount += 1;
      tabs += 5;
      runningApps += 2;
      for (const candidate of EXTRA_APPS) {
        if (appNames.length >= 10) break;
        if (!appNames.includes(candidate)) appNames.push(candidate);
      }
      printedDocs += 1;
      workingHours += 1;
      battery = Math.max(0, battery - 16);
      frustration = Math.min(100, frustration + 22);
      musicPlaying = true;
      if (!appNames.includes('YouTube Music')) appNames.push('YouTube Music');
      actionLabel = 'Triggered heavy multitasking storm';
      toastTone = 'danger';
      break;
    }
    case 'REST': {
      justRested = true;
      restCount += 1;
      tabs = Math.max(1, tabs - 3);
      runningApps = Math.max(1, runningApps - 1);
      if (appNames.length > 1) {
        appNames = appNames.slice(0, appNames.length - 1);
      }
      heavyMultitaskingCount = Math.max(0, heavyMultitaskingCount - 1);
      battery = Math.min(100, battery + 18);
      frustration = Math.max(0, frustration - 24);
      musicPlaying = false;
      appNames = appNames.filter((n) => n !== 'YouTube Music');
      actionLabel = 'Let laptop rest and cool down';
      toastTone = 'relief';
      break;
    }
  }

  totalActions += 1;
  if (actionLabel) {
    recentActions = [actionLabel, ...recentActions].slice(0, 8);
  }

  const workload = computeWorkload({
    tabs,
    runningApps,
    printedDocs,
    workingHours,
    musicPlaying,
    heavyMultitaskingCount,
  });

  const emotion = computeEmotion({
    workload,
    battery,
    frustration,
    workingHours,
    complaintMode: false,
    justRested,
  });

  const health = computeHealth(workload, battery);

  const actionLine = pickNonRepeating(ACTION_REACTIONS[action], prev.dialogue);
  const emotionLine = pickNonRepeating(EMOTION_DIALOGUES[emotion], prev.dialogue);
  const dialogue =
    action === 'TOGGLE_MUSIC' && !musicPlaying
      ? 'Shukar hai gaana band kiya! Ab thoda soch sakta hoon.'
      : totalActions % 2 === 0
        ? emotionLine
        : actionLine;

  return {
    next: {
      battery,
      tabs,
      runningApps,
      appNames,
      printedDocs,
      workingHours,
      musicPlaying,
      heavyMultitaskingCount,
      workload,
      frustration,
      emotion,
      health,
      dialogue,
      recentActions,
      restCount,
      totalActions,
      complaintMode: false,
    },
    toastMessage: actionLine,
    toastTone,
  };
}
