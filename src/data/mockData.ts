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
  isOnline: boolean;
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

export const players: Player[] = [
  {
    id: "1",
    displayName: "SpokeIsHere",
    username: "spoke_mc",
    role: "Leader",
    team: "Crimson Alliance",
    avatar: "🗡️",
    profileImage: "https://yt3.googleusercontent.com/ytc/APkrFKbkxWxbP_0hvNu_XU_NafKMxF-4gDq8sP2F1_Bw=s176-c-k-c0x00ffffff-no-rj",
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
    bio: "Master strategist and founder of Crimson Alliance",
    isOnline: true,
  },
  {
    id: "2",
    displayName: "ParrotX2",
    username: "parrot_x2",
    role: "PvP",
    team: "Shadow Council",
    avatar: "🦜",
    profileImage: "https://yt3.googleusercontent.com/8sTxWMNLt7LnqqF_-RYI6d7i9jq2vvH-nG-B9yYKOvkJZmwz8Ol7ZU5f9C_pnF1GUn1nwG_ITA=s176-c-k-c0x00ffffff-no-rj",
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
    bio: "The flying menace of the SMP",
    isOnline: true,
  },
  {
    id: "3",
    displayName: "WemmbuMC",
    username: "wemmbu",
    role: "Lore",
    team: "Crimson Alliance",
    avatar: "📜",
    profileImage: "https://yt3.googleusercontent.com/Cn_ik9T5rrpQYCE2eKwBjVB-wLaL7CQeF9Zq7F9v6yzVxF_GnP8lT2gOY_JxKjM9b6UxeKxq=s176-c-k-c0x00ffffff-no-rj",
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
    bio: "Keeper of ancient secrets and storylines",
    isOnline: false,
  },
  {
    id: "4",
    displayName: "FlameFrags",
    username: "flame_frags",
    role: "PvP",
    team: "Phoenix Order",
    avatar: "🔥",
    profileImage: "https://yt3.googleusercontent.com/ytc/APkrFKaT4b1y6tT5c9P6GIlj2tpGj4Y6y-q4H9vMTL8U=s176-c-k-c0x00ffffff-no-rj",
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
    bio: "Rising through the ranks with fire",
    isOnline: true,
  },
  {
    id: "5",
    displayName: "CrystalKnight",
    username: "crystal_k",
    role: "Builder",
    team: "Shadow Council",
    avatar: "💎",
    pvpScore: 890,
    eventScore: 1200,
    lorePoints: 280,
    wins: 15,
    losses: 22,
    kills: 45,
    deaths: 78,
    eventsParticipated: 35,
    tier: "Silver",
    bio: "Master architect of impossible structures",
    isOnline: false,
  },
  {
    id: "6",
    displayName: "VoidWalker",
    username: "void_walker",
    role: "Support",
    team: "Phoenix Order",
    avatar: "🌀",
    pvpScore: 720,
    eventScore: 540,
    lorePoints: 90,
    wins: 10,
    losses: 25,
    kills: 34,
    deaths: 112,
    eventsParticipated: 18,
    tier: "Bronze",
    bio: "Silent helper in the shadows",
    isOnline: true,
  },
];

export const events: Event[] = [
  {
    id: "1",
    name: "The Great Betrayal",
    type: "Lore",
    date: "2024-01-15",
    participants: ["SpokeIsHere", "ParrotX2", "WemmbuMC"],
    winners: ["SpokeIsHere"],
    description: "A dramatic turning point as alliances shattered",
    rewards: "Legendary Sword of Betrayal",
    status: "Completed",
  },
  {
    id: "2",
    name: "Battle Royale S3",
    type: "PvP",
    date: "2024-01-20",
    participants: ["ParrotX2", "FlameFrags", "CrystalKnight", "VoidWalker"],
    winners: ["ParrotX2"],
    description: "16 players enter, only one survives",
    rewards: "Champion Crown + 500 PvP Points",
    status: "Completed",
  },
  {
    id: "3",
    name: "Building Championship",
    type: "Challenge",
    date: "2024-02-01",
    participants: ["CrystalKnight", "WemmbuMC"],
    winners: ["CrystalKnight"],
    description: "Create the most impressive build in 2 hours",
    rewards: "Master Builder Title",
    status: "Completed",
  },
  {
    id: "4",
    name: "Team Wars: Finals",
    type: "Tournament",
    date: "2024-02-15",
    participants: ["Crimson Alliance", "Shadow Council", "Phoenix Order"],
    winners: [],
    description: "The ultimate showdown between factions",
    rewards: "Faction Supremacy Trophy",
    status: "Upcoming",
  },
  {
    id: "5",
    name: "Lore Night: Origins",
    type: "Lore",
    date: "2024-02-10",
    participants: ["WemmbuMC", "SpokeIsHere"],
    winners: [],
    description: "Uncovering the mysteries of the server's past",
    rewards: "Ancient Knowledge Scrolls",
    status: "Live",
  },
];

