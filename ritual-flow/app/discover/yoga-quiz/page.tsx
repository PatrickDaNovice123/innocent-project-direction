import { notFound } from "next/navigation";
import { QuizWizard } from "@/components/quiz/QuizWizard";
import { PageHero } from "@/components/PageSections";
import { getQuiz } from "@/lib/content";

export default function YogaQuizPage() {
  const quiz = getQuiz("yoga-quiz");
  if (!quiz) notFound();
  return (
    <>
      <PageHero eyebrow="Yoga Quiz" title={quiz.title} description={quiz.description} />
      <section className="section-shell"><QuizWizard quiz={quiz} /></section>
    </>
  );
}
