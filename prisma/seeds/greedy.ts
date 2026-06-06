import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function seedGreedy() {
  console.log("Seeding Greedy questions...");

  const topic = await prisma.topic.findUnique({
    where: { slug: "greedy" }
  });

  if (!topic) {
    throw new Error("Topic Greedy not found. Please run the root seeder first.");
  }

  const questions = [
  {
    "title": "Activity Selection Problem",
    "difficulty": "Easy",
    "pattern": "Greedy",
    "mainConcept": "Earliest Finish Time",
    "priority": 5,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/activity-selection-problem-greedy-algo-1/"
  },
  {
    "title": "Minimum Number of Coins",
    "difficulty": "Easy",
    "pattern": "Greedy",
    "mainConcept": "Coin Selection",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/greedy-algorithm-to-find-minimum-number-of-coins/"
  },
  {
    "title": "Minimum Sum Two Numbers Formed from Digits Array",
    "difficulty": "Medium",
    "pattern": "Greedy",
    "mainConcept": "Digit Placement",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/minimum-sum-two-numbers-formed-digits-array/"
  },
  {
    "title": "Minimum Sum Absolute Difference Pairs of Two Arrays",
    "difficulty": "Easy",
    "pattern": "Sorting + Greedy",
    "mainConcept": "Pair Matching",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/minimum-sum-absolute-difference-pairs-two-arrays/"
  },
  {
    "title": "Maximum Height Pyramid from Objects",
    "difficulty": "Medium",
    "pattern": "Greedy",
    "mainConcept": "Layer Formation",
    "priority": 2,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/maximum-height-pyramid-from-the-given-array-of-objects/"
  },
  {
    "title": "Minimum Cost for Acquiring All Coins",
    "difficulty": "Medium",
    "pattern": "Greedy",
    "mainConcept": "Cost Optimization",
    "priority": 2,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/minimum-cost-for-acquiring-all-coins-with-k-extra-coins-allowed-with-every-coin/"
  },
  {
    "title": "Maximum Equal Sum of Three Stacks",
    "difficulty": "Medium",
    "pattern": "Stack + Greedy",
    "mainConcept": "Equalization",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/find-maximum-sum-possible-equal-sum-three-stacks/"
  },
  {
    "title": "Job Sequencing Problem",
    "difficulty": "Medium",
    "pattern": "Greedy",
    "mainConcept": "Deadline Scheduling",
    "priority": 5,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/job-sequencing-problem/"
  },
  {
    "title": "Egyptian Fraction",
    "difficulty": "Medium",
    "pattern": "Greedy",
    "mainConcept": "Fraction Decomposition",
    "priority": 2,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/greedy-algorithm-egyptian-fraction/"
  },
  {
    "title": "Fractional Knapsack",
    "difficulty": "Medium",
    "pattern": "Greedy",
    "mainConcept": "Value Density",
    "priority": 5,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/fractional-knapsack-problem/"
  },
  {
    "title": "Maximum Length Chain of Pairs",
    "difficulty": "Medium",
    "pattern": "Greedy",
    "mainConcept": "Interval Scheduling",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/maximum-length-chain-of-pairs-set-2/"
  },
  {
    "title": "Smallest Number with Given Digits and Sum",
    "difficulty": "Medium",
    "pattern": "Greedy",
    "mainConcept": "Digit Construction",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/find-smallest-number-with-given-number-of-digits-and-digit-sum/"
  },
  {
    "title": "Maximize Sum of Consecutive Differences",
    "difficulty": "Medium",
    "pattern": "Greedy",
    "mainConcept": "Circular Arrangement",
    "priority": 2,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/maximize-sum-consecutive-differences-circular-array/"
  },
  {
    "title": "Paper Cut into Minimum Squares",
    "difficulty": "Hard",
    "pattern": "Greedy / DP",
    "mainConcept": "Rectangle Cutting",
    "priority": 2,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/paper-cut-minimum-number-squares/"
  },
  {
    "title": "Lexicographically Smallest Array after K Swaps",
    "difficulty": "Medium",
    "pattern": "Greedy",
    "mainConcept": "Local Optimization",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/lexicographically-smallest-array-k-consecutive-swaps/"
  },
  {
    "title": "CHOCOLA Problem",
    "difficulty": "Hard",
    "pattern": "Greedy",
    "mainConcept": "Cost Minimization",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/minimum-cost-cut-board-squares/"
  },
  {
    "title": "Minimum Time to Finish Jobs with Constraints",
    "difficulty": "Hard",
    "pattern": "Greedy + Heap",
    "mainConcept": "Scheduling",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/find-minimum-time-to-finish-all-jobs-with-given-constraints/"
  },
  {
    "title": "Job Sequencing using DSU",
    "difficulty": "Hard",
    "pattern": "Greedy + DSU",
    "mainConcept": "Advanced Scheduling",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/job-sequencing-problem-using-disjoint-set/"
  },
  {
    "title": "Rearrange Characters so No Adjacent are Same",
    "difficulty": "Hard",
    "pattern": "Greedy + Heap",
    "mainConcept": "Frequency Management",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/reorganize-string/"
  },
  {
    "title": "Minimum Edges to Reverse to Make Path",
    "difficulty": "Hard",
    "pattern": "Graph + Greedy",
    "mainConcept": "Edge Reversal",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/minimum-edges-reverse-make-path-source-destination/"
  },
  {
    "title": "Minimize Cash Flow",
    "difficulty": "Hard",
    "pattern": "Greedy",
    "mainConcept": "Debt Settlement",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/minimize-cash-flow-among-given-set-friends-borrowed-money/"
  },
  {
    "title": "Minimum Cost to Cut a Board into Squares",
    "difficulty": "Hard",
    "pattern": "Greedy",
    "mainConcept": "Cost Optimization",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/minimum-cost-cut-board-squares/"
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

  console.log(`Successfully seeded ${questions.length} Greedy questions!`);
}
