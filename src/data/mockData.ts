// Mock data for Unstable SMP Dashboard

export interface PlayerSocials {
  youtube?: string;
  twitter?: string;
  instagram?: string;
}

export interface Player {
  id: string;
  displayName: string;
  username: string;
  role: "Leader" | "PvP" | "Builder" | "Lore" | "Support";
  team: string;
  avatar: string;
  profileImage?: string;
  socials?: PlayerSocials;
  pvpScore: number;
  eventScore: number;
  lorePoints: number;
  wins: number;
  losses: number;
  kills: number;
  deaths: number;
  eventsParticipated: number;
  tier: "Bronze" | "Silver" | "Gold" | "Diamond";
  bio: string;
  isCreator?: boolean;
}

export interface Event {
  id: string;
  name: string;
  type: "PvP" | "Lore" | "Challenge" | "Tournament";
  date: string;
  participants: string[];
  winners: string[];
  description: string;
  rewards: string;
  status: "Upcoming" | "Live" | "Completed";
}

export interface WikiArticle {
  id: string;
  title: string;
  summary: string;
  category: "Episode" | "Character" | "Event" | "Lore";
  lastUpdated: string;
  url: string;
  thumbnail?: string;
}

// Real YouTube video IDs from Unstable SMP creators
export const youtubeVideoIds = {
  spokeIsHere: [
    "ji_ljyIrGxg", // Full Spoke Mafia ARC
    "AUcJWUH4d1E", // The First War
  ],
  parrotX2: [
    "wgjRZCbGDjM", // Trapping Secret Bases
    "Oa0tqKHb4VA", // The First King
  ],
  flameFrags: [
    "zCqJWe1dczo", // I Got Exiled
  ],
  wemmbu: [
    "AUcJWUH4d1E", // The First War
  ],
};

// Background images from actual Unstable SMP content
export const backgroundImages = [
  "https://img.youtube.com/vi/ji_ljyIrGxg/maxresdefault.jpg",
  "https://img.youtube.com/vi/AUcJWUH4d1E/maxresdefault.jpg",
  "https://img.youtube.com/vi/wgjRZCbGDjM/maxresdefault.jpg",
  "https://img.youtube.com/vi/Oa0tqKHb4VA/maxresdefault.jpg",
];

