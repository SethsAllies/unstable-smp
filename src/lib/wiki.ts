export const WIKI_STATUS_KEY = "wiki_character_status";

export type WikiCategory = "Character" | "Event" | "Episode" | "Lore";

export interface WikiArticle {
  id: string;
  title: string;
  summary: string;
  category: string;
  url: string;
  thumbnail: string | null;
  last_updated: string;
}

export interface WikiPlayer {
  id: string;
  display_name: string;
  username: string;
  profile_image: string | null;
}

export type CharacterLifeStatus = "alive" | "deceased";

export interface CharacterStatusEntry {
  status: CharacterLifeStatus;
  diedAt: string | null;
  note: string | null;
  updatedAt: string;
}

export type CharacterStatusMap = Record<string, CharacterStatusEntry>;

export const WIKI_CATEGORIES: WikiCategory[] = ["Character", "Event", "Episode", "Lore"];

export const CATEGORY_LABELS: Record<string, string> = {
  Character: "Player",
  Event: "Event",
  Episode: "Episode",
  Lore: "Lore",
};

const PLAYER_ALIASES: Record<string, string[]> = {
  spokeishere: ["spokeishere", "spokemc"],
  parrotx2: ["parrotx2"],
  wemmbu: ["wemmbu", "wemmbumc"],
  flamefrags: ["flamefrags", "flamefragsmc"],
  ashswag: ["ashswag", "ashswagg"],
};

export function normalizeName(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function playerNameKeys(player: WikiPlayer) {
  const keys = new Set<string>();
  for (const raw of [player.display_name, player.username]) {
    const normalized = normalizeName(raw);
    if (!normalized) continue;
    keys.add(normalized);
    for (const alias of PLAYER_ALIASES[normalized] ?? []) keys.add(alias);
  }
  return [...keys];
}

export function findPlayerForArticle(title: string, players: WikiPlayer[]): WikiPlayer | undefined {
  const titleKey = normalizeName(title);
  if (!titleKey) return undefined;
  return players.find((player) =>
    playerNameKeys(player).some(
      (key) =>
        key === titleKey ||
        (key.length >= 5 && titleKey.length >= 5 && (titleKey.includes(key) || key.includes(titleKey))),
    ),
  );
}

export function characterStatusKey(article: WikiArticle, players: WikiPlayer[]) {
  const matchedPlayer = findPlayerForArticle(article.title, players);
  return matchedPlayer ? normalizeName(matchedPlayer.username) : normalizeName(article.title);
}

export function playerMentionsArticle(article: WikiArticle, player: WikiPlayer, players: WikiPlayer[]) {
  if (findPlayerForArticle(article.title, players)?.id === player.id) return true;
  const haystack = normalizeName(`${article.title} ${article.summary}`);
  return playerNameKeys(player).some((key) => key.length >= 4 && haystack.includes(key));
}

export function parseCharacterStatuses(value: unknown): CharacterStatusMap {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const statuses: CharacterStatusMap = {};
  for (const [key, raw] of Object.entries(value as Record<string, unknown>)) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) continue;
    const entry = raw as Record<string, unknown>;
    if (entry.status !== "alive" && entry.status !== "deceased") continue;
    statuses[key] = {
      status: entry.status,
      diedAt: typeof entry.diedAt === "string" && entry.diedAt ? entry.diedAt : null,
      note: typeof entry.note === "string" && entry.note ? entry.note : null,
      updatedAt: typeof entry.updatedAt === "string" ? entry.updatedAt : new Date(0).toISOString(),
    };
  }
  return statuses;
}

export const WIKI_HOST = "https://unstable-universe-mc.fandom.com";
export const WIKI_API_URL = `${WIKI_HOST}/api.php`;

export function wikiPageUrl(title: string) {
  return `${WIKI_HOST}/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}`;
}

export interface WikiRecentEdit {
  title: string;
  user: string;
  timestamp: string;
  comment: string;
  url: string;
}

const NON_ARTICLE_TITLES = ["music & soundtrack"];

function isArticleTitle(title: string) {
  const lower = title.toLowerCase();
  if (lower.includes("/")) return false;
  return !NON_ARTICLE_TITLES.some((prefix) => lower === prefix || lower.startsWith(`${prefix}/`));
}

export function parseRecentChanges(payload: unknown, limit = 8): WikiRecentEdit[] {
  const changes = (payload as { query?: { recentchanges?: unknown } })?.query?.recentchanges;
  if (!Array.isArray(changes)) return [];
  const latestByTitle = new Map<string, WikiRecentEdit>();
  for (const change of changes) {
    if (!change || typeof change !== "object") continue;
    const raw = change as Record<string, unknown>;
    if (typeof raw.title !== "string" || typeof raw.timestamp !== "string") continue;
    if (!isArticleTitle(raw.title) || latestByTitle.has(raw.title)) continue;
    latestByTitle.set(raw.title, {
      title: raw.title,
      user: typeof raw.user === "string" ? raw.user : "an editor",
      timestamp: raw.timestamp,
      comment: typeof raw.comment === "string" ? raw.comment : "",
      url: wikiPageUrl(raw.title),
    });
    if (latestByTitle.size >= limit) break;
  }
  return [...latestByTitle.values()];
}

export function formatRelativeWikiTime(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const diffSeconds = Math.round((date.getTime() - Date.now()) / 1000);
  const absSeconds = Math.abs(diffSeconds);
  if (absSeconds < 60) return "just now";
  const formatter = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  if (absSeconds < 3600) return formatter.format(Math.round(diffSeconds / 60), "minute");
  if (absSeconds < 86400) return formatter.format(Math.round(diffSeconds / 3600), "hour");
  return formatter.format(Math.round(diffSeconds / 86400), "day");
}

export function formatWikiDate(value: string | null | undefined) {
  if (!value) return "";
  const date = /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(`${value}T00:00:00`) : new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function latestUpdateIso(article: WikiArticle, status?: CharacterStatusEntry) {
  if (!status) return article.last_updated;
  const articleTime = new Date(article.last_updated).getTime() || 0;
  const statusTime = new Date(status.updatedAt).getTime() || 0;
  return statusTime > articleTime ? status.updatedAt : article.last_updated;
}
