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
export function biographyTarget(title: string, players: {id: string; username: string; display_name: string}[]) {
  const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  return players.find(p => normalize(p.username) === normalize(title) || normalize(p.display_name) === normalize(title));
}
export function revisionDescription(summary: string, url: string) {
  return `${summary}\n\nSource: ${url}\nTimeline date is the wiki revision date, not the date of the story event.`;
}
