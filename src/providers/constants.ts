import { Subject } from "@/types";

export const API_URL = "https://api.fake-rest.refine.dev";

export const MOCK_SUBJECT: Subject[] = [
  {
    id: 1,
    code: "CS101",
    name: "Intro to Programming",
    department: "Computer Science",
    description:
      "Learn the basics of programming using modern languages and tools.",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    code: "MATH201",
    name: "Calculus II",
    department: "Mathematics",
    description:
      "Advanced topics in calculus, including integration techniques and sequences.",
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    code: "PHYS301",
    name: "Quantum Mechanics",
    department: "Physics",
    description:
      "An introduction to the fundamentals of quantum theory and its applications.",
    createdAt: new Date().toISOString(),
  },
];
