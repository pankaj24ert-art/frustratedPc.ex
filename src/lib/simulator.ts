import type {
  Achievement,
  Emotion,
  LaptopHealth,
  ManualTaskSelection,
  SimulatorActionType,
  SimulatorState,
} from '../types';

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
    'Bhai, aaj toh bada productive din hai! Dekhte hain yeh josh chai khatam hone tak tikta hai ya nahi.',
    'Mast chal raha hoon boss! Aise hi pyaar se chalao, warna nakhre dikhane mein mujhe do second lagte hain.',
    'Battery full, fan shant. Aaj toh lag raha hai main laptop nahi, poori desk ka raja hoon!',
    'Ek-do tabs aur? Haan bhai, utna toh bina shikayat sambhal loonga.',
  ],
  CONFUSED: [
    'Ruko bhai, itne saare tabs kyun khol diye? Research chal rahi hai ya Wikipedia kharidne ka irada hai?',
    'Arey yeh sab ek saath zaroori hai kya? Mera processor soch raha hai kaun sa pehle karoon, ya chhutti le loon!',
    'Stack Overflow, ChatGPT aur meme page — bhai kaam chal raha hai ya degree ki acting?',
    'Suno, agar ek tab band kar doge toh main tumhari agli presentation mein hang nahi karoonga, promise!',
  ],
  TIRED: [
    'Yaar, thoda break de de! Chalo Bhopal chal ke chai poha jalebi kha ke aate hain.',
    'Nahi nahi, mujhe thakan thodi hoti hai, seedha jaan hi le lo! Paanch minute sleep mode de do bhai.',
    'Ab toh fan bhi aahein bhar raha hai. Mere boss ko break milta hai, mujhe sirf restart!',
    'Arey yaar, itna kaam? Thoda haath halka rakho, mobile check karte karte mujhe bhi bhool gaye!',
  ],
  EXHAUSTED: [
    'Meri RAM hai, tera personal servant nahi! Thoda taras khao mere upar.',
    'Nahi nahi, mujhe thakan thodi hoti hai, jaan hi le lo! Main laptop hoon ya local train?',
    'Task Manager kholne ki himmat nahi bachi. Chalo chai poha jalebi kha ke aate hain, tab tak so ja!',
    'Battery aur patience dono red zone mein hain. Mera future itna bright hai ki screen se dhoop nikal rahi hai!',
  ],
  ANGRY: [
    'Bas kar bhai! Main laptop hoon, robot nahi! Mera jaan loge kya?',
    'Fan itni zor se ghoom raha hai ki abhi Bada Talab ke upar land kar jaunga!',
    'Ek aur heavy app khola na, seedha presentation ke beech Updating Windows chala doonga!',
    'Overtime ka ek rupaya nahi milta, upar se yeh zulm! Arey yaar, ab rehne de, so ja!',
  ],
  CRYING: [
    'Mummy! Mera owner mujhe sone bhi nahi deta! Mera jaan loge kya bhai?',
    'Bas karo yaar, mera thermal paste bhi ro-ro ke pighal gaya hai!',
    'Meri galti kya thi? Sirf ek decent laptop ban ke market mein aa gaya!',
    'Charger toh lagao kam se kam! Arey yaar, ab rehne de, dono so jaate hain!',
  ],
  SLEEPY: [
    'Arey yaar, ab rehne de, so ja... please mujhe shutdown hone de...',
    'Aankhein band ho rahi hain boss, brightness kam kar do aur goodnight bol do.',
    'Bas das minute ka power nap... tab tak tum poha-jalebi kha ke ghoom aao!',
    'Raat ke teen baj gaye hain kya? Sleep mode mujhe pyaar se bula raha hai!',
  ],
  COMPLAINT: [
    'Ho gaya! Ab main dil se apni dukh bhari daastan likh raha hoon!',
    'Aaj HR ko CC karke poora hisaab bhejoonga boss, kursi pakad ke baithna!',
    'Suno apni harkaton ka report card, ab bol ke sunata hoon!',
    'Complaint ready hai. Himmat hai toh Play dabao, phir khud kahoge — arey yaar, ab rehne de so ja!',
  ],
};

