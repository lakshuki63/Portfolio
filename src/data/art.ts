export type Artwork = {
  /** Path under /public. Images come from scripts/process-art.py (kept out of git). */
  src: string;
  title: string;
  medium: string;
  year?: string;
  width: number;
  height: number;
  /** Tiny WebP used as the loading blur and the ambient glow behind the frame. */
  blur: string;
};

export const artStatement =
  "Whether it's digital illustrations or traditional artwork, I enjoy creating things from scratch, the same mindset I bring to software development.";

// Titles and mediums are best guesses: edit freely.
export const artworks: Artwork[] = [
  {
    src: "/art/cosmic-eye.webp",
    title: "Cosmic Eye",
    medium: "Mixed media in sketchbook",
    width: 1338,
    height: 968,
    blur: "data:image/webp;base64,UklGRngAAABXRUJQVlA4IGwAAAAwAgCdASoQAAwAA4BaJbACsAYtpMPT3eBkAAD+wZ7gKIgiva4oGsjxvkKw6Q7glttc1lyDGvFjz0Nddm4C25r/3/QGLAiDdMdbHmxVs1V7oifiBdiUMZkQww8pcnqPLhi0kCIGJk8EdGK8wAA=",
  },
  {
    src: "/art/krishna-in-bloom.webp",
    title: "Krishna in Bloom",
    medium: "Acrylic on canvas", year: "2025",
    width: 963,
    height: 1076,
    blur: "data:image/webp;base64,UklGRqAAAABXRUJQVlA4IJQAAABQAwCdASoOABAAA4BaJagCdH8G6AuwDeTSIkMXgsjCQAK7wADhWzROo2VRhDsZZyQZoi6SPjqBf+FMwFEaZCUZCY885A2dIgTlMYtPY4Jk33FTln7kKMZN2NFBzr1yDv28fyqTqKugaZAaPqB/5ZSflVrDVNlHeXu6eyUnDloHo80AGtcXxCPUZb1E9CgO//UmQAAA",
  },
  {
    src: "/art/golden-fury.webp",
    title: "Golden Fury",
    medium: "Acrylic on paper",
    width: 926,
    height: 1347,
    blur: "data:image/webp;base64,UklGRogAAABXRUJQVlA4IHwAAACQAgCdASoLABAAA4BaJbACdDiKxyeH2SBzoVcsAAD+ih6SXGrSexg/tescvad5iXbhbZG2eQIKLjmNDqB1Y0oicbKhHpYAUrIfVa+1BsW6Dlz0dZJ0GnNHtmLM4X82cnqLroPRp7ljGZVeGyU+4l2w+QFP2ra7fkPqDgAA",
  },
  {
    src: "/art/sunset-tide.webp",
    title: "Sunset Tide",
    medium: "Acrylic on canvas board", year: "2025",
    width: 422,
    height: 590,
    blur: "data:image/webp;base64,UklGRngAAABXRUJQVlA4IGwAAABwAgCdASoLABAAA4BaJbACdEf/ggcj8YcSK4AAAP6ZckTkly8PacYISmcNVzHAPAGF5lzridwDq/52eFJRpuYERjanNwnKYpPdwsdwlnjXLNoL5emFVHMUmR9kMa+dN0zEX/hDv423/CSoAAA=",
  },
  {
    src: "/art/radha-krishna.webp",
    title: "Moonlit Radha & Krishna",
    medium: "Acrylic in sketchbook",
    width: 688,
    height: 982,
    blur: "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAACwAgCdASoLABAAA4BaJbACdDiM94zBnR/a0c3RvwgAzgvKq0M93ANJpm5MeZbcG7uEKjiogMkAyOJXJJBRIte7nUF2O7X8KO8+qQ5SJmtA2XmxCsXbv3fsXhqv050QA6tmybONtPtooOs/uZtbvt+sKtalr8Vmc+AAAA==",
  },
  {
    src: "/art/iris.webp",
    title: "Iris",
    medium: "Colour pencil & ink on paper", year: "2023",
    width: 1066,
    height: 734,
    blur: "data:image/webp;base64,UklGRn4AAABXRUJQVlA4IHIAAADwAQCdASoQAAsAA4BaJZgCdAYsYputCeAA/rgN4bKef2nKXzGLOho/5QGDf/XgxL4hjwWjnPnnyEL7qc7RgQcG4tk1VRW/RUh8N8bZOHIDQ3Y/kUgB6Cz/DGTTr8Bmh9gFY/u4RH1U19zq233y3wr/6AA=",
  },
  {
    src: "/art/navi-study.webp",
    title: "Na'vi Study",
    medium: "Acrylic on paper",
    width: 681,
    height: 1079,
    blur: "data:image/webp;base64,UklGRn4AAABXRUJQVlA4IHIAAAAQAgCdASoKABAAA4BaJbACdAEfg7rcvOmAAP6lckxMx61R51ryExAzznh6SOOuKb+xLtBg05A6pOcE9CBtfAUQGj0+zWpDhUCdBWmtw28TGpJewePU0c7YMGPMpec4Xashzqb4k37GXi6XP2N0CWRRwAA=",
  },
  {
    src: "/art/mother-and-calf.webp",
    title: "Mother & Calf",
    medium: "Acrylic on canvas", year: "2024",
    width: 866,
    height: 914,
    blur: "data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAAAwAgCdASoPABAAA4BaJbACdAEVwgM9xpSloAD+4I+vzfiShy7DpdgB2X6ePHbmq6YPf3kJyknLGU9vb86FCG1qc8Oyywik8WJxbw+WfVPRjNaMEn5ERyJkfttpiMIDSu5XODGv2rQB2aLqjpH2/Ye1P8BAAAAA",
  },
  {
    src: "/art/gopala.webp",
    title: "Gopala",
    medium: "Watercolour on paper",
    width: 664,
    height: 960,
    blur: "data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAAAwAgCdASoLABAAA4BaJbACdADhk6c9TnERgAD+8iuzPhqoMPUtEZ8DuF1v8ih0dqvK0djr6fAiZvnutbUNdsPa3yW4XAtkpPi6Qxz2SkOgpatb5mb3y+s8SmjiJCs21/v5dbFvKvgAAA==",
  },
];
