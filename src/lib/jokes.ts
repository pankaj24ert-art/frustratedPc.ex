export type EmojiAnimStyle =
  | 'jelly'
  | 'hyper'
  | 'dizzy'
  | 'jump'
  | 'dramatic'
  | 'groove';

export interface EmojiJoke {
  id: number;
  emoji: string;
  orbitEmojis: [string, string, string];
  anim: EmojiAnimStyle;
  tag: string;
  text: string;
  accentHex: string;
}

export const EMOJI_JOKES: EmojiJoke[] = [
  {
    id: 1,
    emoji: '📱',
    orbitEmojis: ['👀', '🌐', '⚡'],
    anim: 'hyper',
    tag: 'Mobile Website Check',
    text: 'Owner mujhse bolta hai "website check kar raha hoon", par nazar seedhi haath ke mobile pe hoti hai. Ek tab mere upar khula hai, aur mobile mein chaar Reels bhaag rahi hain!',
    accentHex: '#22d3ee',
  },
  {
    id: 2,
    emoji: '🍲',
    orbitEmojis: ['☕', '🥨', '🛵'],
    anim: 'groove',
    tag: 'Bhopal Poha Jalebi',
    text: 'Chalo yaar, Bhopal chal ke garma-garam poha-jalebi aur adrak chai kha ke aate hain! Tab tak thoda isko bhi aaram karne do. Nahi nahi, mujhe thakan thodi hoti hai, jaan hi le lo!',
    accentHex: '#f59e0b',
  },
  {
    id: 3,
    emoji: '🤳',
    orbitEmojis: ['🔥', '📲', '💨'],
    anim: 'dizzy',
    tag: 'Mobile Scroll Marathon',
    text: 'Owner ne mobile mein bas "time dekhne" ke liye screen on ki thi. Ab aadha ghanta ho gaya, na time dekha, na kaam hua, bas angutha treadmill pe daud raha hai!',
    accentHex: '#a855f7',
  },
  {
    id: 4,
    emoji: '🌊',
    orbitEmojis: ['☕', '🌅', '🛵'],
    anim: 'jump',
    tag: 'Bada Talab Plan',
    text: 'Itni coding ke baad ek plan banta hai — Bada Talab pe thandi hawa khayenge aur raaste mein chai poha jalebi maarenge! Laptop ko chhod ke ghoom ke aate hain, bechara saans le lega.',
    accentHex: '#38bdf8',
  },
  {
    id: 5,
    emoji: '🪫',
    orbitEmojis: ['🔌', '😭', '📱'],
    anim: 'dramatic',
    tag: 'Phone vs Laptop Charger',
    text: 'Jaise hi mere phone ka charger chhota padta hai, owner mera charger nikal ke mobile mein laga deta hai. Nahi nahi, mujhe thakan ya bhookh thodi lagti hai, meri jaan hi le lo!',
    accentHex: '#ef4444',
  },
  {
    id: 6,
    emoji: '🤯',
    orbitEmojis: ['📱', '💬', '🔔'],
    anim: 'hyper',
    tag: 'Mobile Notification Storm',
    text: 'Mobile pe ek notification aaya, owner ne usko check karne ke liye laptop pe 12 tabs khol diye. Bhai, mobile mein aakhir aisa kaun sa secret mission chal raha hai?',
    accentHex: '#22d3ee',
  },
  {
    id: 7,
    emoji: '🫠',
    orbitEmojis: ['🍲', '☕', '✨'],
    anim: 'jelly',
    tag: 'Chai Poha Break',
    text: 'Subah se lage ho boss! Chalo yaar chai poha jalebi kha ke aate hain, Bhopal mein wohi sabse best hai. Tab tak laptop ko pankhe ke neeche chain ki neend lene do.',
    accentHex: '#fb923c',
  },
  {
    id: 8,
    emoji: '📸',
    orbitEmojis: ['📱', '🗂️', '😵'],
    anim: 'dizzy',
    tag: 'Screenshot Kingdom',
    text: 'Mobile ki gallery mein 4000 screenshots pade hain — koi recipe, koi notes, koi meme. Kasam se owner ne unmein se ek bhi dobara khol ke nahi dekha!',
    accentHex: '#c084fc',
  },
  {
    id: 9,
    emoji: '😤',
    orbitEmojis: ['💻', '📱', '⚡'],
    anim: 'dramatic',
    tag: 'No Rest For Laptop',
    text: 'Sab log bole "laptop ko thoda aaram karne de." Owner has ke bola "arey yeh machine hai!" Haan bhai, nahi nahi, mujhe thakan thodi hoti hai, seedha jaan hi le lo!',
    accentHex: '#fb7185',
  },
  {
    id: 10,
    emoji: '🛵',
    orbitEmojis: ['🍲', '☕', '🌆'],
    anim: 'groove',
    tag: 'VIP Road Drive',
    text: 'Mera bas chale toh main battery nikal ke khud Bhopal ghoomne nikal jaun — pehle poha-jalebi, phir VIP Road pe thandi hawa, aur phone ko flight mode pe daal doon!',
    accentHex: '#34d399',
  },
  {
    id: 11,
    emoji: '🫣',
    orbitEmojis: ['📱', '🌐', '🕵️'],
    anim: 'jelly',
    tag: 'Desktop vs Mobile View',
    text: 'Owner website check karne baitha tha, phir mobile pe bhi khol li, phir tablet pe bhi khol li. Bhai website hai ya shaadi ka album jo teen jagah dekh rahe ho?',
    accentHex: '#818cf8',
  },
  {
    id: 12,
    emoji: '😵‍💫',
    orbitEmojis: ['📶', '📱', '🔄'],
    anim: 'dizzy',
    tag: 'Mobile Hotspot Torture',
    text: 'WiFi band hote hi mobile ka hotspot on karke mujhe chalate hain, phir bolte hain dono garam kyun ho rahe ho? Bhai, hum dono ko AC nahi, chhutti chahiye!',
    accentHex: '#f472b6',
  },
  {
    id: 13,
    emoji: '🤡',
    orbitEmojis: ['📱', '🌙', '💤'],
    anim: 'jump',
    tag: 'Mobile Bedtime Lie',
    text: 'Raat ko "bas paanch minute mobile chala ke so jaunga" bolne waalon ka subah alarm bajne pe sabse zyada dard bhara rishta neend se hi hota hai.',
    accentHex: '#e879f9',
  },
  {
    id: 14,
    emoji: '🥨',
    orbitEmojis: ['☕', '🔥', '😋'],
    anim: 'groove',
    tag: '10 Number Market Vibes',
    text: 'Itna heavy kaam karke dimag garam hai. Chalo 10 Number Market se Bhopal style poha-jalebi aur chai leke aate hain — mobile bhi pocket mein araam karega!',
    accentHex: '#facc15',
  },
  {
    id: 15,
    emoji: '🚨',
    orbitEmojis: ['📱', '💾', '😭'],
    anim: 'hyper',
    tag: 'Mobile Storage Full',
    text: 'Mobile kehta hai "Storage Full". Owner ek purana calculator app delete karke sochta hai ab poori movie aur 500 photos aa jayengi!',
    accentHex: '#ef4444',
  },
  {
    id: 16,
    emoji: '🥸',
    orbitEmojis: ['📱', '💬', '👀'],
    anim: 'jelly',
    tag: 'Blue Tick Tension',
    text: 'Mobile pe dost ka message aaye toh bolte hain "baad mein reply karoonga." Aur wahi dost galti se Seen karke chhod de toh poore shehar mein investigation chalu!',
    accentHex: '#60a5fa',
  },
  {
    id: 17,
    emoji: '🛌',
    orbitEmojis: ['📱', '😴', '✨'],
    anim: 'dramatic',
    tag: 'Drop On Face',
    text: 'Mobile ka sabse bada superpower pata hai kya hai? Raat mein bister pe let ke chalao toh seedha gravity check karne naak pe hi girta hai!',
    accentHex: '#a78bfa',
  },
  {
    id: 18,
    emoji: '☕',
    orbitEmojis: ['🍲', '💻', '🫶'],
    anim: 'jump',
    tag: 'Sarcastic Break Time',
    text: 'Chalo yaar ek kaam karo — tum Bhopal ke famous poha-jalebi kha ke ghoom aao, aur mobile ko bhi table pe rakh do. Nahi nahi, meri kisko chinta hai, mujhe thakan thodi hoti hai!',
    accentHex: '#2dd4bf',
  },
  {
    id: 19,
    emoji: '🫡',
    orbitEmojis: ['📱', '🔍', '🌐'],
    anim: 'hyper',
    tag: 'Same Website Twice',
    text: 'Kamaal ka talent dekho: laptop pe website khuli hai, phir bhi mobile utha ke bolenge "ruk phone pe check karta hoon kaisa dikh raha hai." Bhai, meri aankhon ka koi bharosa nahi kya?',
    accentHex: '#38bdf8',
  },
  {
    id: 20,
    emoji: '⚡',
    orbitEmojis: ['📱', '🔋', '🏃'],
    anim: 'dizzy',
    tag: 'One Percent Sprint',
    text: 'Mobile ki battery 1% pe aate hi owner Usain Bolt ban jaata hai. Jitni tezi se charger dhoondha jaata hai, utni tezi se exam hall mein pen bhi nahi chalta!',
    accentHex: '#fbbf24',
  },
];

export function shuffleJokeIds(excludeId?: number): number[] {
  const ids = EMOJI_JOKES.map((j) => j.id);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  if (excludeId !== undefined && ids[0] === excludeId && ids.length > 1) {
    const swapIdx = 1 + Math.floor(Math.random() * (ids.length - 1));
    [ids[0], ids[swapIdx]] = [ids[swapIdx], ids[0]];
  }
  return ids;
}
