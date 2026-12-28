// Release notes ship with the code, so a new feature shows up in "What's New"
// as soon as the site deploys. Admin-posted changelog entries still appear too.

export interface ChangelogEntry {
  id: string;
  title: string;
  description: string;
  tag: "feature" | "fix" | "update" | "content";
  published_at: string;
}

export const RELEASE_NOTES: ChangelogEntry[] = [
  {
    id: "release-wiki-tab",
    title: "Unstable Wiki Tab",
    description:
      "The wiki has its own /wiki page with category tabs for players, events, episodes, and lore, plus search and a focus filter for a single player like ParrotX2.",
    tag: "feature",
    published_at: "2026-12-28T09:10:00.000Z",
  },
  {
    id: "release-character-status",
    title: "Character Status: Alive or Deceased",
    description:
      "Character entries now show ALIVE or DECEASED, fallen characters are pinned to the top of the wiki with the date they died, and every entry updates the moment a character's status changes.",
    tag: "feature",
    published_at: "2026-12-28T09:12:00.000Z",
  },
  {
    id: "release-wiki-latest",
    title: "Live Wiki Updates",
    description:
      "The wiki page now pulls the newest edits straight from the Unstable Universe wiki, so fresh wiki information appears without waiting for a manual refresh.",
    tag: "content",
    published_at: "2026-12-28T09:15:00.000Z",
  },
  {
    id: "release-leaderboard-retired",
    title: "Leaderboard & Stat Trends Retired",
    description:
      "Removed the player leaderboard and stat trend charts so the site stays focused on the wiki, roster profiles, and events.",
    tag: "update",
    published_at: "2026-12-28T09:05:00.000Z",
  },
];