export const players: Player[] = [
  // Top MCTiers Players active on Unstable SMP
  {
    id: "1",
    displayName: "ItzRealMe",
    username: "itzrealme",
    role: "PvP",
    team: "Independent",
    avatar: "⚔️",
    pvpScore: 3200,
    eventScore: 650,
    lorePoints: 120,
    wins: 78,
    losses: 5,
    kills: 456,
    deaths: 32,
    eventsParticipated: 18,
    tier: "Diamond",
    bio: "#1 MCTiers Overall - The World's Best Minecraft PvP Player",
  },
  {
    id: "2",
    displayName: "Doogile",
    username: "doogile",
    role: "PvP",
    team: "Independent",
    avatar: "🎯",
    pvpScore: 3050,
    eventScore: 480,
    lorePoints: 90,
    wins: 65,
    losses: 8,
    kills: 398,
    deaths: 45,
    eventsParticipated: 14,
    tier: "Diamond",
    bio: "#2 MCTiers - Elite Crystal PvP specialist",
  },
  {
    id: "3",
    displayName: "ClownPierce",
    username: "clownpierce",
    role: "PvP",
    team: "Independent",
    avatar: "🤡",
    profileImage: "https://yt3.googleusercontent.com/ytc/AIdro_l5vQ8TPz3t0WKpXZmLBDNb-qVYQ2kP7qZBT5nCww=s176-c-k-c0x00ffffff-no-rj",
    pvpScore: 2950,
    eventScore: 720,
    lorePoints: 180,
    wins: 62,
    losses: 10,
    kills: 378,
    deaths: 52,
    eventsParticipated: 22,
    tier: "Diamond",
    bio: "MCTiers Top 5 - The Clown that strikes fear into servers",
  },
  {
    id: "4",
    displayName: "SpokeIsHere",
    username: "spoke_mc",
    role: "Leader",
    team: "Crimson Alliance",
    avatar: "🗡️",
    profileImage: "https://yt3.googleusercontent.com/GZJYXUVjNBxGIZ5mQfS_N-3xqq5yk2bR0q2Y6WN8VuRBvJtKw4I_4oB6J8K_eSNZMBQXhBWn=s176-c-k-c0x00ffffff-no-rj",
    socials: {
      youtube: "https://www.youtube.com/@Spokeishere",
      twitter: "https://twitter.com/spokeishere",
      instagram: "https://www.instagram.com/spokehere/",
    },
    pvpScore: 2450,
    eventScore: 890,
    lorePoints: 340,
    wins: 45,
    losses: 12,
    kills: 234,
    deaths: 89,
    eventsParticipated: 28,
    tier: "Diamond",
    bio: "SMP Founder & Master strategist of Crimson Alliance",
    isCreator: true,
  },
  {
    id: "5",
    displayName: "ParrotX2",
    username: "parrot_x2",
    role: "PvP",
    team: "Shadow Council",
    avatar: "🦜",
    profileImage: "https://yt3.googleusercontent.com/ytc/AIdro_kbXc0wqNK6c2YKKs8l5YE1WUBXsXqFm_VF7qBpU1fJJg=s176-c-k-c0x00ffffff-no-rj",
    socials: {
      youtube: "https://www.youtube.com/@ParrotX2",
    },
    pvpScore: 2180,
    eventScore: 720,
    lorePoints: 180,
    wins: 38,
    losses: 15,
    kills: 198,
    deaths: 102,
    eventsParticipated: 25,
    tier: "Diamond",
    bio: "The flying menace & content mastermind",
    isCreator: true,
  },
  {
    id: "6",
    displayName: "FlameFrags",
    username: "flame_frags",
    role: "PvP",
    team: "Phoenix Order",
    avatar: "🔥",
    profileImage: "https://yt3.googleusercontent.com/uPfEZ9P9pvFW8VQ_Mf6Yt9j8MWRM_Zz6_LDy0yNLQVD_RRxQF7wxRe9YLl7v8fJdVqKvJrQG=s176-c-k-c0x00ffffff-no-rj",
    socials: {
      youtube: "https://www.youtube.com/@FlameFragsMC",
      twitter: "https://x.com/flamefrags",
      instagram: "https://www.instagram.com/flamefrags/",
    },
    pvpScore: 1980,
    eventScore: 650,
    lorePoints: 120,
    wins: 35,
    losses: 20,
    kills: 176,
    deaths: 88,
    eventsParticipated: 22,
    tier: "Gold",
    bio: "Rising PvP champion through fire",
    isCreator: true,
  },
  {
    id: "7",
    displayName: "Wemmbu",
    username: "wemmbu",
    role: "Lore",
    team: "Crimson Alliance",
    avatar: "📜",
    profileImage: "https://yt3.googleusercontent.com/wQE-u8YZ9EK5qxhP1rxQG0k3Y-6rK0z0qH4z0wZG4t2d_RVkYYN4nJc5c0cEWL-U9g8jvkGL=s176-c-k-c0x00ffffff-no-rj",
    socials: {
      youtube: "https://www.youtube.com/@wemmbumc",
    },
    pvpScore: 1520,
    eventScore: 980,
    lorePoints: 520,
    wins: 22,
    losses: 18,
    kills: 87,
    deaths: 94,
    eventsParticipated: 32,
    tier: "Gold",
    bio: "Lore Master & keeper of ancient secrets",
    isCreator: true,
  },
  {
    id: "8",
    displayName: "LettuceK",
    username: "lettucek",
    role: "Leader",
    team: "The LAW",
    avatar: "👑",
    pvpScore: 1650,
    eventScore: 1100,
    lorePoints: 380,
    wins: 28,
    losses: 14,
    kills: 145,
    deaths: 92,
    eventsParticipated: 30,
    tier: "Gold",
    bio: "Leader of The LAW, held the first King election",
  },
  {
    id: "9",
    displayName: "AshSwag",
    username: "ashswag",
    role: "PvP",
    team: "Shadow Council",
    avatar: "🌑",
    profileImage: "https://yt3.googleusercontent.com/ytc/AIdro_nQv0KNvqZ3TNKP_qKOJQVHLW6PfCjZ7TsF2TXvvw=s176-c-k-c0x00ffffff-no-rj",
    pvpScore: 1820,
    eventScore: 680,
    lorePoints: 200,
    wins: 32,
    losses: 19,
    kills: 168,
    deaths: 95,
    eventsParticipated: 24,
    tier: "Gold",
    bio: "Master of secret bases and covert operations",
  },
  {
    id: "10",
    displayName: "Egg",
    username: "egg_mc",
    role: "Builder",
    team: "Crimson Alliance",
    avatar: "🥚",
    pvpScore: 890,
    eventScore: 1200,
    lorePoints: 350,
    wins: 15,
    losses: 22,
    kills: 45,
    deaths: 78,
    eventsParticipated: 35,
    tier: "Silver",
    bio: "Builder extraordinaire and Wemmbu's partner",
  },
];

