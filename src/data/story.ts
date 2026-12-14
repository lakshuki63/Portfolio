/**
 * Scroll story under the hero: one particle cloud morphs through these
 * formations. Index 0 is the hero itself (no caption, the hero text shows).
 */
export type StoryShape = "flower" | "stars" | "network" | "globe" | "guitar";

export type StoryStage = {
  shape: StoryShape;
  label?: string;
  line?: string;
  /** optional smaller second line under the main one */
  note?: string;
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
    line: "I'm learning how machines see, predict and reason, one small experiment at a time.",
    red: 0.06,
    blue: 0.08,
  },
  {
    shape: "network",
    label: "02 · ai / ml",
    line: "I read the papers, break the models, and try to understand why they work.",
    red: 0.1,
    blue: 0.3,
  },
  {
    shape: "globe",
    label: "03 · systems",
    line: "I like problems with real people behind them: power grids, city traffic, space weather.",
    red: 0.22,
    blue: 0.1,
  },
  {
    shape: "guitar",
    label: "04 · music",
    line: "I play guitar, too.",
    // "TarTal" in the note becomes a link to the project (see ParticleStory)
    note: "Online tabs rarely fit my hands, or the Indian songs I love. So I'm building TarTal: it listens to a song and arranges tabs for your hand span, your guitar and your level. It's still a work in progress, and I'm learning as I go.",
    red: 0.35,
    blue: 0.06,
  },
];
