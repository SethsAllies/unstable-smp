// Creator directory carried over from the original dashboard so profile URLs,
// social links and YouTube handles stay identical.

export const CREATOR_CHANNEL_IDS = {
  SpokeIsHere: '@Spokeishere',
  ParrotX2: '@ParrotX2',
  Wemmbu: '@wemmbumc',
  FlameFrags: '@FlameFragsMC',
  Seth: '@sethsallies'
} as const;

export const CREATOR_HANDLES = [
  { handle: 'Spokeishere', name: 'Spoke' },
  { handle: 'ParrotX2', name: 'Parrot' },
  { handle: 'wemmbumc', name: 'Wemmbu' },
  { handle: 'FlameFragsMC', name: 'FlameFrags' },
  { handle: 'sethsallies', name: 'Seth' }
] as const;

export interface CreatorLink {
  name: string;
  url: string;
}

export interface Creator {
  name: string;
  username: string;
  channelId: string;
  youtube: string;
  twitter?: string;
  instagram?: string;
  discord?: string;
  role: string;
  isOfficial: boolean;
  extraLinks?: CreatorLink[];
}

export const ALL_CREATORS: Creator[] = [
  {
    name: 'SpokeIsHere',
    username: 'spokeishere',
    channelId: CREATOR_CHANNEL_IDS.SpokeIsHere,
    youtube: 'https://www.youtube.com/@Spokeishere',
    twitter: 'https://twitter.com/spokeishere',
    instagram: 'https://www.instagram.com/spokehere/',
    discord: 'https://discord.gg/unstableevents',
    role: 'SMP Founder',
    isOfficial: true
  },
  {
    name: 'ParrotX2',
    username: 'parrotx2',
    channelId: CREATOR_CHANNEL_IDS.ParrotX2,
    youtube: 'https://www.youtube.com/@ParrotX2',
    discord: 'https://discord.gg/unstableevents',
    role: 'Content Creator',
    isOfficial: true
  },
  {
    name: 'Wemmbu',
    username: 'wemmbu',
    channelId: CREATOR_CHANNEL_IDS.Wemmbu,
    youtube: 'https://www.youtube.com/@wemmbumc',
    discord: 'https://discord.gg/unstableevents',
    role: 'Lore Master',
    isOfficial: true
  },
  {
    name: 'FlameFrags',
    username: 'flamefrags',
    channelId: CREATOR_CHANNEL_IDS.FlameFrags,
    youtube: 'https://www.youtube.com/@FlameFragsMC',
    twitter: 'https://x.com/flamefrags',
    instagram: 'https://www.instagram.com/flamefrags/',
    discord: 'https://discord.gg/unstableevents',
    role: 'PvP Champion',
    isOfficial: true
  },
  {
    name: 'Seth',
    username: 'alliedseth',
    channelId: CREATOR_CHANNEL_IDS.Seth,
    youtube: 'https://www.youtube.com/@sethsallies',
    twitter: 'https://x.com/alliedseth',
    discord: 'https://discord.gg/unstableevents',
    role: 'Dashboard Creator',
    isOfficial: false,
    extraLinks: [
      { name: 'Linktree', url: 'https://guns.lol/alliedseth' },
      { name: 'Bio', url: 'https://seth.spook.bio' }
    ]
  }
];

export const OFFICIAL_CREATORS = ALL_CREATORS.filter((creator) => creator.isOfficial);
export const DASHBOARD_CREATOR = ALL_CREATORS.find((creator) => !creator.isOfficial)!;

/** `/creator/:username/:social` redirect targets, preserved from the React app. */
export const CREATOR_SOCIALS: Record<string, Partial<Record<'youtube' | 'twitter' | 'instagram' | 'discord', string>>> = {
  spokeishere: {
    youtube: 'https://www.youtube.com/@Spokeishere',
    twitter: 'https://twitter.com/spokeishere',
    instagram: 'https://www.instagram.com/spokehere/',
    discord: 'https://discord.gg/unstableevents'
  },
  parrotx2: {
    youtube: 'https://www.youtube.com/@ParrotX2',
    discord: 'https://discord.gg/unstableevents'
  },
  wemmbu: {
    youtube: 'https://www.youtube.com/@wemmbumc',
    discord: 'https://discord.gg/unstableevents'
  },
  flamefrags: {
    youtube: 'https://www.youtube.com/@FlameFragsMC',
    twitter: 'https://x.com/flamefrags',
    instagram: 'https://www.instagram.com/flamefrags/',
    discord: 'https://discord.gg/unstableevents'
  },
  alliedseth: {
    youtube: 'https://www.youtube.com/@sethsallies',
    twitter: 'https://x.com/alliedseth',
    discord: 'https://discord.gg/unstableevents'
  }
};

export function findCreator(username: string | undefined | null): Creator | undefined {
  if (!username) return undefined;
  return ALL_CREATORS.find((creator) => creator.username.toLowerCase() === username.toLowerCase());
}

export function findChannelByName<T extends { title: string; customTitle?: string }>(
  channels: T[],
  creatorName: string
): T | undefined {
  const normalizedName = creatorName.toLowerCase().replace(/[^a-z0-9]/g, '');

  return channels.find((channel) => {
    if (channel.customTitle) {
      const normalizedCustom = channel.customTitle.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (
        normalizedCustom === normalizedName ||
        normalizedName.includes(normalizedCustom) ||
        normalizedCustom.includes(normalizedName)
      ) {
        return true;
      }
    }
    const normalizedTitle = channel.title.toLowerCase().replace(/[^a-z0-9]/g, '');
    return (
      normalizedTitle === normalizedName ||
      normalizedName.includes(normalizedTitle) ||
      normalizedTitle.includes(normalizedName)
    );
  });
}
