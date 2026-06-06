import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function seedMatrix() {
  console.log("Seeding Matrix questions...");

  const topic = await prisma.topic.findUnique({
    where: { slug: "matrix" }
  });

  if (!topic) {
    throw new Error("Topic Matrix not found. Please run the root seeder first.");
  }

  const questions = [
  {
    "title": "Zigzag (or Diagonal) Traversal of Matrix",
    "difficulty": "Medium",
    "pattern": "Matrix Traversal",
    "mainConcept": "Simulation",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/zigzag-or-diagonal-traversal-of-matrix/"
  },
  {
    "title": "Set Matrix Zeroes",
    "difficulty": "Medium",
    "pattern": "Matrix Manipulation",
    "mainConcept": "In-place Marking",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/set-matrix-zeroes/"
  },
  {
    "title": "Spiral Matrix",
    "difficulty": "Medium",
    "pattern": "Matrix Traversal",
    "mainConcept": "Boundary Traversal",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/spiral-matrix/"
  },
  {
    "title": "Rotate Image",
    "difficulty": "Medium",
    "pattern": "Matrix Manipulation",
    "mainConcept": "Transpose + Reverse",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/rotate-image/"
  },
  {
    "title": "Word Search",
    "difficulty": "Medium",
    "pattern": "Backtracking",
    "mainConcept": "DFS Grid Search",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/word-search/"
  },
  {
    "title": "Find the Number of Islands",
    "difficulty": "Set 1 (Using DFS)",
    "pattern": "Medium",
    "mainConcept": "DFS",
    "priority": 0,
    "platform": "Unknown",
    "externalLink": ""
  },
  {
    "title": "Given a Matrix of 'O' and 'X', Replace 'O' with 'X' if Surrounded by 'X'",
    "difficulty": "Medium-Hard",
    "pattern": "DFS/BFS",
    "mainConcept": "Boundary Traversal",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/surrounded-regions/"
  },
  {
    "title": "Find a Common Element in all Rows of a Given Row-Wise Sorted Matrix",
    "difficulty": "Hard",
    "pattern": "Matrix + Binary Search",
    "mainConcept": "Row Intersection",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/find-common-element-rows-row-wise-sorted-matrix/"
  },
  {
    "title": "Create a Matrix with Alternating Rectangles of O and X",
    "difficulty": "Medium",
    "pattern": "Simulation",
    "mainConcept": "Layer Traversal",
    "priority": 2,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/print-concentric-rectangular-pattern-in-a-2d-matrix/"
  },
  {
    "title": "Maximum Size Rectangle of all 1s",
    "difficulty": "Hard",
    "pattern": "Stack + Matrix",
    "mainConcept": "Histogram Technique",
    "priority": 5,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/maximum-size-rectangle-binary-sub-matrix-1s/"
  }
];

  for (const q of questions) {
    await prisma.question.upsert({
      where: { 
        topicId_title: {
          topicId: topic.id,
          title: q.title
        }
      },
      update: {},
      create: {
        ...q,
        topicId: topic.id
      }
    });
  }
  
  // Update topic count
  await prisma.topic.update({
    where: { id: topic.id },
    data: { totalQuestions: questions.length }
  });

  console.log(`Successfully seeded ${questions.length} Matrix questions!`);
}
