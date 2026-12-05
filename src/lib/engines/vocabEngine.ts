import { vocabulary, type VocabWord } from "@/content/varc/vocabulary";
import { randomDraw, type DrillDefinition, type DrillQuestion, type Draw } from "./drillTypes";

const CHOICES = 4;

function shuffle<T>(items: T[], random: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Wrong answers: meanings of words outside the target's group, each meaning once. */
export function wrongMeanings(target: VocabWord, words: readonly VocabWord[]): string[] {
  const meanings = words
    .filter((entry) => entry.meaning !== target.meaning && (!target.group || entry.group !== target.group))
    .map((entry) => entry.meaning);
  return [...new Set(meanings)];
}

export function wordToMeaningQuestion(
  target: VocabWord,
  words: readonly VocabWord[] = vocabulary,
  random: () => number = Math.random
): DrillQuestion {
  const wrong = shuffle(wrongMeanings(target, words), random).slice(0, CHOICES - 1);
  const choices = shuffle([target.meaning, ...wrong], random);

  return {
    display: target.word,
    spoken: `${target.word}. Pick the meaning.`,
    answerKind: "choice",
    choices,
    answer: target.meaning,
    grade: (input) => ({ correct: input === target.meaning }),
    explanation: `${target.word}: ${target.meaning}`,
    facts: { word: target.word },
  };
}

export const wordToMeaningDrill: DrillDefinition = {
  id: "word-to-meaning",
  title: "Word → meaning",
  levels: [{ level: 1, label: `All ${vocabulary.length} words, each once before any repeats` }],
  generate: (_level: number, draw: Draw = randomDraw) => wordToMeaningQuestion(draw(vocabulary, "vocabulary")),
};
