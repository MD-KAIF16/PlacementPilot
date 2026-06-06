import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function seedDynamicProgramming() {
  console.log("Seeding Dynamic Programming questions...");

  const topic = await prisma.topic.findUnique({
    where: { slug: "dynamic-programming" }
  });

  if (!topic) {
    throw new Error("Topic Dynamic Programming not found. Please run the root seeder first.");
  }

  const questions = [
  {
    "title": "Knapsack with Duplicate Items",
    "difficulty": "Medium",
    "pattern": "Unbounded Knapsack",
    "mainConcept": "Reuse Items",
    "priority": 5,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/unbounded-knapsack-repetition-items-allowed/"
  },
  {
    "title": "Binomial Coefficient",
    "difficulty": "Medium",
    "pattern": "DP",
    "mainConcept": "Pascal Triangle",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/binomial-coefficient-dp-9/"
  },
  {
    "title": "Reach a Given Score",
    "difficulty": "Medium",
    "pattern": "Coin Change",
    "mainConcept": "Counting Ways",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/count-number-ways-reach-given-score-game/"
  },
  {
    "title": "Maximum Difference of Zeros and Ones",
    "difficulty": "Medium",
    "pattern": "Kadane",
    "mainConcept": "Max Subarray Variant",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/maximize-difference-zeros-ones-binary-string/"
  },
  {
    "title": "Climbing Stairs",
    "difficulty": "Easy",
    "pattern": "DP",
    "mainConcept": "Fibonacci Pattern",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/climbing-stairs/"
  },
  {
    "title": "Minimum Cost Path",
    "difficulty": "Medium",
    "pattern": "Grid DP",
    "mainConcept": "Path Optimization",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/min-cost-path-dp-6/"
  },
  {
    "title": "Longest Repeating Subsequence",
    "difficulty": "Hard",
    "pattern": "LCS Variant",
    "mainConcept": "Repeated Sequence",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/longest-repeating-subsequence/"
  },
  {
    "title": "Pairs with Specific Difference",
    "difficulty": "Medium",
    "pattern": "DP",
    "mainConcept": "Pair Optimization",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/maximum-sum-pairs-specific-difference/"
  },
  {
    "title": "Longest Increasing Subsequence (LIS)",
    "difficulty": "Hard",
    "pattern": "DP + Binary Search",
    "mainConcept": "Increasing Sequence",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/longest-increasing-subsequence/"
  },
  {
    "title": "Coin Change",
    "difficulty": "Medium",
    "pattern": "Unbounded Knapsack",
    "mainConcept": "Minimum Coins",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/coin-change/"
  },
  {
    "title": "LCS (Longest Common Subsequence)",
    "difficulty": "Hard",
    "pattern": "DP",
    "mainConcept": "Sequence Matching",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/longest-common-subsequence/"
  },
  {
    "title": "Word Break",
    "difficulty": "Hard",
    "pattern": "DP",
    "mainConcept": "String Segmentation",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/word-break/"
  },
  {
    "title": "Combination Sum IV",
    "difficulty": "Medium",
    "pattern": "DP",
    "mainConcept": "Counting Combinations",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/combination-sum-iv/"
  },
  {
    "title": "House Robber",
    "difficulty": "Medium",
    "pattern": "DP",
    "mainConcept": "Include / Exclude",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/house-robber/"
  },
  {
    "title": "House Robber II",
    "difficulty": "Medium",
    "pattern": "Circular DP",
    "mainConcept": "Circular Houses",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/house-robber-ii/"
  },
  {
    "title": "Decode Ways",
    "difficulty": "Medium",
    "pattern": "String DP",
    "mainConcept": "Digit Decoding",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/decode-ways/"
  },
  {
    "title": "Unique Paths",
    "difficulty": "Medium",
    "pattern": "Grid DP",
    "mainConcept": "Path Counting",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/unique-paths/"
  },
  {
    "title": "Jump Game",
    "difficulty": "Medium",
    "pattern": "Greedy + DP",
    "mainConcept": "Reachability",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/jump-game/"
  },
  {
    "title": "Egg Dropping Problem",
    "difficulty": "Hard",
    "pattern": "DP",
    "mainConcept": "State Optimization",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/egg-dropping-puzzle-dp-11/"
  },
  {
    "title": "Matrix Chain Multiplication",
    "difficulty": "Hard",
    "pattern": "Interval DP",
    "mainConcept": "Partition DP",
    "priority": 5,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/matrix-chain-multiplication-dp-8/"
  },
  {
    "title": "Catalan Number",
    "difficulty": "Hard",
    "pattern": "DP + Combinatorics",
    "mainConcept": "Counting Structures",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/program-nth-catalan-number/"
  },
  {
    "title": "Edit Distance",
    "difficulty": "Hard",
    "pattern": "String DP",
    "mainConcept": "String Transformation",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/edit-distance/"
  },
  {
    "title": "Subset Sum",
    "difficulty": "Medium",
    "pattern": "0/1 Knapsack",
    "mainConcept": "Target Formation",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/partition-equal-subset-sum/"
  },
  {
    "title": "Gold Mine Problem",
    "difficulty": "Medium",
    "pattern": "Grid DP",
    "mainConcept": "Maximum Collection",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/gold-mine-problem/"
  },
  {
    "title": "Assembly Line Scheduling",
    "difficulty": "Hard",
    "pattern": "DP",
    "mainConcept": "Production Optimization",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/assembly-line-scheduling-dp-34/"
  },
  {
    "title": "Maximum Sum Increasing Subsequence",
    "difficulty": "Medium",
    "pattern": "LIS Variant",
    "mainConcept": "Increasing Sum",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/maximum-sum-increasing-subsequence-dp-14/"
  },
  {
    "title": "Maximum Sum Pair with Difference Less than K",
    "difficulty": "Medium",
    "pattern": "DP + Sorting",
    "mainConcept": "Pair Selection",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/maximum-sum-pairs-specific-difference/"
  },
  {
    "title": "Longest Common Substring",
    "difficulty": "Medium",
    "pattern": "DP",
    "mainConcept": "Continuous Matching",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/longest-common-substring-dp-29/"
  },
  {
    "title": "0/1 Knapsack",
    "difficulty": "Hard",
    "pattern": "Knapsack",
    "mainConcept": "Resource Allocation",
    "priority": 5,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/0-1-knapsack-problem-dp-10/"
  },
  {
    "title": "Max Length Chain",
    "difficulty": "Medium",
    "pattern": "DP / Greedy",
    "mainConcept": "Pair Chaining",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/maximum-length-chain-pairs-dp-20/"
  },
  {
    "title": "Largest Square in Matrix",
    "difficulty": "Medium",
    "pattern": "Matrix DP",
    "mainConcept": "Square Expansion",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/maximal-square/"
  },
  {
    "title": "Minimum Path Sum",
    "difficulty": "Medium",
    "pattern": "Grid DP",
    "mainConcept": "Path Cost",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/minimum-path-sum/"
  },
  {
    "title": "Minimum Number of Jumps",
    "difficulty": "Hard",
    "pattern": "DP / Greedy",
    "mainConcept": "Jump Optimization",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/jump-game-ii/"
  },
  {
    "title": "Minimum Removals from Array",
    "difficulty": "Hard",
    "pattern": "LIS Variant",
    "mainConcept": "Array Transformation",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/minimum-removals-array-make-max-min-k/"
  },
  {
    "title": "Uncrossed Lines",
    "difficulty": "Medium",
    "pattern": "LCS Variant",
    "mainConcept": "Sequence Matching",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/uncrossed-lines/"
  },
  {
    "title": "Partition Equal Subset Sum",
    "difficulty": "Medium",
    "pattern": "Knapsack",
    "mainConcept": "Equal Partition",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/partition-equal-subset-sum/"
  },
  {
    "title": "Longest Palindromic Subsequence",
    "difficulty": "Hard",
    "pattern": "DP",
    "mainConcept": "Palindrome DP",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/longest-palindromic-subsequence/"
  },
  {
    "title": "Count Palindromic Subsequences",
    "difficulty": "Hard",
    "pattern": "DP",
    "mainConcept": "Counting Palindromes",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/count-palindromic-subsequence-given-string/"
  },
  {
    "title": "Longest Alternating Subsequence",
    "difficulty": "Medium",
    "pattern": "DP",
    "mainConcept": "Alternation Pattern",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/longest-alternating-subsequence/"
  },
  {
    "title": "Weighted Job Scheduling",
    "difficulty": "Hard",
    "pattern": "DP + Binary Search",
    "mainConcept": "Job Optimization",
    "priority": 5,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/weighted-job-scheduling/"
  },
  {
    "title": "Coin Game Winner",
    "difficulty": "Medium",
    "pattern": "Game DP",
    "mainConcept": "Winning States",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/coin-game-winner-every-player-three-choices/"
  },
  {
    "title": "Optimal Strategy for a Game",
    "difficulty": "Hard",
    "pattern": "Game DP",
    "mainConcept": "Minimax",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/optimal-strategy-for-a-game-dp-31/"
  },
  {
    "title": "Word Wrap",
    "difficulty": "Hard",
    "pattern": "DP",
    "mainConcept": "Text Justification",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/word-wrap-problem-dp-19/"
  },
  {
    "title": "Mobile Numeric Keypad",
    "difficulty": "Medium",
    "pattern": "DP",
    "mainConcept": "Path Counting",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/mobile-numeric-keypad-problem/"
  },
  {
    "title": "Maximum Length of Pair Chain",
    "difficulty": "Medium",
    "pattern": "DP / Greedy",
    "mainConcept": "Pair Chaining",
    "priority": 3,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/maximum-length-of-pair-chain/"
  },
  {
    "title": "Matrix Chain Variation",
    "difficulty": "Hard",
    "pattern": "Interval DP",
    "mainConcept": "Partitioning",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/matrix-chain-multiplication-dp-8/"
  },
  {
    "title": "Optimal BST",
    "difficulty": "Hard",
    "pattern": "DP",
    "mainConcept": "Search Optimization",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/optimal-binary-search-tree-dp-24/"
  },
  {
    "title": "Largest Subarray with Sum 0",
    "difficulty": "Medium",
    "pattern": "Prefix Sum",
    "mainConcept": "Hashing + DP",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/find-the-largest-subarray-with-0-sum/"
  },
  {
    "title": "Largest Area Rectangular Submatrix with Equal 1s and 0s",
    "difficulty": "Hard",
    "pattern": "Prefix Sum",
    "mainConcept": "Matrix Optimization",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/largest-area-rectangular-sub-matrix-equal-number-1s-0s/"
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

  console.log(`Successfully seeded ${questions.length} Dynamic Programming questions!`);
}
