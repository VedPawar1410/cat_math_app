import { describe, expect, it } from "vitest";
import { vocabulary } from "@/content/varc/vocabulary";
import { createShuffleDraw } from "../engines/drillTypes";
import { wordToMeaningDrill, wordToMeaningQuestion } from "../engines/vocabEngine";

// Checked by looking each word up in the list, not with the engine's own helper
const entryFor = (word: string) => vocabulary.find((entry) => entry.word === word)!;
const sameGroup = (a: string, b: string) => {
  const x = entryFor(a);
  return vocabulary.some((y) => y.meaning === b && y !== x && x.group !== undefined && y.group === x.group);
};

describe("word to meaning", () => {
  it.each(vocabulary.map((entry) => entry.word))("%s: 4 different options, one right, none from its group", (word) => {
    for (let i = 0; i < 20; i++) {
      const question = wordToMeaningQuestion(entryFor(word));
      const choices = question.choices!;
      expect(choices).toHaveLength(4);
      expect(new Set(choices).size).toBe(4);
      expect(question.answer).toBe(entryFor(word).meaning);
      expect(choices.filter((choice) => question.grade(choice).correct)).toEqual([question.answer]);
      for (const choice of choices) {
        if (choice !== question.answer) expect(sameGroup(word, choice), `${word}: ${choice}`).toBe(false);
      }
    }
  });

  it("never offers penchant's meaning as a wrong answer for proclivity", () => {
    for (let i = 0; i < 200; i++) {
      const question = wordToMeaningQuestion(entryFor("proclivity"));
      expect(question.choices!.filter((choice) => choice === "a special liking or fondness")).toHaveLength(1);
    }
  });

  it("puts the right answer in every position over many questions", () => {
    const positions = new Set<number>();
    for (let i = 0; i < 200; i++) {
      const question = wordToMeaningQuestion(entryFor("sagacity"));
      positions.add(question.choices!.indexOf("wisdom"));
    }
    expect([...positions].sort()).toEqual([0, 1, 2, 3]);
  });

  it("asks every word once in a round before any repeats", () => {
    const draw = createShuffleDraw();
    const asked = vocabulary.map(() => wordToMeaningDrill.generate(1, draw).display);
    expect([...asked].sort()).toEqual(vocabulary.map((entry) => entry.word).sort());
  });
});