export const teams = [
  { name: "Crimson Alliance", color: "#DC2626", members: 12, score: 4500 },
  { name: "Shadow Council", color: "#7C3AED", members: 10, score: 3800 },
  { name: "Phoenix Order", color: "#F97316", members: 8, score: 2900 },
];

export const creators = [
  {
    name: "SpokeIsHere",
    username: "Spokeishere",
    avatar: "https://yt3.googleusercontent.com/ytc/APkrFKbkxWxbP_0hvNu_XU_NafKMxF-4gDq8sP2F1_Bw=s176-c-k-c0x00ffffff-no-rj",
    youtube: "https://www.youtube.com/@Spokeishere",
    twitter: "https://twitter.com/spokeishere",
    instagram: "https://www.instagram.com/spokehere/",
    subscribers: "1.2M+",
    role: "SMP Founder",
  },
  {
    name: "ParrotX2",
    username: "ParrotX2",
    avatar: "https://yt3.googleusercontent.com/8sTxWMNLt7LnqqF_-RYI6d7i9jq2vvH-nG-B9yYKOvkJZmwz8Ol7ZU5f9C_pnF1GUn1nwG_ITA=s176-c-k-c0x00ffffff-no-rj",
    youtube: "https://www.youtube.com/@ParrotX2",
    subscribers: "800K+",
    role: "Content Creator",
  },
  {
    name: "WemmbuMC",
    username: "wemmbumc",
    avatar: "https://yt3.googleusercontent.com/Cn_ik9T5rrpQYCE2eKwBjVB-wLaL7CQeF9Zq7F9v6yzVxF_GnP8lT2gOY_JxKjM9b6UxeKxq=s176-c-k-c0x00ffffff-no-rj",
    youtube: "https://www.youtube.com/@wemmbumc",
    subscribers: "500K+",
    role: "Lore Master",
  },
  {
    name: "FlameFrags",
    username: "FlameFragsMC",
    avatar: "https://yt3.googleusercontent.com/ytc/APkrFKaT4b1y6tT5c9P6GIlj2tpGj4Y6y-q4H9vMTL8U=s176-c-k-c0x00ffffff-no-rj",
    youtube: "https://www.youtube.com/@FlameFragsMC",
    twitter: "https://x.com/flamefrags",
    instagram: "https://www.instagram.com/flamefrags/",
    subscribers: "400K+",
    role: "PvP Champion",
  },
];

export const latestVideos = [
  {
    title: "I Started a WAR on the Unstable SMP...",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    channelName: "SpokeIsHere",
    channelAvatar: "https://yt3.googleusercontent.com/ytc/APkrFKbkxWxbP_0hvNu_XU_NafKMxF-4gDq8sP2F1_Bw=s176-c-k-c0x00ffffff-no-rj",
    views: "1.2M views",
    date: "2 days ago",
    url: "https://www.youtube.com/@Spokeishere",
  },
  {
    title: "The BETRAYAL That Changed Everything...",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    channelName: "ParrotX2",
    channelAvatar: "https://yt3.googleusercontent.com/8sTxWMNLt7LnqqF_-RYI6d7i9jq2vvH-nG-B9yYKOvkJZmwz8Ol7ZU5f9C_pnF1GUn1nwG_ITA=s176-c-k-c0x00ffffff-no-rj",
    views: "890K views",
    date: "3 days ago",
    url: "https://www.youtube.com/@ParrotX2",
  },
  {
    title: "This Player BROKE The Rules...",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    channelName: "WemmbuMC",
    channelAvatar: "https://yt3.googleusercontent.com/Cn_ik9T5rrpQYCE2eKwBjVB-wLaL7CQeF9Zq7F9v6yzVxF_GnP8lT2gOY_JxKjM9b6UxeKxq=s176-c-k-c0x00ffffff-no-rj",
    views: "650K views",
    date: "5 days ago",
    url: "https://www.youtube.com/@wemmbumc",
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
