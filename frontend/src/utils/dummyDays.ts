import type { StudyDay } from "../types/day";

export const dummyDays: StudyDay[] = [
  {
    id: "1",
    dayNumber: 1,
    title: "Graphs",
    files: [
      {
        id: "1",
        name: "graph.cpp",
        type: "CPP",
      },
      {
        id: "2",
        name: "bfs.cpp",
        type: "CPP",
      },
      {
        id: "3",
        name: "theory.md",
        type: "MARKDOWN",
      },
    ],
  },
  {
    id: "2",
    dayNumber: 2,
    title: "Dynamic Programming",
    files: [],
  },
  {
    id: "3",
    dayNumber: 3,
    title: "Binary Search",
    files: [],
  },
];