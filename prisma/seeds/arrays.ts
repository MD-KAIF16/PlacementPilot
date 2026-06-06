import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function seedArrays() {
  console.log("Seeding Arrays questions...");

  const topic = await prisma.topic.findUnique({
    where: { slug: "arrays" }
  });

  if (!topic) {
    throw new Error("Topic Arrays not found. Please run the root seeder first.");
  }

  const questions = [
  {
    "title": "Maximum and Minimum Element in an Array",
    "difficulty": "Easy",
    "pattern": "Array Logic",
    "mainConcept": "Array Basics",
    "priority": 1,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/maximum-andminimum-in-an-array/"
  },
  {
    "title": "Reverse the Array",
    "difficulty": "Easy",
    "pattern": "Array Logic",
    "mainConcept": "Array Basics",
    "priority": 1,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/write-a-program-toreverse-an-array-orstring/"
  },
  {
    "title": "Contains Duplicate",
    "difficulty": "Easy",
    "pattern": "Array Logic",
    "mainConcept": "Array Basics",
    "priority": 1,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/containsduplicate/"
  },
  {
    "title": "Given Sum Pair",
    "difficulty": "Easy",
    "pattern": "Array Logic",
    "mainConcept": "Array Basics",
    "priority": 1,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/given-a-sorted-androtated-array-find-ifthere-is-a-pair-with-agiven-sum/"
  },
  {
    "title": "Kth Largest Element in an Array",
    "difficulty": "Medium",
    "pattern": "Array Logic",
    "mainConcept": "Array Basics",
    "priority": 1,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/kth-largestelement-in-an-array/"
  },
  {
    "title": "Repeat and Missing Number Array",
    "difficulty": "Medium",
    "pattern": "Array Logic",
    "mainConcept": "Array Basics",
    "priority": 1,
    "platform": "InterviewBit",
    "externalLink": "https://www.interviewbit.com/problems/repeat-andmissing-number-array/"
  },
  {
    "title": "Chocolate Distribution Problem",
    "difficulty": "Medium",
    "pattern": "Array Logic",
    "mainConcept": "Array Basics",
    "priority": 1,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/chocolate-distributionproblem/"
  },
  {
    "title": "Best Time to Buy and Sell Stock",
    "difficulty": "Medium",
    "pattern": "Array Logic",
    "mainConcept": "Array Basics",
    "priority": 1,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/best-time-tobuy-and-sell-stock/"
  },
  {
    "title": "Search in Rotated Sorted Array",
    "difficulty": "Medium",
    "pattern": "Array Logic",
    "mainConcept": "Array Basics",
    "priority": 1,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/search-inrotated-sorted-array/"
  },
  {
    "title": "Find Minimum in Rotated Sorted Array",
    "difficulty": "Medium",
    "pattern": "Array Logic",
    "mainConcept": "Array Basics",
    "priority": 1,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/findminimum-in-rotatedsorted-array/"
  },
  {
    "title": "Container With Most Water",
    "difficulty": "Medium",
    "pattern": "Array Logic",
    "mainConcept": "Array Basics",
    "priority": 1,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/containerwith-most-water/"
  },
  {
    "title": "3Sum",
    "difficulty": "Medium",
    "pattern": "Array Logic",
    "mainConcept": "Array Basics",
    "priority": 1,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/3sum/"
  },
  {
    "title": "Merge Overlapping Intervals",
    "difficulty": "Medium",
    "pattern": "Array Logic",
    "mainConcept": "Array Basics",
    "priority": 1,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/mergeintervals/"
  },
  {
    "title": "Maximum Subarray",
    "difficulty": "Medium",
    "pattern": "Array Logic",
    "mainConcept": "Array Basics",
    "priority": 1,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/maximumsubarray/"
  },
  {
    "title": "Subarray Sum Divisible K",
    "difficulty": "Medium-Hard",
    "pattern": "Array Logic",
    "mainConcept": "Array Basics",
    "priority": 1,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/subarraysums-divisible-by-k/"
  },
  {
    "title": "Product of Array Except Self",
    "difficulty": "Hard",
    "pattern": "Array Logic",
    "mainConcept": "Array Basics",
    "priority": 1,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/product-ofarray-except-self/"
  },
  {
    "title": "Trapping Rain Water",
    "difficulty": "Hard",
    "pattern": "Array Logic",
    "mainConcept": "Array Basics",
    "priority": 1,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/trapping-rainwater/"
  },
  {
    "title": "Maximum Product Subarray",
    "difficulty": "Hard",
    "pattern": "Array Logic",
    "mainConcept": "Array Basics",
    "priority": 1,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/maximumproduct-subarray/"
  },
  {
    "title": "Next Permutation",
    "difficulty": "Hard",
    "pattern": "Array Logic",
    "mainConcept": "Array Basics",
    "priority": 1,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/nextpermutation/"
  },
  {
    "title": "Find Pair with Sum in Sorted & Rotated Array",
    "difficulty": "Hard",
    "pattern": "Array Logic",
    "mainConcept": "Array Basics",
    "priority": 1,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/given-a-sorted-androtated-array-find-ifthere-is-a-pair-with-agiven-sum/"
  },
  {
    "title": "Array Palindrome Merge Operations",
    "difficulty": "Hard",
    "pattern": "Array Logic",
    "mainConcept": "Array Basics",
    "priority": 1,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/find-minimum-numberof-merge-operations-tomake-an-arraypalindrome/"
  },
  {
    "title": "Biggest Number Formation",
    "difficulty": "Hard",
    "pattern": "Array Logic",
    "mainConcept": "Array Basics",
    "priority": 1,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/given-an-array-ofnumbers-arrange-thenumbers-to-form-thebiggest-number/"
  },
  {
    "title": "Space Optimization Using Bit Manipulation",
    "difficulty": "Hard",
    "pattern": "Array Logic",
    "mainConcept": "Array Basics",
    "priority": 1,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/space-optimizationusing-bit-manipulations/"
  },
  {
    "title": "Print All Combinations of r Elements",
    "difficulty": "Hard",
    "pattern": "Array Logic",
    "mainConcept": "Array Basics",
    "priority": 1,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/print-all-possiblecombinations-of-relements-in-a-givenarray-of-size-n/"
  },
  {
    "title": "Mo's Algorithm",
    "difficulty": "Very Hard",
    "pattern": "Array Logic",
    "mainConcept": "Array Basics",
    "priority": 1,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/mos-algorithm-querysquare-rootdecomposition-set-1-introduction/"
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

  console.log(`Successfully seeded ${questions.length} Arrays questions!`);
}
