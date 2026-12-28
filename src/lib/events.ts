import type { HomepageContent } from './siteContent';
import type { YouTubeVideo } from './youtube';

export interface SMPEvent {
  id: string;
  name: string;
  type: 'PvP' | 'Lore' | 'Challenge' | 'Tournament';
  date: string;
  participants: string[];
  winners: string[];
  description: string;
  rewards: string;
  status: 'Upcoming' | 'Live' | 'Completed';
  videoId?: string;
  source?: 'youtube' | 'wiki' | 'manual';
  thumbnail?: string;
  viewCount?: string;
}

// Editorial event archive carried over verbatim from the original dashboard.
const KNOWN_EVENTS: SMPEvent[] = [
  {
    id: 'kings-tournament',
    name: "The King's Tournament",
    type: 'Tournament',
    date: '2026-01-20',
    participants: ['LettuceK', 'SpokeIsHere', 'ParrotX2', 'Wemmbu', 'FlameFrags', 'ClownPierce'],
    winners: [],
    description: 'The crown awaits - Who will become the new King of Unstable SMP?',
    rewards: 'Crown of Unstable + King Title',
    status: 'Upcoming',
    source: 'manual'
  },
  {
    id: 'revenge-arc',
    name: 'Revenge of the Exiled',
    type: 'PvP',
    date: '2026-01-25',
    participants: ['FlameFrags', 'The Mafia', 'Crimson Alliance'],
    winners: [],
    description: 'FlameFrags returns from exile to challenge those who betrayed him',
    rewards: 'Territory Control + Redemption Arc',
    status: 'Upcoming',
    videoId: 'zCqJWe1dczo',
    source: 'youtube'
  },
  {
    id: 'mafia-war-2',
    name: 'The Second Mafia War',
    type: 'PvP',
    date: '2026-02-01',
    participants: ['The Mafia', 'LAW', 'Crimson Alliance', 'Shadow Council'],
    winners: [],
    description: 'All factions clash in the ultimate battle for server control',
    rewards: 'Server Dominance + 2000 PvP Points',
    status: 'Upcoming',
    source: 'manual'
  }
];

const COMPLETED_EVENTS: SMPEvent[] = [
  {
    id: 'first-king',
    name: 'The First King Election',
    type: 'Tournament',
    date: '2026-01-05',
    participants: ['LettuceK', 'SpokeIsHere', 'ParrotX2', 'Wemmbu', 'FlameFrags'],
    winners: ['LettuceK'],
    description: "After LAW's 1000 player army was slaughtered, an emergency election for King",
    rewards: 'Crown of Unstable + King Title',
    status: 'Completed',
    videoId: 'Oa0tqKHb4VA',
    source: 'youtube'
  },
  {
    id: 'first-war',
    name: 'The First War',
    type: 'PvP',
    date: '2025-12-20',
    participants: ['The Mafia', 'LAW', 'Crimson Alliance'],
    winners: ['Crimson Alliance'],
    description: 'The Mafia grew too powerful, destroying every civilization. The resistance fights back.',
    rewards: 'Territory Control + 1000 PvP Points',
    status: 'Completed',
    videoId: 'AUcJWUH4d1E',
    source: 'youtube'
  },
  {
    id: 'doomsday',
    name: 'Doomsday - Season 1 Finale',
    type: 'PvP',
    date: '2025-12-15',
    participants: ['The Mafia', 'Resistance'],
    winners: ['Resistance'],
    description: 'Taking down the Invisible Mafia once and for all',
    rewards: 'Stasis Chamber Access',
    status: 'Completed',
    source: 'youtube'
  },
  {
    id: 'secret-bases',
    name: 'Secret Base Infiltration',
    type: 'Challenge',
    date: '2025-12-01',
    participants: ['ParrotX2', 'AshSwag'],
    winners: ['ParrotX2'],
    description: 'ParrotX2 infiltrates and traps the most secure bases on the server',
    rewards: 'Master Infiltrator Title',
    status: 'Completed',
    videoId: 'wgjRZCbGDjM',
    source: 'youtube'
  }
];

/**
 * Mirrors the original useEvents logic: the current season comes from editable
 * site content, YouTube activity can promote an event to Live, and dates decide
 * the rest. Events never disappear when the YouTube API is unavailable.
 */
export function buildEvents(content: HomepageContent, youtubeVideos: YouTubeVideo[] = []): SMPEvent[] {
  const now = new Date();

  const currentSeason: SMPEvent = {
    id: 'current-season',
    name: content.seasonTitle,
    type: 'Lore',
    date: content.seasonDate,
    participants: ['SpokeIsHere', 'ParrotX2', 'Wemmbu', 'FlameFrags', 'Seth'],
    winners: [],
    description: content.seasonDescription,
    rewards: `${content.currentSeason} story and lore`,
    status: content.seasonStatus,
    source: 'manual'
  };

  const allEvents = [currentSeason, ...KNOWN_EVENTS, ...COMPLETED_EVENTS];

  return allEvents.map((event) => {
    const eventDate = new Date(event.date);
    const matchingVideo = event.videoId
      ? youtubeVideos.find((video) => video.videoId === event.videoId)
      : undefined;
    const isRecentVideo =
      !!matchingVideo && new Date(matchingVideo.publishedAt).getTime() > now.getTime() - 24 * 60 * 60 * 1000;

    let status: SMPEvent['status'] = event.status;

    if (event.id === 'current-season') {
      status = content.seasonStatus;
    } else if (event.status !== 'Completed') {
      const hoursUntil = (eventDate.getTime() - now.getTime()) / (1000 * 60 * 60);
      if (isRecentVideo || (hoursUntil <= 0 && hoursUntil > -24)) {
        status = 'Live';
      } else if (hoursUntil > 0) {
        status = 'Upcoming';
      } else if (hoursUntil <= -24) {
        status = 'Completed';
      }
    }

    return {
      ...event,
      status,
      ...(matchingVideo ? { thumbnail: matchingVideo.thumbnail, viewCount: matchingVideo.viewCount } : {})
    };
  });
}

export function groupEvents(events: SMPEvent[]) {
  return {
    liveEvents: events.filter((event) => event.status === 'Live'),
    upcomingEvents: events
      .filter((event) => event.status === 'Upcoming')
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()),
    completedEvents: events
      .filter((event) => event.status === 'Completed')
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  };
}