export const events: Event[] = [
  {
    id: "1",
    name: "Season 2: The Forgotten Dimension",
    type: "Lore",
    date: "2026-01-15",
    participants: ["SpokeIsHere", "ParrotX2", "Wemmbu", "FlameFrags", "Seth"],
    winners: [],
    description: "Season 2 premiere - Exploring dimensions beyond the known world",
    rewards: "Season 2 Exclusive Items",
    status: "Upcoming",
  },
  {
    id: "2",
    name: "The King's Tournament",
    type: "Tournament",
    date: "2026-01-20",
    participants: ["LettuceK", "SpokeIsHere", "ParrotX2", "Wemmbu", "FlameFrags", "ClownPierce"],
    winners: [],
    description: "The crown awaits - Who will become the new King of Unstable SMP?",
    rewards: "Crown of Unstable + King Title",
    status: "Upcoming",
  },
  {
    id: "3",
    name: "Revenge of the Exiled",
    type: "PvP",
    date: "2026-01-25",
    participants: ["FlameFrags", "The Mafia", "Crimson Alliance"],
    winners: [],
    description: "FlameFrags returns from exile to challenge those who betrayed him",
    rewards: "Territory Control + Redemption Arc",
    status: "Upcoming",
  },
  {
    id: "4",
    name: "The First King Election",
    type: "Tournament",
    date: "2026-01-05",
    participants: ["LettuceK", "SpokeIsHere", "ParrotX2", "Wemmbu", "FlameFrags"],
    winners: ["LettuceK"],
    description: "After LAW's 1000 player army was slaughtered, an emergency election for King",
    rewards: "Crown of Unstable + King Title",
    status: "Completed",
  },
  {
    id: "5",
    name: "The First War",
    type: "PvP",
    date: "2025-12-20",
    participants: ["The Mafia", "LAW", "Crimson Alliance"],
    winners: ["Crimson Alliance"],
    description: "The Mafia grew too powerful, destroying every civilization. The resistance fights back.",
    rewards: "Territory Control + 1000 PvP Points",
    status: "Completed",
  },
  {
    id: "6",
    name: "Doomsday - Season 1 Finale",
    type: "PvP",
    date: "2025-12-15",
    participants: ["The Mafia", "Resistance"],
    winners: ["Resistance"],
    description: "Taking down the Invisible Mafia once and for all",
    rewards: "Stasis Chamber Access",
    status: "Completed",
  },
];

export const teams = [
  { name: "Crimson Alliance", color: "#DC2626", members: 12, score: 4500 },
  { name: "Shadow Council", color: "#7C3AED", members: 10, score: 3800 },
  { name: "Phoenix Order", color: "#F97316", members: 8, score: 2900 },
  { name: "The LAW", color: "#3B82F6", members: 15, score: 3200 },
  { name: "The Mafia", color: "#1F2937", members: 20, score: 4100 },
];

export const creators = [
  {
    name: "SpokeIsHere",
    username: "Spokeishere",
    avatar: "https://yt3.googleusercontent.com/GZJYXUVjNBxGIZ5mQfS_N-3xqq5yk2bR0q2Y6WN8VuRBvJtKw4I_4oB6J8K_eSNZMBQXhBWn=s176-c-k-c0x00ffffff-no-rj",
    youtube: "https://www.youtube.com/@Spokeishere",
    twitter: "https://twitter.com/spokeishere",
    instagram: "https://www.instagram.com/spokehere/",
    views: "450M+",
    role: "SMP Founder",
  },
  {
    name: "ParrotX2",
    username: "ParrotX2",
    avatar: "https://yt3.googleusercontent.com/ytc/AIdro_kbXc0wqNK6c2YKKs8l5YE1WUBXsXqFm_VF7qBpU1fJJg=s176-c-k-c0x00ffffff-no-rj",
    youtube: "https://www.youtube.com/@ParrotX2",
    views: "320M+",
    role: "Content Creator",
  },
  {
    name: "Wemmbu",
    username: "wemmbumc",
    avatar: "https://yt3.googleusercontent.com/wQE-u8YZ9EK5qxhP1rxQG0k3Y-6rK0z0qH4z0wZG4t2d_RVkYYN4nJc5c0cEWL-U9g8jvkGL=s176-c-k-c0x00ffffff-no-rj",
    youtube: "https://www.youtube.com/@wemmbumc",
    views: "180M+",
    role: "Lore Master",
  },
  {
    name: "FlameFrags",
    username: "FlameFragsMC",
    avatar: "https://yt3.googleusercontent.com/uPfEZ9P9pvFW8VQ_Mf6Yt9j8MWRM_Zz6_LDy0yNLQVD_RRxQF7wxRe9YLl7v8fJdVqKvJrQG=s176-c-k-c0x00ffffff-no-rj",
    youtube: "https://www.youtube.com/@FlameFragsMC",
    twitter: "https://x.com/flamefrags",
    instagram: "https://www.instagram.com/flamefrags/",
    views: "95M+",
    role: "PvP Champion",
  },
];

