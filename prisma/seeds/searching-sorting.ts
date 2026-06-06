import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function seedSearchingandSorting() {
  console.log("Seeding Searching and Sorting questions...");

  const topic = await prisma.topic.findUnique({
    where: { slug: "searching-sorting" }
  });

  if (!topic) {
    throw new Error("Topic Searching and Sorting not found. Please run the root seeder first.");
  }

  const questions = [
  {
    "title": "Permute Two Arrays such that Sum of Every Pair is Greater or Equal to K",
    "difficulty": "Medium",
    "pattern": "Sorting + Greedy",
    "mainConcept": "Pair Matching",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/permute-two-arrays-sum-every-pair-greater-equal-k/"
  },
  {
    "title": "Counting Sort",
    "difficulty": "Easy",
    "pattern": "Sorting",
    "mainConcept": "Frequency Array",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/counting-sort/"
  },
  {
    "title": "Find Common Elements in Three Sorted Arrays",
    "difficulty": "Easy",
    "pattern": "Three Pointers",
    "mainConcept": "Sorted Traversal",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/find-common-elements-three-sorted-arrays/"
  },
  {
    "title": "Searching in an Array where Adjacent Differ by at Most K",
    "difficulty": "Medium",
    "pattern": "Modified Linear Search",
    "mainConcept": "Jump Search",
    "priority": 2,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/searching-array-adjacent-differ-k/"
  },
  {
    "title": "Ceiling in a Sorted Array",
    "difficulty": "Easy",
    "pattern": "Binary Search",
    "mainConcept": "Search Space",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/ceiling-in-a-sorted-array/"
  },
  {
    "title": "Pair with Given Difference",
    "difficulty": "Medium",
    "pattern": "Sorting + Two Pointers",
    "mainConcept": "Pair Search",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/find-a-pair-with-the-given-difference/"
  },
  {
    "title": "Majority Element",
    "difficulty": "Easy",
    "pattern": "Boyer-Moore Voting",
    "mainConcept": "Frequency Optimization",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/majority-element/"
  },
  {
    "title": "Count Triplets with Sum Smaller than a Given Value",
    "difficulty": "Medium",
    "pattern": "Sorting + Two Pointers",
    "mainConcept": "Triplet Counting",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/count-triplets-with-sum-smaller-than-a-given-value/"
  },
  {
    "title": "Maximum Sum Subsequence with No Adjacent Elements",
    "difficulty": "Medium",
    "pattern": "Dynamic Programming",
    "mainConcept": "Include/Exclude",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/maximum-sum-such-that-no-two-elements-are-adjacent/"
  },
  {
    "title": "Merge Sorted Arrays using O(1) Space",
    "difficulty": "Hard",
    "pattern": "Two Pointers",
    "mainConcept": "Gap Method",
    "priority": 5,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/merge-two-sorted-arrays-o1-extra-space/"
  },
  {
    "title": "Inversion of Array",
    "difficulty": "Medium",
    "pattern": "Merge Sort",
    "mainConcept": "Divide & Conquer",
    "priority": 5,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/counting-inversions/"
  },
  {
    "title": "Find Duplicates in O(n) Time and O(1) Extra Space",
    "difficulty": "Medium",
    "pattern": "Array Indexing",
    "mainConcept": "In-place Marking",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/find-duplicates-in-on-time-and-constant-extra-space/"
  },
  {
    "title": "Radix Sort",
    "difficulty": "Medium",
    "pattern": "Non-Comparison Sort",
    "mainConcept": "Digit Processing",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/radix-sort/"
  },
  {
    "title": "Product of Array Except Itself",
    "difficulty": "Medium",
    "pattern": "Prefix-Suffix",
    "mainConcept": "Space Optimization",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/product-of-array-except-self/"
  },
  {
    "title": "Make all Array Elements Equal",
    "difficulty": "Medium",
    "pattern": "Greedy",
    "mainConcept": "Frequency Analysis",
    "priority": 2,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/minimum-number-increment-operations-make-array-elements-equal/"
  },
  {
    "title": "Check if Reversing a Sub Array Makes the Array Sorted",
    "difficulty": "Medium",
    "pattern": "Array Observation",
    "mainConcept": "Sorting Logic",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/check-reversing-sub-array-make-array-sorted/"
  },
  {
    "title": "Find Four Elements that Sum to a Given Value",
    "difficulty": "Medium",
    "pattern": "Sorting + Two Pointers",
    "mainConcept": "4Sum",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/4sum/"
  },
  {
    "title": "Median of Two Sorted Arrays with Different Size",
    "difficulty": "Hard",
    "pattern": "Binary Search",
    "mainConcept": "Partition Logic",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/median-of-two-sorted-arrays/"
  },
  {
    "title": "Median of Stream of Running Integers",
    "difficulty": "Hard",
    "pattern": "Heap",
    "mainConcept": "Running Median",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/find-median-from-data-stream/"
  },
  {
    "title": "Print Subarrays with 0 Sum",
    "difficulty": "Medium",
    "pattern": "Prefix Sum + HashMap",
    "mainConcept": "Zero Sum Detection",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/find-if-there-is-a-subarray-with-0-sum/"
  },
  {
    "title": "Aggressive Cows",
    "difficulty": "Hard",
    "pattern": "Binary Search on Answer",
    "mainConcept": "Search Space Optimization",
    "priority": 5,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/assign-stalls-to-k-cows-to-maximize-the-minimum-distance-between-them/"
  },
  {
    "title": "Allocate Minimum Number of Pages",
    "difficulty": "Hard",
    "pattern": "Binary Search on Answer",
    "mainConcept": "Load Balancing",
    "priority": 5,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/allocate-minimum-number-pages/"
  },
  {
    "title": "Minimum Swaps to Sort",
    "difficulty": "Medium",
    "pattern": "Graph Cycles",
    "mainConcept": "Cycle Detection",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/minimum-number-swaps-required-sort-array/"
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

  console.log(`Successfully seeded ${questions.length} Searching and Sorting questions!`);
}
