import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function seedStackandQueue() {
  console.log("Seeding Stack and Queue questions...");

  const topic = await prisma.topic.findUnique({
    where: { slug: "stack-queue" }
  });

  if (!topic) {
    throw new Error("Topic Stack and Queue not found. Please run the root seeder first.");
  }

  const questions = [
  {
    "title": "Implement Two Stacks in an Array",
    "difficulty": "Easy",
    "pattern": "Design",
    "mainConcept": "Space Optimization",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/implement-two-stacks-in-an-array/"
  },
  {
    "title": "Evaluation of Postfix Expression",
    "difficulty": "Easy",
    "pattern": "Stack",
    "mainConcept": "Expression Evaluation",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/evaluation-of-postfix-expression/"
  },
  {
    "title": "Implement Stack using Queues",
    "difficulty": "Medium",
    "pattern": "Design",
    "mainConcept": "Data Structure Conversion",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/implement-stack-using-queues/"
  },
  {
    "title": "Queue Reversal",
    "difficulty": "Easy",
    "pattern": "Queue",
    "mainConcept": "Basic Operations",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/reversing-a-queue/"
  },
  {
    "title": "Implement Stack Queue using Deque",
    "difficulty": "Medium",
    "pattern": "Design",
    "mainConcept": "Deque Operations",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/implementation-deque-using-circular-array/"
  },
  {
    "title": "Reverse First K Elements of Queue",
    "difficulty": "Easy",
    "pattern": "Queue",
    "mainConcept": "Window Reversal",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/reversing-first-k-elements-queue/"
  },
  {
    "title": "Design Stack with Middle Operation",
    "difficulty": "Hard",
    "pattern": "Design",
    "mainConcept": "O(1) Middle Access",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/design-a-stack-with-find-middle-operation/"
  },
  {
    "title": "Infix to Postfix",
    "difficulty": "Medium",
    "pattern": "Stack",
    "mainConcept": "Expression Conversion",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/stack-set-2-infix-to-postfix/"
  },
  {
    "title": "Design Special Stack",
    "difficulty": "Medium",
    "pattern": "Stack",
    "mainConcept": "Min Stack",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/min-stack/"
  },
  {
    "title": "Longest Valid Parentheses",
    "difficulty": "Hard",
    "pattern": "Stack / DP",
    "mainConcept": "Bracket Matching",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/longest-valid-parentheses/"
  },
  {
    "title": "Duplicate Parentheses Detection",
    "difficulty": "Easy",
    "pattern": "Stack",
    "mainConcept": "Expression Parsing",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/find-expression-duplicate-parenthesis-not/"
  },
  {
    "title": "Stack Permutations",
    "difficulty": "Medium",
    "pattern": "Stack Simulation",
    "mainConcept": "Validation",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/stack-permutations-check-if-an-array-is-stack-permutation-of-other/"
  },
  {
    "title": "Count Natural Numbers Whose Permutations Are Greater",
    "difficulty": "Hard",
    "pattern": "Backtracking",
    "mainConcept": "Number Generation",
    "priority": 2,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/count-natural-numbers-whose-permutation-greater-number/"
  },
  {
    "title": "Sort a Stack Using Recursion",
    "difficulty": "Medium",
    "pattern": "Recursion",
    "mainConcept": "Stack Manipulation",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/sort-a-stack-using-recursion/"
  },
  {
    "title": "First Non-Repeating Character in Stream",
    "difficulty": "Medium",
    "pattern": "Queue + Hashing",
    "mainConcept": "Stream Processing",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/queue-based-approach-for-first-non-repeating-character-in-a-stream/"
  },
  {
    "title": "Celebrity Problem",
    "difficulty": "Medium",
    "pattern": "Stack / Two Pointers",
    "mainConcept": "Elimination Technique",
    "priority": 5,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/the-celebrity-problem/"
  },
  {
    "title": "Next Greater Element",
    "difficulty": "Medium",
    "pattern": "Monotonic Stack",
    "mainConcept": "Next Greater Element",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/next-greater-element-i/"
  },
  {
    "title": "Distance of Nearest Cell",
    "difficulty": "Medium",
    "pattern": "Multi-source BFS",
    "mainConcept": "Grid Distance",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/distance-nearest-cell-1-binary-matrix/"
  },
  {
    "title": "Rotten Oranges",
    "difficulty": "Medium",
    "pattern": "BFS",
    "mainConcept": "Level Traversal",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/rotting-oranges/"
  },
  {
    "title": "Next Smaller Element",
    "difficulty": "Medium",
    "pattern": "Monotonic Stack",
    "mainConcept": "Stack Optimization",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/next-smaller-element/"
  },
  {
    "title": "Circular Tour",
    "difficulty": "Medium",
    "pattern": "Queue / Greedy",
    "mainConcept": "Petrol Pump Problem",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/find-a-tour-that-visits-all-stations/"
  },
  {
    "title": "Implement K Stacks in Single Array",
    "difficulty": "Hard",
    "pattern": "Design",
    "mainConcept": "Memory Optimization",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/efficiently-implement-k-stacks-single-array/"
  },
  {
    "title": "Iterative Tower of Hanoi",
    "difficulty": "Medium",
    "pattern": "Stack Simulation",
    "mainConcept": "Recursion Elimination",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/iterative-tower-of-hanoi/"
  },
  {
    "title": "Maximum of Minimums for Every Window Size",
    "difficulty": "Hard",
    "pattern": "Monotonic Stack",
    "mainConcept": "Window Optimization",
    "priority": 5,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/find-the-maximum-of-minimums-for-every-window-size-in-a-given-array/"
  },
  {
    "title": "LRU Cache Implementation",
    "difficulty": "Hard",
    "pattern": "HashMap + DLL",
    "mainConcept": "Cache Design",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/lru-cache/"
  },
  {
    "title": "Find a Tour that Visits All Stations",
    "difficulty": "Medium",
    "pattern": "Greedy",
    "mainConcept": "Circular Traversal",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/find-a-tour-that-visits-all-stations/"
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

  console.log(`Successfully seeded ${questions.length} Stack and Queue questions!`);
}
