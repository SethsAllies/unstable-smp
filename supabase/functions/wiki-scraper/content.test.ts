import { describe, expect, test } from "bun:test";
import { articleText, biographyTarget, revisionDescription, wikiUrl } from "./content";
describe("wiki refresh safeguards", () => {
  test("biographies only update an existing matching player", () => {
    const roster = [{id: "1", username: "parrotx2", display_name: "Parrot"}];
    expect(biographyTarget("ParrotX2", roster)?.id).toBe("1");
    expect(biographyTarget("Other SMP player", roster)).toBeUndefined();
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
