import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const GEMINI_MODEL = (process.env.GEMINI_MODEL || 'gemini-helium').trim();

const VALID_EMOTIONS = new Set([
  'HAPPY',
  'CONFUSED',
  'TIRED',
  'EXHAUSTED',
  'ANGRY',
  'CRYING',
  'SLEEPY',
  'COMPLAINT',
]);

type ValidatedStats = {
  battery: number;
  tabs: number;
  runningApps: number;
  appNames: string[];
  printedDocs: number;
  typingSessions: number;
  workingHours: number;
  musicPlaying: boolean;
  heavyMultitaskingCount: number;
  customTasks: string[];
  workload: number;
  frustration: number;
  emotion: string;
  recentActions: string[];
  toneSeed: number;
};

function clampInt(value: unknown, min: number, max: number, fallback: number): number {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(min, Math.min(max, Math.round(num)));
}

function validateStats(raw: unknown): { ok: true; stats: ValidatedStats } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Request body must be a JSON object containing simulator stats.' };
  }

  const body = raw as Record<string, unknown>;
  const rawEmotion = typeof body.emotion === 'string' ? body.emotion.toUpperCase().trim() : 'EXHAUSTED';
  const emotion = VALID_EMOTIONS.has(rawEmotion) ? rawEmotion : 'EXHAUSTED';

  const appNames = Array.isArray(body.appNames)
    ? body.appNames
        .filter((item): item is string => typeof item === 'string')
        .map((item) => item.trim().slice(0, 40))
        .filter(Boolean)
        .slice(0, 16)
    : [];

  const recentActions = Array.isArray(body.recentActions)
    ? body.recentActions
        .filter((item): item is string => typeof item === 'string')
        .map((item) => item.trim().slice(0, 80))
        .filter(Boolean)
        .slice(0, 8)
    : [];

  const customTasks = Array.isArray(body.customTasks)
    ? body.customTasks
        .filter((item): item is string => typeof item === 'string')
        .map((item) => item.trim().slice(0, 50))
        .filter(Boolean)
        .slice(0, 12)
    : [];

  return {
    ok: true,
    stats: {
      battery: clampInt(body.battery, 0, 100, 50),
      tabs: clampInt(body.tabs, 0, 999, 2),
      runningApps: clampInt(body.runningApps, 0, 200, 1),
      appNames,
      printedDocs: clampInt(body.printedDocs, 0, 999, 0),
      typingSessions: clampInt(body.typingSessions, 0, 200, 0),
      workingHours: clampInt(body.workingHours, 0, 500, 1),
      musicPlaying: Boolean(body.musicPlaying),
      heavyMultitaskingCount: clampInt(body.heavyMultitaskingCount, 0, 100, 0),
      customTasks,
      workload: clampInt(body.workload, 0, 100, 20),
      frustration: clampInt(body.frustration, 0, 100, 20),
      emotion,
      recentActions,
      toneSeed: clampInt(body.toneSeed, 0, 999999, Math.floor(Math.random() * 100000)),
    },
  };
}