export const latestVideos = [
  {
    id: "latest-1",
    videoId: "ji_ljyIrGxg",
    title: "Unstable SMP: Full Spoke Mafia ARC",
    thumbnail: "https://img.youtube.com/vi/ji_ljyIrGxg/maxresdefault.jpg",
    channelName: "SpokeIsHere",
    channelAvatar: "https://yt3.googleusercontent.com/GZJYXUVjNBxGIZ5mQfS_N-3xqq5yk2bR0q2Y6WN8VuRBvJtKw4I_4oB6J8K_eSNZMBQXhBWn=s176-c-k-c0x00ffffff-no-rj",
    views: "2.1M views",
    date: "Dec 10, 2025",
    url: "https://www.youtube.com/watch?v=ji_ljyIrGxg",
  },
  {
    id: "latest-2",
    videoId: "AUcJWUH4d1E",
    title: "Unstable SMP: The First War",
    thumbnail: "https://img.youtube.com/vi/AUcJWUH4d1E/maxresdefault.jpg",
    channelName: "ParrotX2",
    channelAvatar: "https://yt3.googleusercontent.com/ytc/AIdro_kbXc0wqNK6c2YKKs8l5YE1WUBXsXqFm_VF7qBpU1fJJg=s176-c-k-c0x00ffffff-no-rj",
    views: "1.8M views",
    date: "Dec 5, 2025",
    url: "https://www.youtube.com/watch?v=AUcJWUH4d1E",
  },
  {
    id: "latest-3",
    videoId: "Oa0tqKHb4VA",
    title: "Unstable SMP: The First King",
    thumbnail: "https://img.youtube.com/vi/Oa0tqKHb4VA/maxresdefault.jpg",
    channelName: "ParrotX2",
    channelAvatar: "https://yt3.googleusercontent.com/ytc/AIdro_kbXc0wqNK6c2YKKs8l5YE1WUBXsXqFm_VF7qBpU1fJJg=s176-c-k-c0x00ffffff-no-rj",
    views: "1.5M views",
    date: "Nov 28, 2025",
    url: "https://www.youtube.com/watch?v=Oa0tqKHb4VA",
  },
  {
    id: "latest-4",
    videoId: "wgjRZCbGDjM",
    title: "Trapping Secret Bases on a Hardcore SMP...",
    thumbnail: "https://img.youtube.com/vi/wgjRZCbGDjM/maxresdefault.jpg",
    channelName: "ParrotX2",
    channelAvatar: "https://yt3.googleusercontent.com/ytc/AIdro_kbXc0wqNK6c2YKKs8l5YE1WUBXsXqFm_VF7qBpU1fJJg=s176-c-k-c0x00ffffff-no-rj",
    views: "1.2M views",
    date: "Nov 20, 2025",
    url: "https://www.youtube.com/watch?v=wgjRZCbGDjM",
  },
  {
    id: "latest-5",
    videoId: "zCqJWe1dczo",
    title: "I Got Exiled from the Unstable SMP",
    thumbnail: "https://img.youtube.com/vi/zCqJWe1dczo/maxresdefault.jpg",
    channelName: "FlameFrags",
    channelAvatar: "https://yt3.googleusercontent.com/uPfEZ9P9pvFW8VQ_Mf6Yt9j8MWRM_Zz6_LDy0yNLQVD_RRxQF7wxRe9YLl7v8fJdVqKvJrQG=s176-c-k-c0x00ffffff-no-rj",
    views: "890K views",
    date: "Nov 15, 2025",
    url: "https://www.youtube.com/watch?v=zCqJWe1dczo",
  },
];

