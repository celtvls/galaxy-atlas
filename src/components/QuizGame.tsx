"use client";

import { useMemo, useState } from "react";
import type { QuizQuestion } from "@/types/space";

interface QuizGameProps {
  questions: QuizQuestion[];
}

export function QuizGame({ questions }: QuizGameProps) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [answeredIds, setAnsweredIds] = useState<string[]>([]);

  const question = questions[index];
  const isComplete = index >= questions.length;

  const progress = useMemo(() => Math.round((Math.min(index, questions.length) / questions.length) * 100), [
    index,
    questions.length
  ]);

  function answer(option: string) {
    if (!question || selected) {
      return;
    }

    setSelected(option);
    setAnsweredIds((ids) => [...ids, question.id]);
    if (option === question.answer) {
      setScore((value) => value + 1);
    }
  }

  function next() {
    setSelected(null);
    setIndex((value) => value + 1);
  }

  function restart() {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setAnsweredIds([]);
  }

  if (isComplete) {
    return (
      <section className="cosmic-panel rounded-lg p-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200">Mission complete</p>
        <h2 className="mt-4 text-3xl font-semibold text-white">
          {score} / {questions.length}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-400">
          You answered {answeredIds.length} questions and completed the Galaxy Atlas quiz.
        </p>
        <button
          type="button"
          onClick={restart}
          className="focus-ring mt-6 rounded-lg border border-cyan-300/45 bg-cyan-300/12 px-5 py-3 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-300/18"
        >
          Restart quiz
        </button>
      </section>
    );
  }

  return (
    <section className="cosmic-panel rounded-lg p-5 sm:p-8">
      <div className="mb-6">
        <div className="flex items-center justify-between gap-4 text-sm text-slate-400">
          <span>
            Question {index + 1} of {questions.length}
          </span>
          <span>{progress}% complete</span>
        </div>
        <div className="mt-3 h-2 rounded-full bg-white/10">
          <div className="h-2 rounded-full bg-cyan-300 transition-all" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <h2 className="text-2xl font-semibold text-white">{question.question}</h2>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {question.options.map((option) => {
          const isAnswer = option === question.answer;
          const isSelected = option === selected;
          const stateClass = selected
            ? isAnswer
              ? "border-emerald-300/55 bg-emerald-300/12 text-emerald-100"
              : isSelected
                ? "border-rose-300/55 bg-rose-300/12 text-rose-100"
                : "border-white/10 bg-white/[0.03] text-slate-400"
            : "border-white/12 bg-white/[0.04] text-slate-200 hover:border-cyan-300/40 hover:text-white";

          return (
            <button
              type="button"
              key={option}
              onClick={() => answer(option)}
              disabled={Boolean(selected)}
              className={`focus-ring rounded-lg border px-4 py-4 text-left text-sm font-medium transition ${stateClass}`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {selected ? (
        <div className="mt-6 rounded-lg border border-white/10 bg-white/[0.04] p-4">
          <p className="text-sm font-semibold text-white">
            {selected === question.answer ? "Correct answer" : `Correct answer: ${question.answer}`}
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-400">{question.explanation}</p>
          <button
            type="button"
            onClick={next}
            className="focus-ring mt-4 rounded-lg border border-cyan-300/45 bg-cyan-300/12 px-5 py-3 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-300/18"
          >
            {index === questions.length - 1 ? "Show result" : "Next question"}
          </button>
        </div>
      ) : null}
    </section>
  );
}