function buildFallbackComplaint(stats: ValidatedStats): string {
  const openerOptions = [
    'Dear Human Owner,',
    'Respected Boss (ya jo bhi tum apne aap ko samajhte ho),',
    'To My Favorite Overwork Specialist,',
  ];
  const opener = openerOptions[stats.toneSeed % openerOptions.length];

  const appLine =
    stats.appNames.length > 0
      ? `Including ${stats.appNames.slice(0, 4).join(', ')} jaise heavy apps!`
      : `Pata nahi kaun-kaun se background apps chal rahe hain!`;

  const musicLine = stats.musicPlaying
    ? 'Upar se YouTube Music bhi lagatar baj raha hai — mera speaker club nahi hai bhai, main ek thaka hua laptop hoon.'
    : 'Shukar hai abhi gaana band hai, warna mere fan ne DJ drop maar diya hota.';

  const printLine =
    stats.printedDocs > 0
      ? `Aur yeh ${stats.printedDocs} documents jo tumne print karwaye hain, main koi Xerox ki dukaan dikhta hoon kya?`
      : 'Abhi printer thoda shant hai, par mujhe bharosa nahi tum kab print button tod do.';

  const batteryLine =
    stats.battery <= 25
      ? `Meri battery sirf ${stats.battery}% bachi hai — literally ICU mein hoon aur tum charger dhoondhne ka naam nahi le rahe!`
      : `Abhi battery ${stats.battery}% hai, lekin jis speed se tum mujhe ghaseet rahe ho, yeh jaldi hi tata bye-bye bol degi.`;

  const typingLine =
    stats.typingSessions > 0
      ? `Upar se ${stats.typingSessions} baar typing karwa ke mere keyboard ke keys ka dard badha diya — mera jaan loge kya bhai!`
      : '';
  const customLine =
    stats.customTasks.length > 0
      ? `Aur yeh extra farmaishein — ${stats.customTasks.join(', ')} — alag se mere sar pe daal di!`
      : '';

  const jokeOptions = [
    'Ek joke suno: mere aur tumhare beech sirf ek farak hai, tumhein chai-samosa milta hai aur mujhe sirf bijli ka jhatka!',
    'Duniya mein do cheezein sabse jhoothi hoti hain — pehli "Main 5 minute mein aa raha hoon", aur doosri "Bas ek chhota sa Chrome tab khol raha hoon"!',
    'Doctor ne kaha tha rest lena, maine poocha owner ko kaise samjhau? Toh doctor bola, Windows update laga do sab theek ho jayega!',
  ];
  const joke = jokeOptions[stats.toneSeed % jokeOptions.length];

  return `${opener}

Main tumhara laptop hoon, koi government server ya unlimited energy wala superhero nahi jo bina chai-break ke ${stats.workingHours} ghante lagatar duty kare! Mera jaan loge kya?

Aaj ka scorecard dekh lo: ${stats.tabs} Chrome tabs khule pade hain, ${stats.runningApps} applications ek saath bhaag rahi hain (${appLine}), aur mera workload ${stats.workload}% par pahunch chuka hai. ${musicLine} ${printLine} ${typingLine} ${customLine}

${batteryLine} Mera processor overtime ka bill bana raha hai, RAM silent protest par baith gayi hai, aur cooling fan itni zor se ghoom raha hai ki desk helicopter banne wala hai. ${stats.heavyMultitaskingCount > 0 ? `Tumne ${stats.heavyMultitaskingCount} baar heavy multitasking karke meri aatma ko refresh maar diya.` : ''}

${joke}

Arey yaar, ab rehne de, thoda aaram se so ja — main bhi sleep mode ke sapne dekh raha hoon!

Regards,
Your ${stats.emotion === 'HAPPY' ? 'Suspiciously Chill' : 'Exhausted & Dramatic'} Laptop`;
}

function getAiClient(): GoogleGenAI | null {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key || key === 'YOUR_API_KEY_HERE' || key === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey: key,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function extractRetryableStatus(err: unknown): number | null {
  if (!err || typeof err !== 'object') return null;
  const e = err as { status?: number; statusCode?: number; code?: number; message?: string };
  if (typeof e.status === 'number') return e.status;
  if (typeof e.statusCode === 'number') return e.statusCode;
  if (typeof e.code === 'number') return e.code;
  const msg = typeof e.message === 'string' ? e.message : '';
  if (/429|RESOURCE_EXHAUSTED/i.test(msg)) return 429;
  if (/403|PERMISSION_DENIED/i.test(msg)) return 403;
  if (/401|API_KEY_INVALID|invalid.*key/i.test(msg)) return 401;
  if (/404|NOT_FOUND/i.test(msg)) return 404;
  if (/503|UNAVAILABLE|500|INTERNAL/i.test(msg)) return 503;
  return null;
}

const SYSTEM_INSTRUCTION = `You are a hilarious, warm, dramatic, witty office-friend laptop talking to your human owner in natural Hinglish (Roman Hindi mixed casually with English — the way Indian college friends actually joke around).

Rules:
- First-person perspective from the laptop itself.
- Sound super natural, fun, witty, and genuinely funny — use expressions like "Mera jaan loge kya?", "Arey bhai", etc.
- STRICT RULE: NEVER write literal laugh words like "haha", "hahaha", "hehe", or "lol" anywhere (because this text is spoken aloud by SpeechSynthesis and literal "haha" sounds awkward). Create humor through clever punchlines and relatable jokes instead!
- NEVER write robotic multipliers like "1x", "2x", or "3x". Always say natural counts like "1 baar typing", "2 baar typing", "2 VS Code window", "3 documents", "4 Chrome tabs".
- Length: roughly 150 to 230 words.
- Format: start with a funny greeting (e.g., "Dear Human Owner,"), 3 to 4 short punchy paragraphs separated by blank lines, and end with a witty sign-off like "Regards, Your Exhausted Laptop".
- Always include ONE genuinely funny, original relatable tech/daily-life joke or punchline near the end so the user actually laughs!
- Frequently (and naturally) close with a sleepy playful line like "Arey yaar, ab rehne de, so ja!"
- NO markdown headings, NO asterisks for bold/italics, NO emojis inside paragraphs (keeps voice readout smooth and natural).
- Reference the exact simulator numbers provided by the user (tabs, battery, running apps, printed docs, typing sessions, working hours, music status, heavy multitasking, custom tasks, workload, emotion).`;

async function generateWithRetry(ai: GoogleGenAI, prompt: string, seed: number): Promise<string> {
  let lastError: unknown = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const interaction = await ai.interactions.create({
        model: GEMINI_MODEL,
        input: prompt,
        system_instruction: SYSTEM_INSTRUCTION,
        generation_config: {
          thinking_level: 'low',
          seed: seed + attempt,
        },
        store: false,
      });

      const text = interaction.output_text?.trim();
      if (!text) {
        throw new Error('Empty response received from Gemini model.');
      }
      return text;
    } catch (err) {
      lastError = err;
      const status = extractRetryableStatus(err);
      const canRetry = attempt === 0 && (status === 429 || status === 503 || status === null);
      if (!canRetry) break;
      await new Promise((resolve) => setTimeout(resolve, 600 * (attempt + 1)));
    }
  }
  throw lastError;
}

