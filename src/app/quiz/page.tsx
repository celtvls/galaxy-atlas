import type { Metadata } from "next";
import { QuizGame } from "@/components/QuizGame";
import { quizQuestions } from "@/data/quiz";

export const metadata: Metadata = {
  title: "Quiz"
};

export default function QuizPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-violet-200">Knowledge check</p>
        <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">Atlas Quiz</h1>
        <p className="mt-4 text-base leading-7 text-slate-400">
          Answer short questions based on the local Galaxy Atlas catalog and see the correct answer after every choice.
        </p>
      </div>
      <QuizGame questions={quizQuestions} />
    </div>
  );
}
