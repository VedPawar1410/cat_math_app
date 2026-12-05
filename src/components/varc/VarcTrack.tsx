"use client";

import { useState } from "react";
import { vocabulary } from "@/content/varc/vocabulary";
import { wordToMeaningDrill } from "@/lib/engines/vocabEngine";
import type { VarcTab } from "@/lib/route";
import { TopBar } from "@/components/ui/TopBar";
import { DrillGame } from "@/components/coaching/DrillGame";

interface VarcTrackProps {
  tab: VarcTab;
  onTabChange: (tab: VarcTab) => void;
  onHome: () => void;
}

const TABS: { id: VarcTab; label: string }[] = [
  { id: "words", label: "Words" },
  { id: "test", label: "Test" },
];

function Tabs({ tab, onTabChange }: Pick<VarcTrackProps, "tab" | "onTabChange">) {
  return (
    <div role="group" aria-label="Vocabulary" className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-charcoal-light border border-soft-slate/60">
      {TABS.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-pressed={item.id === tab}
          onClick={() => onTabChange(item.id)}
          className={`min-h-10 rounded-lg text-sm font-semibold transition-colors ${
            item.id === tab ? "bg-neon-indigo text-white" : "text-text-secondary hover:text-text-primary"
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

function WordList() {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const shown = needle
    ? vocabulary.filter((entry) => entry.word.includes(needle) || entry.meaning.toLowerCase().includes(needle))
    : vocabulary;

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="space-y-2">
        <label htmlFor="word-search" className="block text-xs text-text-muted">
          {vocabulary.length} words, A to Z
        </label>
        <input
          id="word-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search a word or meaning"
          className="w-full min-h-11 px-3.5 rounded-xl border border-soft-slate/80 bg-charcoal-light text-text-primary placeholder:text-text-muted"
        />
      </div>

      {shown.length === 0 ? (
        <p className="glass-card rounded-2xl p-4 text-sm text-text-secondary">No word matches &ldquo;{query}&rdquo;.</p>
      ) : (
        <ul className="glass-card rounded-2xl divide-y divide-soft-slate/40">
          {shown.map((entry) => (
            <li key={entry.word} className="px-3.5 py-2.5">
              <span className="block font-semibold text-text-primary">{entry.word}</span>
              <span className="block text-sm text-text-secondary">{entry.meaning}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** My VARC words: a list to read, and a word-to-meaning self-test. */
export function VarcTrack({ tab, onTabChange, onHome }: VarcTrackProps) {
  const tabs = <Tabs tab={tab} onTabChange={onTabChange} />;

  if (tab === "test") {
    return (
      <DrillGame
        drill={wordToMeaningDrill}
        trickTitle="My VARC words"
        title="Vocabulary"
        backLabel="Home"
        onBack={onHome}
        toolbar={tabs}
      />
    );
  }

  return (
    <>
      <TopBar title="Vocabulary" backLabel="Home" onBack={onHome} />
      <div className="app-chrome w-full max-w-md mb-3">{tabs}</div>
      <WordList />
    </>
  );
}
