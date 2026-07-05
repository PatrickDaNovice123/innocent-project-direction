import { communityPosts } from "@/content/data";
import { PageHero } from "@/components/PageSections";

export default function CommunityPage() {
  return (
    <>
      <PageHero eyebrow="Community" title="A place to share rituals and journal reflections." description="The first version previews community posts. With Supabase configured, these can become authenticated ritual shares, comments, and saved reflections." />
      <section className="section-shell grid gap-5 md:grid-cols-3">
        {communityPosts.map((post) => (
          <article key={post.title} className="rounded-[2rem] border border-forest/10 bg-white/80 p-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-clay">{post.author}</p>
            <h2 className="mt-2 font-serif text-3xl text-forest">{post.title}</h2>
            <p className="mt-3 text-sm leading-6 text-forest/70">{post.body}</p>
          </article>
        ))}
      </section>
    </>
  );
}
