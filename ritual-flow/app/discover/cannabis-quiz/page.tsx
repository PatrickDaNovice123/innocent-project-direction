import { notFound } from "next/navigation";
import { QuizWizard } from "@/components/quiz/QuizWizard";
import { PageHero } from "@/components/PageSections";
import { getQuiz } from "@/lib/content";

export default function CannabisQuizPage() {
  const quiz = getQuiz("cannabis-quiz");
  if (!quiz) notFound();
  return (
    <>
      <PageHero eyebrow="Cannabis Quiz" title={quiz.title} description={quiz.description} />
      <section className="section-shell"><QuizWizard quiz={quiz} /></section>
    </>
  );
}