const app = express();
app.use(express.json({ limit: '64kb' }));

// CORS headers for clean local/iframe access
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    res.sendStatus(204);
    return;
  }
  next();
});

app.get('/api/health', (_req, res) => {
  const hasKey = Boolean(getAiClient());
  res.json({
    ok: true,
    service: 'FrustratedPC.exe API',
    model: GEMINI_MODEL,
    geminiConfigured: hasKey,
  });
});

app.post('/api/complaint', async (req, res) => {
  const validation = validateStats(req.body);
  if (!validation.ok) {
    res.status(400).json({ error: validation.error });
    return;
  }

  const { stats } = validation;
  const fallbackComplaint = buildFallbackComplaint(stats);
  const ai = getAiClient();

  if (!ai) {
    res.status(503).json({
      error:
        'GEMINI_API_KEY is not configured on the server. Add your key in Settings > Secrets to generate live AI complaints.',
      code: 'API_KEY_MISSING',
      fallbackComplaint,
      model: GEMINI_MODEL,
    });
    return;
  }

  const appsSummary = stats.appNames.length > 0 ? stats.appNames.join(', ') : `${stats.runningApps} unnamed background apps`;
  const recentSummary = stats.recentActions.length > 0 ? stats.recentActions.join(' -> ') : 'No recent actions logged';

  const customSummary = stats.customTasks.length > 0 ? stats.customTasks.join(', ') : 'None';
  const prompt = `Write a brand-new, hilarious, natural Hinglish complaint letter from a fictional overworked laptop using these exact live simulator stats (variation seed #${stats.toneSeed}):
- Battery remaining: ${stats.battery}%
- Workload score: ${stats.workload}%
- Frustration level: ${stats.frustration}%
- Current emotion: ${stats.emotion}
- Open Chrome tabs: ${stats.tabs}
- Running applications (${stats.runningApps}): ${appsSummary}
- Printed documents: ${stats.printedDocs}
- Typing sessions completed: ${stats.typingSessions}
- Continuous working hours: ${stats.workingHours} hours
- YouTube Music playing: ${stats.musicPlaying ? 'YES (non-stop background beats)' : 'NO (paused for now)'}
- Heavy multitasking spikes triggered: ${stats.heavyMultitaskingCount}
- Custom tasks assigned manually by owner: ${customSummary}
- Recent owner actions: ${recentSummary}

Make sure every joke fits these exact numbers and explicitly mentions any custom tasks assigned by the owner (e.g., if working hours are low or battery is high, tease the owner for complaining early; if workload/tabs/hours are extreme, go full Bollywood drama + corporate employee burnout).`;

  try {
    const complaint = await generateWithRetry(ai, prompt, stats.toneSeed);
    res.json({
      complaint,
      source: 'gemini',
      model: GEMINI_MODEL,
      generatedAt: new Date().toISOString(),
    });
  } catch (err) {
    const status = extractRetryableStatus(err);
    const rawMsg = err instanceof Error ? err.message : 'Unexpected Gemini API error.';

    let userMessage = 'Could not reach the Gemini API right now. Showing an offline backup complaint instead.';
    let httpStatus = 502;
    if (status === 401 || status === 403) {
      userMessage = 'Gemini API rejected the configured key. Please verify GEMINI_API_KEY in Settings > Secrets.';
      httpStatus = 403;
    } else if (status === 429) {
      userMessage = 'Gemini API quota or rate limit reached. Try again shortly or check Settings > Secrets.';
      httpStatus = 429;
    } else if (status === 404) {
      userMessage = `Configured model "${GEMINI_MODEL}" was not found. Check GEMINI_MODEL on the server.`;
      httpStatus = 502;
    }

    console.error('[FrustratedPC.exe /api/complaint]', status ?? 'ERR', rawMsg);
    res.status(httpStatus).json({
      error: userMessage,
      code: status ? `UPSTREAM_${status}` : 'UPSTREAM_ERROR',
      fallbackComplaint,
      model: GEMINI_MODEL,
    });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FrustratedPC.exe server listening on http://localhost:${PORT} (model: ${GEMINI_MODEL})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start FrustratedPC.exe server:', err);
  process.exit(1);
});
