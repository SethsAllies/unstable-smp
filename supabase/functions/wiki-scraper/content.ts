export const WIKI_BASE = "https://unstable-universe-mc.fandom.com";
export function wikiUrl(title: string) {
  return `${WIKI_BASE}/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}`;
}
export function articleText(html: string) {
  const clean = html.replace(/<(script|style|aside)\b[^>]*>[\s\S]*?<\/\1>/gi, "");
  return [...clean.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)]
    .map(m => m[1].replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim())
    .filter(p => p.length > 70 && !/fanart|artist\/CC|Disclaimer:|third.party website/i.test(p))
    .join("\n").slice(0, 7000);
}
// Explicit aliases only: never fuzzy-match unrelated SMP players.
const wikiAliases: Record<string, string> = { wemmbumc: "Wemmbu", flamefragsmc: "FlameFrags", ashswag: "ashswagg" };
export function rosterWikiTitle(player: {username: string; display_name: string}) {
  return wikiAliases[player.username.toLowerCase()] || player.display_name;
}
export function biographyTarget(title: string, players: {id: string; username: string; display_name: string}[]) {
  const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  return players.find(p => normalize(p.username) === normalize(title) || normalize(p.display_name) === normalize(title) || normalize(rosterWikiTitle(p)) === normalize(title));
}
export function revisionDescription(summary: string, url: string) {
  return `${summary}\n\nSource: ${url}\nTimeline date is the wiki revision date, not the date of the story event.`;
}

export interface RefreshHomepage {
  currentSeason: string;
  seasonTitle: string;
  seasonSubtitle: string;
  seasonDescription: string;
  headerDescription: string;
  seasonStatus: "Upcoming" | "Live" | "Completed";
  seasonDate: string;
}

// The owner confirmed that the current season is called only "Season 3".
// AI may improve descriptions, but cannot restore older seasons or invent a subtitle/date.
export function preserveSeasonThree(candidate: RefreshHomepage, current: RefreshHomepage): RefreshHomepage {
  const oldSeason = /season\s*[12]\b/i;
  return {
    ...candidate,
    currentSeason: "Season 3",
    seasonTitle: "Season 3",
    seasonSubtitle: "SEASON 3 NOW LIVE",
    seasonDescription: oldSeason.test(candidate.seasonDescription) ? current.seasonDescription : candidate.seasonDescription,
    seasonStatus: "Live",
    seasonDate: current.seasonDate,
  };
}
