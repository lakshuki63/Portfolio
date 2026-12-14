export type SkillGroup = { group: string; skills: string[] };

export const skillGroups: SkillGroup[] = [
  { group: "Languages", skills: ["Python", "C++", "C", "Java", "JavaScript", "TypeScript", "HTML", "CSS", "SQL"] },
  { group: "AI / ML", skills: ["PyTorch", "TensorFlow", "scikit-learn", "XGBoost", "Pandas", "NumPy", "CNNs", "Transformers", "YOLO", "ONNX"] },
  { group: "LLMs & GenAI", skills: ["LangChain", "Hugging Face", "RAG", "Gemini API", "MCP", "LLMOps", "Structured output"] },
  { group: "RL & Optimisation", skills: ["Multi-armed bandits", "MARL", "Metaheuristics"] },
  { group: "Full-stack", skills: ["React", "Next.js", "FastAPI", "Flask", "Node.js", "Express", "Tailwind CSS", "Firebase"] },
  { group: "Databases", skills: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "Prisma", "Redis"] },
  { group: "DevOps & Tools", skills: ["Docker", "Git", "GitHub Actions", "Vercel", "Datadog", "Linux", "VS Code", "Figma"] },
];

/** Short icon row under the About section (keys map to react-icons in the UI). */
export const coreStack = [
  "Python",
  "PyTorch",
  "TensorFlow",
  "React",
  "Next.js",
  "FastAPI",
  "Docker",
  "PostgreSQL",
  "C++",
  "Linux",
] as const;
