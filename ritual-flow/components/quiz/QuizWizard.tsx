"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Quiz } from "@/lib/types/ritual";
import { Chip } from "@/components/ui/Chip";

const personaRoutes: Record<string, string> = {
  recoverer: "/library/recover",
  creator: "/library/creativity",
  grounded: "/library/anxiety-relief",
};

export function QuizWizard({ quiz }: { quiz: Quiz }) {
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const result = useMemo(() => {
    const totals: Record<string, number> = {};
    quiz.questions.forEach((question, index) => {
      const selected = question.options.find((option) => option.value === answers[index]);
      if (selected) totals[selected.persona] = (totals[selected.persona] ?? 0) + 1;
    });
    return Object.entries(totals).sort((a, b) => b[1] - a[1])[0]?.[0];
  }, [answers, quiz.questions]);

  return (
    <div className="rounded-[2rem] border border-forest/10 bg-white/80 p-6 ritual-card-shadow">
      <div className="space-y-8">
        {quiz.questions.map((question, index) => (
          <fieldset key={question.prompt}>
            <legend className="font-serif text-2xl text-forest">{index + 1}. {question.prompt}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {question.options.map((option) => (
                <Chip key={option.value} active={answers[index] === option.value} onClick={() => setAnswers({ ...answers, [index]: option.value })}>
                  {option.label}
                </Chip>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="mt-8 rounded-3xl bg-cream p-5">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">Your direction</p>
        <p className="mt-2 font-serif text-3xl capitalize text-forest">{result ? `The ${result}` : "Answer the prompts"}</p>
        <p className="mt-2 text-sm leading-6 text-forest/70">Your answers route you toward a ritual category and starter library.</p>
        {result && <Link className="mt-4 inline-flex rounded-full bg-forest px-5 py-3 text-sm font-semibold text-cream" href={personaRoutes[result]}>Explore your rituals</Link>}
      </div>
    </div>
  );
}
