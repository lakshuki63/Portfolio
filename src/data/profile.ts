export type SocialLink = {
  label: string;
  href: string;
  handle: string;
};

export const profile = {
  name: "Lakshuki Hatwar",
  firstName: "Lakshuki",
  lastName: "Hatwar",
  initials: "LH",
  artistName: "Anamika",
  tagline: "AI & ML Engineer · Artist · Builder",
  education: {
    degree: "B.Tech, Computer Science & Engineering (AI & ML)",
    short: "B.Tech CSE (AI & ML)",
    institute: "IIIT Nagpur",
    instituteFull: "Indian Institute of Information Technology, Nagpur",
    // TODO(PROFILE §7): graduation year, CGPA (optional)
    graduation: null as string | null,
  },
  location: "Nagpur, Maharashtra, India",
  status: "Student, open to internships and collaborations",
  shortBio:
    "B.Tech CSE (AI & ML) student at IIIT Nagpur who builds AI-powered applications, from computer vision and LLM systems to full-stack products, and paints when not coding.",
  longBio: [
    "I'm pursuing my B.Tech in Computer Science and Engineering (AI & ML) at IIIT Nagpur. I enjoy building projects that combine artificial intelligence with practical software engineering: machine learning, deep learning, large language models, and full-stack AI applications.",
    "Outside coding, I spend a lot of time drawing and painting. Art has taught me patience, observation and attention to detail, and those qualities shape how I approach software development too.",
  ],
  rotatingLines: [
    "B.Tech CSE (AI & ML) Student at IIIT Nagpur",
    "Aspiring AI & Machine Learning Engineer",
    "Building AI-Powered Applications",
    "Computer Vision | LLMs | Full-Stack Development",
    "Artist | Developer | Lifelong Learner",
  ],
  email: "lakshukihatwar@gmail.com",
  socials: {
    github: {
      label: "GitHub",
      href: "https://github.com/lakshuki63",
      handle: "lakshuki63",
    },
    linkedin: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/lakshuki-hatwar-a80090324",
      handle: "lakshuki-hatwar",
    },
    instagram: {
      label: "Instagram",
      href: "https://www.instagram.com/anamikaaa_art",
      handle: "@anamikaaa_art",
    },
  } satisfies Record<string, SocialLink>,
  repo: "https://github.com/lakshuki63/Portfolio",
};

export const currentlyLearning = [
  "Large Language Models (LLMs)",
  "Retrieval-Augmented Generation (RAG)",
  "MLOps",
  "AI System Design",
];

export const achievements = [
  // TODO(PROFILE §7): round reached / result, internships, certifications
  "Smart India Hackathon (SIH): AI-Driven LCA tool for metallurgy and mining",
  "WeMakeDevs Winter Hacks 2026: Kohra Alert, fog alerts for North Indian highways",
];