export const wikiArticles: WikiArticle[] = [
  {
    id: "wiki-1",
    title: "I Secretly Got Trained By My Minecraft Killer",
    summary: "Latest episode where the protagonist trains with ItzRealMe, the #1 ranked Minecraft player who previously hunted them.",
    category: "Episode",
    lastUpdated: "Dec 12, 2025",
    url: "https://unstable-universe-mc.fandom.com/wiki/I_Secretly_Got_Trained_By_My_Minecraft_Killer",
    thumbnail: "https://img.youtube.com/vi/ji_ljyIrGxg/hqdefault.jpg",
  },
  {
    id: "wiki-2",
    title: "I Escaped Minecraft's Forgotten Dimension",
    summary: "Season 2 teaser exploring the mysterious forgotten dimension that exists beyond the known world.",
    category: "Episode",
    lastUpdated: "Dec 10, 2025",
    url: "https://unstable-universe-mc.fandom.com/wiki/I_Escaped_Minecraft%27s_Forgotten_Dimension",
    thumbnail: "https://img.youtube.com/vi/AUcJWUH4d1E/hqdefault.jpg",
  },
  {
    id: "wiki-3",
    title: "The End of the Minecraft Mafia",
    summary: "Season 1 Finale - The Mafia declared war. After obtaining their leaked plans and finding the Stasis Chamber, the resistance fights back.",
    category: "Episode",
    lastUpdated: "Nov 15, 2025",
    url: "https://unstable-universe-mc.fandom.com/wiki/The_End_of_the_Minecraft_Mafia",
    thumbnail: "https://img.youtube.com/vi/Oa0tqKHb4VA/hqdefault.jpg",
  },
  {
    id: "wiki-4",
    title: "SpokeIsHere",
    summary: "SMP Founder and one of the four main protagonists. Master strategist and leader of the Crimson Alliance.",
    category: "Character",
    lastUpdated: "Dec 11, 2025",
    url: "https://unstable-universe-mc.fandom.com/wiki/SpokeIsHere",
  },
  {
    id: "wiki-5",
    title: "ParrotX2",
    summary: "Content creator and protagonist known for breaking into secure prisons and being hunted by deadly players.",
    category: "Character",
    lastUpdated: "Dec 11, 2025",
    url: "https://unstable-universe-mc.fandom.com/wiki/ParrotX2",
  },
  {
    id: "wiki-6",
    title: "Unstable SMP: Doomsday",
    summary: "After the fall of the server's last civilization, friends build a resistance to take down the Invisible Mafia once and for all.",
    category: "Event",
    lastUpdated: "Nov 10, 2025",
    url: "https://unstable-universe-mc.fandom.com/wiki/Unstable_SMP:_Doomsday",
    thumbnail: "https://img.youtube.com/vi/wgjRZCbGDjM/hqdefault.jpg",
  },
  {
    id: "wiki-7",
    title: "The Invisible Mafia",
    summary: "Mysterious faction that always wears invisibility. Their motives remain unknown as they terrorize the server.",
    category: "Lore",
    lastUpdated: "Nov 8, 2025",
    url: "https://unstable-universe-mc.fandom.com/wiki/The_Mafia",
  },
  {
    id: "wiki-8",
    title: "Season 1 Overview",
    summary: "Complete overview of Season 1 including all major events, character arcs, and the Mafia storyline.",
    category: "Lore",
    lastUpdated: "Nov 20, 2025",
    url: "https://unstable-universe-mc.fandom.com/wiki/Season_1",
  },
];

export const newsItems = [
  {
    id: "news-1",
    title: "Season 2 Premiere This Week!",
    content: "After the epic Season 1 finale, Unstable Universe Season 2 launches December 15, 2025 with new dimensions.",
    date: "Dec 14, 2025",
    type: "announcement",
  },
  {
    id: "news-2",
    title: "ItzRealMe Training Arc Live",
    content: "The world's #1 ranked Minecraft player is now training our protagonists in the current episode.",
    date: "Dec 12, 2025",
    type: "update",
  },
  {
    id: "news-3",
    title: "Wiki Reaches 400+ Articles",
    content: "The community wiki continues to grow with over 100 active editors documenting every episode.",
    date: "Dec 10, 2025",
    type: "community",
  },
];

export function calculateOverallRank(player: Player): number {
  return Math.round(player.pvpScore * 0.5 + player.eventScore * 0.3 + player.lorePoints * 0.2);
}

export function getWinRate(player: Player): number {
  const total = player.wins + player.losses;
  return total > 0 ? Math.round((player.wins / total) * 100) : 0;
}

export function getKDRatio(player: Player): string {
  return player.deaths > 0 ? (player.kills / player.deaths).toFixed(2) : player.kills.toString();
}
