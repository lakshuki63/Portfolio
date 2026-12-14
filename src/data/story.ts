/**
 * Scroll story under the hero: one particle cloud morphs through these
 * formations. Index 0 is the hero itself (no caption, the hero text shows).
 */
export type StoryShape = "flower" | "stars" | "network" | "globe" | "brush";

export type StoryStage = {
  shape: StoryShape;
  label?: string;
  line?: string;
  /** share of particles tinted with --accent at this stage (0..1) */
  red: number;
  /** share of particles tinted with --accent-2 at this stage (0..1) */
  blue: number;
};

export const storyStages: StoryStage[] = [
  { shape: "flower", red: 0, blue: 0 },
  {
    shape: "stars",
    label: "01 · curiosity",
    line: "I teach machines to see, predict and reason.",
    red: 0.06,
    blue: 0.08,
  },
  {
    shape: "network",
    label: "02 · ai / ml",
    line: "Neural nets, LLMs, RAG: from paper to product.",
    red: 0.1,
    blue: 0.3,
  },
  {
    shape: "globe",
    label: "03 · systems",
    line: "From solar storms to city streets, I build systems that ship.",
    red: 0.22,
    blue: 0.1,
  },
  {
    shape: "brush",
    label: "04 · art",
    line: "…and when the code compiles, I paint.",
    red: 0.78,
    blue: 0.02,
  },
];
