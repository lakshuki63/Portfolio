export type Artwork = {
  /** Path under /public, e.g. "/art/spiderman.webp". null = placeholder tile. */
  src: string | null;
  title: string;
  medium: string;
  year?: string;
  width: number;
  height: number;
  /** Placeholder tint used until the real file exists. */
  tint?: string;
};

export const artStatement =
  "Whether it's digital illustrations or traditional artwork, I enjoy creating things from scratch, the same mindset I bring to software development.";

// TODO(PROFILE §6): add 12–20 pieces to public/art/ and fill title/medium/year.
// Phase 5's script regenerates this list from the files.
export const artworks: Artwork[] = [
  { src: null, title: "Spider-Man", medium: "TODO", width: 4, height: 5, tint: "#e63946" },
  { src: null, title: "Untitled 01", medium: "TODO", width: 4, height: 3, tint: "#58a6ff" },
  { src: null, title: "Untitled 02", medium: "TODO", width: 3, height: 4, tint: "#a7a8ac" },
  { src: null, title: "Untitled 03", medium: "TODO", width: 1, height: 1, tint: "#e63946" },
  { src: null, title: "Untitled 04", medium: "TODO", width: 3, height: 4, tint: "#7c7c80" },
  { src: null, title: "Untitled 05", medium: "TODO", width: 4, height: 3, tint: "#58a6ff" },
  { src: null, title: "Untitled 06", medium: "TODO", width: 4, height: 5, tint: "#e63946" },
  { src: null, title: "Untitled 07", medium: "TODO", width: 1, height: 1, tint: "#a7a8ac" },
];
