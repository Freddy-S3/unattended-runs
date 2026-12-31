export const READING_PATHS = [
  {
    id: "start-here",
    title: "AI for software engineers",
    description: "Dictate a coding request, choose an operating mode, design reusable skills, run agents unattended, and evaluate new tools.",
    slugs: [
      "voice-to-text-for-ai-coding",
      "pick-your-posture-before-the-prompt",
      "composable-skills-over-one-giant-prompt",
      "running-agents-unattended-overnight",
      "staying-current-is-a-practice-not-an-event",
    ],
  },
  {
    id: "learning-on-the-side",
    title: "Learning on the side",
    description: "Make time alongside a full-time job, follow a Japanese study sequence, and build a repeatable self-study routine.",
    slugs: [
      "how-i-make-time-to-learn",
      "how-i-taught-myself-japanese",
      "the-method-was-never-about-the-language",
      "the-highest-leverage-productivity-change-was-a-data-plan",
    ],
  },
];

export function getReadingPaths<T extends { slug: string }>(posts: readonly T[]) {
  const bySlug = new Map(posts.map((post) => [post.slug, post]));
  return READING_PATHS.map(({ slugs, ...path }) => ({
    ...path,
    posts: slugs.flatMap((slug) => {
      const post = bySlug.get(slug);
      return post ? [post] : [];
    }),
  })).filter((path) => path.posts.length > 0);
}
