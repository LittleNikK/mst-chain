import type { Metadata } from "next";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { getPosts } from "./_lib/cms";
import { topicCounts } from "./_lib/format";
import { BlogHero } from "./_components/BlogHero";
import { BlogExplorer } from "./_components/BlogExplorer";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Blog — Insights and Updates",
  description:
    "Network upgrades, engineering deep-dives, ecosystem news, and plain-language blockchain guides from the team building MST Blockchain.",
};

export default async function BlogsPage() {
  const posts = await getPosts();
  const topics = topicCounts(posts);

  // Lead = newest featured post (or newest post); picks = next featured posts, topped up with recent ones.
  const featured = posts.filter((p) => p.featured);
  const lead = featured[0] ?? posts[0] ?? null;
  const picks = [...featured, ...posts]
    .filter((p, i, arr) => p.slug !== lead?.slug && arr.findIndex((x) => x.slug === p.slug) === i)
    .slice(0, 5);

  const stats = [
    { label: "Articles", value: posts.length },
    { label: "Topics", value: topics.length },
    { label: "Contributors", value: new Set(posts.map((p) => p.author.name)).size },
  ];

  return (
    <main className="flex-1 overflow-x-clip pt-[68px] sm:pt-[72px] bg-[#FFFFFF] dark:bg-[#000000] text-[#131314] dark:text-[#F5F5F5]">
      <BlogHero lead={lead} picks={picks} stats={stats} />
      <BlogExplorer posts={posts} topics={topics} />
      <NewsletterSection />
    </main>
  );
}
