import { describe, expect, test } from "bun:test";
import { articleText, biographyTarget, revisionDescription, wikiUrl, rosterWikiTitle, preserveSeasonThree } from "./content.ts";
describe("wiki refresh safeguards", () => {
  test("biographies only update an existing matching player", () => {
    const roster = [{id: "1", username: "parrotx2", display_name: "Parrot"}];
    expect(biographyTarget("ParrotX2", roster)?.id).toBe("1");
    expect(biographyTarget("Other SMP player", roster)).toBeUndefined();
  });
  test("known Minecraft aliases resolve to existing roster members only", () => {
    const roster = [{id: "w", username: "wemmbumc", display_name: "WemmbuMC"}, {id: "f", username: "flamefragsmc", display_name: "FlameFragsMC"}, {id: "a", username: "ashswag", display_name: "AshSwag"}];
    expect(roster.map(rosterWikiTitle)).toEqual(["Wemmbu", "FlameFrags", "ashswagg"]);
    expect(biographyTarget("Wemmbu", roster)?.id).toBe("w");
    expect(biographyTarget("FlameFrags", roster)?.id).toBe("f");
    expect(biographyTarget("ashswagg", roster)?.id).toBe("a");
    expect(biographyTarget("WemmbuFan", roster)).toBeUndefined();
  });
  test("AI cannot invent a season subtitle or change its date", () => {
    const current = {currentSeason: "Season 3", seasonTitle: "Season 3", seasonSubtitle: "SEASON 3 NOW LIVE", seasonDescription: "Current description", headerDescription: "Introduction", seasonStatus: "Live" as const, seasonDate: "2026-12-16"};
    const result = preserveSeasonThree({...current, seasonTitle: "Season 2", seasonSubtitle: "Season 3: Made-up title", seasonDescription: "Season 2 returns", seasonDate: "2027-01-01"}, current);
    expect(result.seasonTitle).toBe("Season 3");
    expect(result.seasonSubtitle).toBe("SEASON 3 NOW LIVE");
    expect(result.seasonDescription).toBe(current.seasonDescription);
    expect(result.seasonDate).toBe(current.seasonDate);
  });
  test("wiki source paths cannot change the provider host", () => {
    expect(new URL(wikiUrl("https://evil.test/?x=1")).hostname).toBe("unstable-universe-mc.fandom.com");
  });
  test("revision dates are never presented as story event dates", () => {
    expect(revisionDescription("Verified summary", "https://wiki.test")).toContain("not the date of the story event");
  });
  test("article extraction removes script and infobox text", () => {
    const text = "This is a verified article paragraph long enough to include meaningful details about the Unstable Universe story.";
    expect(articleText(`<script><p>${text}bad</p></script><aside><p>${text}hidden</p></aside><p>${text}</p>`)).toBe(text);
  });
});
