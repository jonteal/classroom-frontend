import { Subject } from "../types";

export const mockSubjects: Subject[] = [
  {
    id: 1,
    code: "CS101",
    name: "Introduction to Computer Science",
    department: "Computer Science",
    description:
      "Fundamental concepts of computer science, including algorithms, data structures, and basic programming.",
    createdAt: "2024-09-01T08:00:00.000Z",
  },
  {
    id: 2,
    code: "MATH201",
    name: "Calculus II",
    department: "Mathematics",
    description:
      "Continuation of Calculus I: techniques of integration, sequences and series, and parametric equations.",
    createdAt: "2024-09-02T08:00:00.000Z",
  },
  {
    id: 3,
    code: "HIST150",
    name: "World History: Early Civilizations",
    department: "History",
    description:
      "Survey of early human civilizations, their cultures, institutions, and interactions across regions.",
    createdAt: "2024-09-03T08:00:00.000Z",
  },
];

export default mockSubjects;