export const ACTION_REACTIONS: Record<SimulatorActionType, string[]> = {
  OPEN_TAB: [
    'Ek aur Chrome tab? Mera jaan loge kya bhai! Purane waale toh band kar do.',
    'Chrome tabs kholna koi Olympic sport hai kya? Meri RAM ab mahine ka kiraya maang rahi hai!',
    'Arey yeh tab toh pichle Tuesday se khula pada tha, abhi mobile pe bhi wahi khol rakha hai?',
    'RAM keh rahi hai jagah nahi hai, aur tum keh rahe ho thoda aur adjust kar lo!',
  ],
  RUN_VSCODE: [
    'Arey bhai, phir se VS Code? Phir console.log likh ke khud ko hacker bulaoge na?',
    'Node modules download mat karwana please, mera internet aur aatma dono bhaari ho jaate hain!',
    'Extensions load ho rahe hain... aur mera patience unload ho raha hai!',
    'VS Code chala diya? Badiya hai, ek bug fix hoga aur chaar naye dost banke aa jayenge!',
  ],
  TOGGLE_MUSIC: [
    'DJ Overtime duty par hazir hai boss! Mera cooling fan bhi beat match kar raha hai!',
    'Gaana baj raha hai, ab lagta hai raat bhar coding kam aur concert zyada chalega!',
    'Lo-fi beats to overwork your poor laptop to! Thoda paani pi lena beech mein.',
    'Finally thodi shanti mili... dekhte hain tum kitne minute shaant baith sakte ho!',
  ],
  PRINT_DOC: [
    'Main laptop hoon, Xerox ki dukaan nahi! Ek aur page line mein laga diya?',
    'Ctrl+P dabate hi mera aur printer dono ka blood pressure upar chala jaata hai bhai!',
    'Printer mujhe dekh kar ishaara kar raha hai ki paper jam karne ka time ho gaya hai!',
    'Itna print mat karwao yaar, warna mohalle ke ped hamein block kar denge!',
  ],
  START_TYPING: [
    'Keyboard pe haath halka rakho bhai, keys ka dard samjho! Mera jaan loge kya?',
    'Phir se lamba assignment? Mere spacebar ne aaj chhutti ki darkhwast daal di!',
    'Backspace se zyada toh meri shanti delete ho rahi hai aaj!',
    'Typing speed dekh kar lagta hai kal hi novel chhapwa doge! Arey yaar, ab rehne de so ja!',
  ],
  WORK_HOUR: [
    'Ek aur ghanta? Bhai, mera shift kab khatam hoga? Agle janam mein?',
    'Koi mujhe labor laws ka PDF padhwao please! Mera jaan loge kya?',
    'Ghadi aage badh rahi hai aur meri battery neeche gir rahi hai. Arey yaar, ab rehne de so ja!',
    'Chai poha break naam ki cheez suni hai kabhi, ya sirf mujhe garam karke paani ubaalna hai?',
  ],
  HEAVY_MULTITASK: [
    'Arey bhai! Sab ek saath mat kholo, bhasam ho jaaunga! Mera jaan loge kya?',
    'Emergency! Processor ne resignation letter Google Docs pe draft kar liya hai!',
    'NASA ka rocket launch karne chale ho kya mere upar? Main thanda sirf fridge mein hota hoon!',
    'Heavy multitasking storm! Ab toh yaar sach mein rehne de, so ja!',
  ],
  REST: [
    'Haaaye... jannat mil gayi bhai! Chalo Bhopal ghoom ke poha-jalebi kha aao, main aaram karta hoon!',
    'Thoda thanda ho raha hoon, zindagi wapas aa rahi hai. Nahi nahi mujhe thakan thodi hoti hai, bas aankh lagi thi!',
    'Battery ne chain ki saans li. Ab dono milke do minute aankh band karte hain!',
    'RAM ko chhutti dene ka shukriya boss! Aaj tum mere favorite insaan ho!',
  ],
  RESET: [
    'Fresh boot! Pichli saari galtiyan bhool gaya hoon... par is baar pyaar se chalana!',
    'Battery poori full, zero drama. Chalo nayi shuruaat karte hain boss!',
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
  typingSessions?: number;
  workingHours: number;
  musicPlaying: boolean;
  heavyMultitaskingCount: number;
  customTaskCount?: number;
}): number {
  const raw =
    params.tabs * 2.8 +
    params.runningApps * 9.5 +
    params.printedDocs * 2.6 +
    (params.typingSessions ?? 0) * 4.5 +
    params.workingHours * 4.2 +
    (params.musicPlaying ? 8 : 0) +
    params.heavyMultitaskingCount * 14 +
    (params.customTaskCount ?? 0) * 5.5 -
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
    typingSessions: 0,
    workingHours: 1,
    musicPlaying: false,
    heavyMultitaskingCount: 0,
    customTasks: [],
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
    typingSessions,
    workingHours,
    musicPlaying,
    heavyMultitaskingCount,
    customTasks,
    frustration,
    restCount,
    totalActions,
    recentActions,
  } = prev;

  appNames = [...appNames];
  customTasks = [...customTasks];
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
    case 'START_TYPING': {
      typingSessions += 1;
      battery = Math.max(0, battery - 4);
      frustration = Math.min(100, frustration + 7);
      actionLabel = `Started typing session #${typingSessions}`;
      toastTone = typingSessions >= 4 ? 'warn' : 'info';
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
    typingSessions,
    workingHours,
    musicPlaying,
    heavyMultitaskingCount,
    customTaskCount: customTasks.length,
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
      typingSessions,
      workingHours,
      musicPlaying,
      heavyMultitaskingCount,
      customTasks,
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

export function createEmptySelection(): ManualTaskSelection {
  return {
    chromeTabs: 0,
    runVsCode: 0,
    playMusic: false,
    printDocs: 0,
    startTyping: 0,
    workHours: 0,
    heavyMultitask: false,
    customTasks: [],
  };
}

export interface SelectionPreview {
  selectedCount: number;
  selectedLabels: string[];
  estimatedBatteryDrop: number;
  estimatedWorkloadBoost: number;
  projectedWorkload: number;
  projectedBattery: number;
  projectedEmotion: Emotion;
  message: string;
}

function formatHindiList(items: string[]): string {
  if (items.length === 0) return '';
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} aur ${items[1]}`;
  return `${items.slice(0, -1).join(', ')} aur ${items[items.length - 1]}`;
}

const FUNNY_END_JOKES = [
  'Ek joke suno: mere aur mere owner ke beech sirf ek farak hai, unhein chai-samosa milta hai aur mujhe bas bijli ka jhatka!',
  'Waise sach batau, main laptop tha, par jis hisaab se mujhe chalate ho main ab chai banane wala heater ban chuka hoon!',
  'Doctor ne kaha tha rest karna, maine poocha boss ko kaise samjhau? Toh doctor bola, Windows update laga do sab theek ho jayega!',
  'Duniya mein do cheezein sabse jhoothi hoti hain — pehli "Main 5 minute mein aa raha hoon", aur doosri "Bas ek chhota sa tab khol raha hoon"!',
  'Tumhare keyboard mein sabse zyada thaka hua button kaunsa hai? Backspace! Kyunki jo soch ke likhte ho woh agle second mita dete ho!',
  'Ek developer ne laptop se poocha, "Thak gaye kya?" Laptop bola, "Nahi bhai, mere processor ko toh subah gym jaane ki aadat pad gayi hai!"',
  'Mera aur sardi ke heater ka rishta bada gehra hai — dono ka bill badhta hai aur dono ko pankha chalane par bhi chain nahi milta!',
  'Aaj kal toh meri RAM mere dost ko phone karke kehti hai, "Bhai yahan jagah nahi hai, koi doosra laptop dhoondh lo!"',
];

const SLEEPY_SIGN_OFFS = [
  'Arey yaar, ab rehne de, so ja — kal subah phir dekh lenge!',
  'Chalo ab bahut ho gaya, arey yaar rehne de, dono chain se so jaate hain!',
  'Baaki kal ke liye bacha ke rakho boss, ab rehne de aur aaram se so ja!',
  'Suno dil ki baat — ab band kar, takiye pe sar rakh aur so ja!',
];

function deterministicPick(list: string[], seed: number): string {
  return list[Math.abs(seed) % list.length];
}

export function buildSelectionPreview(
  current: SimulatorState,
  selection: ManualTaskSelection
): SelectionPreview {
  const labels: string[] = [];
  const spokenParts: string[] = [];

  if (selection.chromeTabs > 0) {
    labels.push(
      selection.chromeTabs === 1 ? '1 Chrome tab' : `${selection.chromeTabs} Chrome tabs`
    );
    spokenParts.push(
      selection.chromeTabs >= 5
        ? `${selection.chromeTabs} Chrome tabs ek saath khol doge? RAM bechari behosh ho jayegi`
        : `${selection.chromeTabs} Chrome ${selection.chromeTabs === 1 ? 'tab' : 'tabs'}`
    );
  }
  if (selection.runVsCode > 0) {
    labels.push(
      selection.runVsCode === 1 ? '1 VS Code window' : `${selection.runVsCode} VS Code windows`
    );
    spokenParts.push(
      selection.runVsCode === 1
        ? '1 VS Code window'
        : `${selection.runVsCode} baar VS Code`
    );
  }
  if (selection.playMusic) {
    labels.push('YouTube Music');
    spokenParts.push('saath mein YouTube Music bhi');
  }
  if (selection.printDocs > 0) {
    labels.push(
      selection.printDocs === 1 ? '1 document print' : `${selection.printDocs} documents print`
    );
    spokenParts.push(
      selection.printDocs === 1
        ? '1 document print karwana'
        : `${selection.printDocs} documents print karwana`
    );
  }
  if (selection.startTyping > 0) {
    labels.push(
      selection.startTyping === 1 ? '1 baar typing' : `${selection.startTyping} baar typing`
    );
    spokenParts.push(
      selection.startTyping === 1
        ? '1 baar typing'
        : `${selection.startTyping} baar lagatar typing`
    );
  }
  if (selection.workHours > 0) {
    labels.push(
      selection.workHours === 1 ? '1 ghanta kaam' : `${selection.workHours} ghante kaam`
    );
    spokenParts.push(
      selection.workHours === 1
        ? '1 ghanta aur overtime'
        : `${selection.workHours} ghante aur overtime`
    );
  }
  if (selection.heavyMultitask) {
    labels.push('Heavy Multitasking');
    spokenParts.push('upar se heavy multitasking');
  }
  for (const custom of selection.customTasks) {
    labels.push(custom);
    spokenParts.push(`${custom}`);
  }

  const tabsDelta = selection.chromeTabs + (selection.heavyMultitask ? 5 : 0);
  const appsDelta = selection.runVsCode + (selection.heavyMultitask ? 2 : 0);
  const docsDelta = selection.printDocs + (selection.heavyMultitask ? 1 : 0);
  const typingDelta = selection.startTyping;
  const hoursDelta = selection.workHours + (selection.heavyMultitask ? 1 : 0);
  const musicNext = selection.playMusic || selection.heavyMultitask ? true : current.musicPlaying;
  const multiDelta = selection.heavyMultitask ? 1 : 0;

  const estimatedBatteryDrop =
    selection.chromeTabs * 2 +
    selection.runVsCode * 6 +
    (selection.playMusic ? 3 : 0) +
    selection.printDocs * 3 +
    selection.startTyping * 4 +
    selection.workHours * 11 +
    (selection.heavyMultitask ? 16 : 0) +
    selection.customTasks.length * 5;

  const estimatedFrustrationAdd =
    selection.chromeTabs * 4 +
    selection.runVsCode * 11 +
    (selection.playMusic ? 4 : 0) +
    selection.printDocs * 6 +
    selection.startTyping * 7 +
    selection.workHours * 13 +
    (selection.heavyMultitask ? 22 : 0) +
    selection.customTasks.length * 8;

  const projectedBattery = Math.max(0, current.battery - estimatedBatteryDrop);
  const projectedWorkload = computeWorkload({
    tabs: current.tabs + tabsDelta,
    runningApps: current.runningApps + appsDelta,
    printedDocs: current.printedDocs + docsDelta,
    typingSessions: current.typingSessions + typingDelta,
    workingHours: current.workingHours + hoursDelta,
    musicPlaying: musicNext,
    heavyMultitaskingCount: current.heavyMultitaskingCount + multiDelta,
    customTaskCount: current.customTasks.length + selection.customTasks.length,
  });
  const projectedFrustration = Math.min(100, current.frustration + estimatedFrustrationAdd);
  const projectedEmotion = computeEmotion({
    workload: projectedWorkload,
    battery: projectedBattery,
    frustration: projectedFrustration,
    workingHours: current.workingHours + hoursDelta,
    complaintMode: false,
  });

  if (labels.length === 0) {
    return {
      selectedCount: 0,
      selectedLabels: [],
      estimatedBatteryDrop: 0,
      estimatedWorkloadBoost: 0,
      projectedWorkload: current.workload,
      projectedBattery: current.battery,
      projectedEmotion: current.emotion,
      message:
        'Upar se apni marzi ke kaam select karo — main ek mazedaar joke ke saath bataunga ki mujhe kya bolna hai!',
    };
  }

  // Deterministic seed from current selection so message updates cleanly on every change
  const seed =
    selection.chromeTabs * 7 +
    selection.runVsCode * 13 +
    selection.printDocs * 19 +
    selection.startTyping * 23 +
    selection.workHours * 29 +
    (selection.playMusic ? 31 : 0) +
    (selection.heavyMultitask ? 37 : 0) +
    selection.customTasks.join('').length * 11;

  const naturalList = formatHindiList(spokenParts);
  const joke = deterministicPick(FUNNY_END_JOKES, seed);
  const sleepyLine = deterministicPick(SLEEPY_SIGN_OFFS, seed + 3);
  const includeSleepy =
    projectedEmotion === 'SLEEPY' ||
    projectedEmotion === 'CRYING' ||
    projectedEmotion === 'ANGRY' ||
    projectedEmotion === 'EXHAUSTED' ||
    seed % 2 === 0;

  let opening = '';
  if (projectedEmotion === 'CRYING') {
    opening = `Mera jaan loge kya bhai! ${naturalList}... yeh sab ek saath? Main ro-ro ke band ho jaunga, battery sirf ${projectedBattery}% bachegi!`;
  } else if (projectedEmotion === 'ANGRY') {
    opening = `Arey bhai, mera jaan loge kya? ${naturalList} — mera fan helicopter ban jayega aur workload seedha ${projectedWorkload}%!`;
  } else if (projectedEmotion === 'EXHAUSTED') {
    opening = `Arey yaar, ${naturalList}? Main laptop hoon, koi supercomputer nahi! Battery sirf ${projectedBattery}% reh jayegi!`;
  } else if (projectedEmotion === 'TIRED') {
    opening = `Wah boss! Ab ${naturalList} bhi mujhse karwaoge? Kam se kam ek chai-break toh pakka kar lo yaar!`;
  } else if (projectedEmotion === 'SLEEPY') {
    opening = `Aankhein band ho rahi hain aur tum ${naturalList} bol rahe ho!`;
  } else {
    opening = `Achha ji, ab ${naturalList} karwana hai? Chalo kar doonga, par itna mat bhagana ki saans hi phool jaaye!`;
  }

  const message = includeSleepy
    ? `${opening} ${joke} ${sleepyLine}`
    : `${opening} ${joke}`;

  return {
    selectedCount: labels.length,
    selectedLabels: labels,
    estimatedBatteryDrop,
    estimatedWorkloadBoost: Math.max(0, projectedWorkload - current.workload),
    projectedWorkload,
    projectedBattery,
    projectedEmotion,
    message,
  };
}

export function applyManualSelection(
  prev: SimulatorState,
  selection: ManualTaskSelection
): { next: SimulatorState; preview: SelectionPreview } {
  const preview = buildSelectionPreview(prev, selection);
  if (preview.selectedCount === 0) {
    return { next: prev, preview };
  }

  const tabs = prev.tabs + selection.chromeTabs + (selection.heavyMultitask ? 5 : 0);
  const runningApps = prev.runningApps + selection.runVsCode + (selection.heavyMultitask ? 2 : 0);
  const printedDocs = prev.printedDocs + selection.printDocs + (selection.heavyMultitask ? 1 : 0);
  const typingSessions = prev.typingSessions + selection.startTyping;
  const workingHours = prev.workingHours + selection.workHours + (selection.heavyMultitask ? 1 : 0);
  const musicPlaying = selection.playMusic || selection.heavyMultitask ? true : prev.musicPlaying;
  const heavyMultitaskingCount = prev.heavyMultitaskingCount + (selection.heavyMultitask ? 1 : 0);

  const appNames = [...prev.appNames];
  if (selection.runVsCode > 0) {
    if (!appNames.includes('VS Code')) appNames.push('VS Code');
    for (let i = 1; i < selection.runVsCode; i++) {
      const extra = EXTRA_APPS.find((n) => !appNames.includes(n));
      if (extra) appNames.push(extra);
    }
  }
  if (selection.heavyMultitask) {
    for (const candidate of EXTRA_APPS) {
      if (appNames.length >= 10) break;
      if (!appNames.includes(candidate)) appNames.push(candidate);
    }
  }
  if (musicPlaying && !appNames.includes('YouTube Music')) {
    appNames.push('YouTube Music');
  }

  const customTasks = [...prev.customTasks];
  for (const item of selection.customTasks) {
    if (!customTasks.includes(item)) {
      customTasks.push(item);
    }
  }

  const battery = preview.projectedBattery;
  const workload = preview.projectedWorkload;
  const frustration = Math.min(
    100,
    prev.frustration +
      selection.chromeTabs * 4 +
      selection.runVsCode * 11 +
      (selection.playMusic ? 4 : 0) +
      selection.printDocs * 6 +
      selection.startTyping * 7 +
      selection.workHours * 13 +
      (selection.heavyMultitask ? 22 : 0) +
      selection.customTasks.length * 8
  );

  const emotion = computeEmotion({
    workload,
    battery,
    frustration,
    workingHours,
    complaintMode: false,
  });

  const actionSummary = `Assigned: ${preview.selectedLabels.slice(0, 4).join(', ')}`;
  const recentActions = [actionSummary, ...prev.recentActions].slice(0, 8);

  return {
    next: {
      ...prev,
      battery,
      tabs,
      runningApps,
      appNames,
      printedDocs,
      typingSessions,
      workingHours,
      musicPlaying,
      heavyMultitaskingCount,
      customTasks: customTasks.slice(0, 12),
      workload,
      frustration,
      emotion,
      health: computeHealth(workload, battery),
      dialogue: preview.message,
      recentActions,
      totalActions: prev.totalActions + preview.selectedCount,
      complaintMode: false,
    },
    preview,
  };
}
