import { describe, expect, it } from "vitest";
import { vocabulary } from "../varc/vocabulary";

describe("my vocabulary list", () => {
  it("is A to Z with no word listed twice", () => {
    const words = vocabulary.map((entry) => entry.word);
    expect(words).toEqual([...words].sort((a, b) => a.localeCompare(b)));
    expect(new Set(words).size).toBe(words.length);
  });

  it("has a meaning and a source for every word", () => {
    for (const entry of vocabulary) {
      expect(entry.meaning.trim(), entry.word).not.toBe("");
      expect(entry.source, entry.word).toMatch(/\d+ Nov$/);
    }
  });

  it("only lets two words share a meaning when they are in the same group", () => {
    // Otherwise the test could show two right answers for one word
    for (const a of vocabulary) {
      for (const b of vocabulary) {
        if (a !== b && a.meaning === b.meaning) expect(a.group, `${a.word} / ${b.word}`).toBeDefined();
        if (a !== b && a.meaning === b.meaning) expect(a.group).toBe(b.group);
      }
    }
  });

  it("has at least two words in every group", () => {
    const counts = new Map<string, number>();
    for (const { group } of vocabulary) if (group) counts.set(group, (counts.get(group) ?? 0) + 1);
    for (const [group, count] of counts) expect(count, group).toBeGreaterThanOrEqual(2);
  });

  it("holds the words from my notes, with the notes' meanings", () => {
    const meaningOf = (word: string) => vocabulary.find((entry) => entry.word === word)?.meaning;
    expect(meaningOf("laconic")).toMatch(/very few words/);
    expect(meaningOf("voluble")).toMatch(/talkative/);
    expect(meaningOf("sagacity")).toBe("wisdom");
    expect(meaningOf("precipitate")).toMatch(/speed up/);
    expect(vocabulary.length).toBeGreaterThanOrEqual(30);
  });
});
