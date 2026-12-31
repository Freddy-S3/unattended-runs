export const READING_PATHS = [
  {
    id: "start-here",
    title: "AI for software engineers",
    description: "Start with a two-minute change to how you talk to an AI agent. Then learn how to give it useful work, review the result, and build a workflow you can trust.",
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
    description: "How I make time to learn alongside a full-time job, and what teaching myself Japanese taught me about sticking with a new skill.",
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
