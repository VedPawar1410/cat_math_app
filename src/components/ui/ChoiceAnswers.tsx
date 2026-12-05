interface ChoiceAnswersProps {
  choices: string[];
  /** The right option, shown in green once answered. */
  answer: string;
  /** The option picked, or null before answering. */
  picked: string | null;
  onPick: (index: number) => void;
}

/**
 * Tap-to-pick answers for text questions (keys 1-4 pick too). After a pick the
 * right option turns green, a wrong pick turns red and the rest fade.
 */
export function ChoiceAnswers({ choices, answer, picked, onPick }: ChoiceAnswersProps) {
  const answered = picked !== null;

  return (
    <div className="grid gap-2.5">
      {choices.map((choice, index) => {
        const isAnswer = answered && choice === answer;
        const isWrongPick = answered && choice === picked && choice !== answer;
        const style = isAnswer
          ? "border-success bg-success/10 text-success"
          : isWrongPick
            ? "border-error bg-error/10 text-error"
            : answered
              ? "border-soft-slate/60 bg-charcoal-light text-text-secondary opacity-60"
              : "border-soft-slate/60 bg-charcoal-light text-text-primary hover:border-neon-indigo/60";
        return (
          <button
            key={choice}
            type="button"
            onClick={() => onPick(index)}
            disabled={answered}
            className={`flex items-center gap-3 w-full min-h-[3.25rem] px-3.5 py-2 rounded-xl border-2 text-left text-[15px] leading-snug transition-colors ${style}`}
          >
            <span className="flex items-center justify-center w-6 h-6 shrink-0 rounded-md bg-charcoal-medium font-mono text-xs text-text-secondary">
              {index + 1}
            </span>
            <span>{choice}</span>
          </button>
        );
      })}
    </div>
  );
}
