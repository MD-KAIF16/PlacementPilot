import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function seedBacktracking() {
  console.log("Seeding Backtracking questions...");

  const topic = await prisma.topic.findUnique({
    where: { slug: "backtracking" }
  });

  if (!topic) {
    throw new Error("Topic Backtracking not found. Please run the root seeder first.");
  }

  const questions = [
  {
    "title": "Backtracking Set 2 Rat in a Maze",
    "difficulty": "Medium",
    "pattern": "Backtracking",
    "mainConcept": "Path Exploration",
    "priority": 5,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/rat-in-a-maze/"
  },
  {
    "title": "Combinational Sum",
    "difficulty": "Medium",
    "pattern": "Backtracking",
    "mainConcept": "Pick / Not Pick",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/combination-sum/"
  },
  {
    "title": "Crossword Puzzle",
    "difficulty": "Hard",
    "pattern": "Backtracking",
    "mainConcept": "Constraint Satisfaction",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/solve-crossword-puzzle/"
  },
  {
    "title": "Longest Possible Route in a Matrix with Hurdles",
    "difficulty": "Hard",
    "pattern": "DFS + Backtracking",
    "mainConcept": "Path Search",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/longest-possible-route-in-a-matrix-with-hurdles/"
  },
  {
    "title": "Printing all Solutions in N-Queen Problem",
    "difficulty": "Hard",
    "pattern": "Backtracking",
    "mainConcept": "Column & Diagonal Check",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/n-queens/"
  },
  {
    "title": "Solve the Sudoku",
    "difficulty": "Hard",
    "pattern": "Backtracking",
    "mainConcept": "Constraint Propagation",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/sudoku-solver/"
  },
  {
    "title": "Partition Equal Subset Sum",
    "difficulty": "Medium",
    "pattern": "DP / Backtracking",
    "mainConcept": "Subset Selection",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/partition-equal-subset-sum/"
  },
  {
    "title": "M Coloring Problem",
    "difficulty": "Hard",
    "pattern": "Graph Backtracking",
    "mainConcept": "Graph Coloring",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/m-coloring-problem/"
  },
  {
    "title": "Knight Tour",
    "difficulty": "Hard",
    "pattern": "Backtracking",
    "mainConcept": "Chess Traversal",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/the-knights-tour-problem/"
  },
  {
    "title": "Sudoku",
    "difficulty": "Hard",
    "pattern": "Backtracking",
    "mainConcept": "Constraint Solving",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/sudoku-solver/"
  },
  {
    "title": "Remove Invalid Parentheses",
    "difficulty": "Hard",
    "pattern": "Backtracking + BFS",
    "mainConcept": "State Generation",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/remove-invalid-parentheses/"
  },
  {
    "title": "Word Break Problem using Backtracking",
    "difficulty": "Medium",
    "pattern": "Backtracking",
    "mainConcept": "Dictionary Search",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/word-break/"
  },
  {
    "title": "Print all Palindromic Partitions of a String",
    "difficulty": "Hard",
    "pattern": "Backtracking",
    "mainConcept": "Partition Generation",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/given-a-string-print-all-possible-palindromic-partition/"
  },
  {
    "title": "Find Shortest Safe Route in a Path with Landmines",
    "difficulty": "Hard",
    "pattern": "Backtracking + DFS",
    "mainConcept": "Grid Traversal",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/find-shortest-safe-route-in-a-path-with-landmines/"
  },
  {
    "title": "Partition of Set into K Subsets with Equal Sum",
    "difficulty": "Hard",
    "pattern": "Backtracking",
    "mainConcept": "Bucket Filling",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/partition-to-k-equal-sum-subsets/"
  },
  {
    "title": "Backtracking Set-7 Hamiltonian Cycle",
    "difficulty": "Hard",
    "pattern": "Graph Backtracking",
    "mainConcept": "Cycle Detection",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/hamiltonian-cycle/"
  },
  {
    "title": "Tug of War",
    "difficulty": "Hard",
    "pattern": "Backtracking",
    "mainConcept": "Balanced Partition",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/tug-of-war/"
  },
  {
    "title": "Maximum Possible Number by Doing at Most K Swaps",
    "difficulty": "Medium-Hard",
    "pattern": "Backtracking",
    "mainConcept": "Greedy Search",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/find-maximum-number-possible-by-doing-at-most-k-swaps/"
  },
  {
    "title": "Solving Cryptarithmetic Puzzles",
    "difficulty": "Hard",
    "pattern": "Backtracking",
    "mainConcept": "Character Assignment",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/solving-cryptarithmetic-puzzles/"
  },
  {
    "title": "Find Paths from Corner Cell to Middle Cell in Maze",
    "difficulty": "Hard",
    "pattern": "Backtracking",
    "mainConcept": "Recursive Search",
    "priority": 2,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/find-paths-from-corner-cell-to-middle-cell-in-maze/"
  },
  {
    "title": "Arithmetic Expressions",
    "difficulty": "Hard",
    "pattern": "Backtracking",
    "mainConcept": "Expression Generation",
    "priority": 2,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/expression-add-operators/"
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

  console.log(`Successfully seeded ${questions.length} Backtracking questions!`);
}
