/**
 * Words I've learned in my VARC classes, with the meaning as written in my notes.
 * Adding a word: one line in `vocabulary` below. Keep them A to Z.
 */

export type VocabSource = "Intro to VA class, 15 Nov" | "VA handout practice, 20 Nov" | "Nouns and Articles practice, 23 Nov";

export interface VocabWord {
  word: string;
  meaning: string;
  /** Where I learned it. */
  source: VocabSource;
  /**
   * Words that mean the same thing share a group, so the test never offers
   * one's meaning as a wrong answer for the other (proclivity and penchant).
   */
  group?: string;
}

const CLASS: VocabSource = "Intro to VA class, 15 Nov";
const NATURAL = "a natural quality, not \"native\" (a dancer's inborn talent)";

export const vocabulary: VocabWord[] = [
  { word: "amiability", meaning: "friendliness", source: CLASS },
  { word: "bank on someone", meaning: "trust someone blindly", source: CLASS },
  { word: "bucolic", meaning: "relating to the countryside, rural", source: CLASS, group: "countryside" },
  { word: "cloistered", meaning: "secluded, isolated", source: CLASS },
  { word: "coagulate", meaning: "change from a fluid into a thickened solid mass", source: CLASS },
  { word: "cultivated", meaning: "refined", source: CLASS, group: "refined" },
  { word: "defray", meaning: "to cover or provide money (defray the expenses)", source: CLASS },
  { word: "despondency", meaning: "extreme sadness", source: CLASS },
  { word: "docile", meaning: "easily controlled, submissive", source: CLASS },
  { word: "exhilaration", meaning: "extreme happiness", source: CLASS },
  { word: "hostility", meaning: "hatred, enmity", source: CLASS },
  { word: "inanity", meaning: "silliness", source: CLASS },
  { word: "inborn", meaning: NATURAL, source: CLASS, group: "natural" },
  { word: "indigenous", meaning: "native, local", source: CLASS },
  { word: "inherent", meaning: NATURAL, source: CLASS, group: "natural" },
  { word: "intrinsic", meaning: NATURAL, source: CLASS, group: "natural" },
  { word: "laconic", meaning: "using very few words; naturally brief, may seem unfriendly", source: CLASS, group: "few words" },
  { word: "laissez-faire", meaning: "a policy of non-interference: no control at all (French)", source: CLASS },
  { word: "lethal", meaning: "describes something that kills", source: "VA handout practice, 20 Nov" },
  { word: "obfuscation", meaning: "complexity, confusion; the opposite of clarity", source: CLASS },
  { word: "passive", meaning: "inactive, not resisting; the opposite of active", source: CLASS },
  { word: "penchant", meaning: "a special liking or fondness", source: CLASS, group: "liking" },
  { word: "polysemous", meaning: "having more than one meaning (bank, point)", source: CLASS },
  {
    word: "precipitate",
    meaning: "(1) bring water from the atmosphere to the earth (2) a solid deposit that settles at the end (3) ignite or speed up",
    source: CLASS,
  },
  { word: "proclivity", meaning: "a special liking or fondness", source: CLASS, group: "liking" },
  { word: "prolix", meaning: "using far too many words", source: CLASS },
  { word: "pull yourself up by the bootstraps", meaning: "improve your position by your own efforts", source: CLASS },
  { word: "retard", meaning: "to slow things down", source: CLASS },
  { word: "rustic", meaning: "relating to the countryside, rural", source: CLASS, group: "countryside" },
  { word: "sagacity", meaning: "wisdom", source: CLASS },
  { word: "succinct", meaning: "using few words", source: CLASS, group: "few words" },
  { word: "take pains", meaning: "take care, make an effort", source: "Nouns and Articles practice, 23 Nov" },
  { word: "the uninitiated", meaning: "people without special knowledge", source: "Nouns and Articles practice, 23 Nov" },
  { word: "unstirred", meaning: "unmoved", source: CLASS },
  { word: "urbane", meaning: "polished", source: CLASS, group: "refined" },
  { word: "voluble", meaning: "very talkative, a chatterbox", source: CLASS },
];
