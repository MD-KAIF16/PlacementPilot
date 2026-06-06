import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function seedHeapandHashing() {
  console.log("Seeding Heap and Hashing questions...");

  const topic = await prisma.topic.findUnique({
    where: { slug: "heap-hashing" }
  });

  if (!topic) {
    throw new Error("Topic Heap and Hashing not found. Please run the root seeder first.");
  }

  const questions = [
  {
    "title": "Chocolate Array Allocation (Max-Min Difference)",
    "difficulty": "Medium",
    "pattern": "Heap / Sorting",
    "mainConcept": "Range Minimization",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/chocolate-distribution-problem/](https://www.geeksforgeeks.org/chocolate-distribution-problem/"
  },
  {
    "title": "Heap Sort",
    "difficulty": "Medium",
    "pattern": "Heap",
    "mainConcept": "Heap Construction",
    "priority": 5,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/heap-sort/](https://www.geeksforgeeks.org/heap-sort/"
  },
  {
    "title": "Top K Frequent Elements",
    "difficulty": "Medium",
    "pattern": "Heap + HashMap",
    "mainConcept": "Frequency Counting",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/top-k-frequent-elements/](https://leetcode.com/problems/top-k-frequent-elements/"
  },
  {
    "title": "K Largest Elements",
    "difficulty": "Easy",
    "pattern": "Heap",
    "mainConcept": "Priority Queue",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/k-largest-elements-in-an-array/](https://www.geeksforgeeks.org/k-largest-elements-in-an-array/"
  },
  {
    "title": "Next Greater Element",
    "difficulty": "Medium",
    "pattern": "Monotonic Stack",
    "mainConcept": "Next Greater Logic",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/next-greater-element-i/](https://leetcode.com/problems/next-greater-element-i/"
  },
  {
    "title": "Kth Smallest Element in Unsorted Array",
    "difficulty": "Medium",
    "pattern": "Heap",
    "mainConcept": "Min Heap",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/kth-largest-element-in-an-array/](https://leetcode.com/problems/kth-largest-element-in-an-array/"
  },
  {
    "title": "Find Median in a Stream",
    "difficulty": "Hard",
    "pattern": "Heap",
    "mainConcept": "Running Median",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/find-median-from-data-stream/](https://leetcode.com/problems/find-median-from-data-stream/"
  },
  {
    "title": "Kth Smallest Number Again",
    "difficulty": "Medium",
    "pattern": "Binary Search",
    "mainConcept": "Range Queries",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/k-th-smallest-element-removing-integers-natural-numbers/](https://www.geeksforgeeks.org/k-th-smallest-element-removing-integers-natural-numbers/"
  },
  {
    "title": "Find K Closest Elements to a Given Value",
    "difficulty": "Medium",
    "pattern": "Heap / Two Pointers",
    "mainConcept": "Distance Comparison",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/find-k-closest-elements/](https://leetcode.com/problems/find-k-closest-elements/"
  },
  {
    "title": "K Anagrams",
    "difficulty": "Medium",
    "pattern": "Hashing",
    "mainConcept": "Frequency Matching",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/check-if-two-strings-are-k-anagrams-or-not/](https://www.geeksforgeeks.org/check-if-two-strings-are-k-anagrams-or-not/"
  },
  {
    "title": "Check if Array Elements are Consecutive",
    "difficulty": "Easy",
    "pattern": "Hashing",
    "mainConcept": "Set Validation",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/check-if-array-elements-are-consecutive/](https://www.geeksforgeeks.org/check-if-array-elements-are-consecutive/"
  },
  {
    "title": "Union and Intersection of Arrays",
    "difficulty": "Easy",
    "pattern": "Hashing",
    "mainConcept": "Set Operations",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/union-and-intersection-of-two-sorted-arrays-2/](https://www.geeksforgeeks.org/union-and-intersection-of-two-sorted-arrays-2/"
  },
  {
    "title": "Four Sum",
    "difficulty": "Medium",
    "pattern": "Hashing + Sorting",
    "mainConcept": "Quadruplet Search",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/4sum/](https://leetcode.com/problems/4sum/"
  },
  {
    "title": "Count Distinct Elements in Every Window of Size K",
    "difficulty": "Medium",
    "pattern": "Sliding Window + HashMap",
    "mainConcept": "Frequency Window",
    "priority": 5,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/count-distinct-elements-in-every-window-of-size-k/](https://www.geeksforgeeks.org/count-distinct-elements-in-every-window-of-size-k/"
  },
  {
    "title": "Largest Subarray with 0 Sum",
    "difficulty": "Medium",
    "pattern": "Prefix Sum + HashMap",
    "mainConcept": "Zero Sum Detection",
    "priority": 5,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/find-the-largest-subarray-with-0-sum/](https://www.geeksforgeeks.org/find-the-largest-subarray-with-0-sum/"
  },
  {
    "title": "Largest Subarray with Equal 0s and 1s",
    "difficulty": "Medium",
    "pattern": "Prefix Sum",
    "mainConcept": "Balance Tracking",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/largest-subarray-with-equal-number-of-0s-and-1s/](https://www.geeksforgeeks.org/largest-subarray-with-equal-number-of-0s-and-1s/"
  },
  {
    "title": "Array Pair Sum Divisibility Problem",
    "difficulty": "Medium",
    "pattern": "Hashing",
    "mainConcept": "Modular Arithmetic",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/check-if-an-array-can-be-divided-into-pairs-whose-sum-is-divisible-by-k/](https://www.geeksforgeeks.org/check-if-an-array-can-be-divided-into-pairs-whose-sum-is-divisible-by-k/"
  },
  {
    "title": "Sliding Window Maximum",
    "difficulty": "Hard",
    "pattern": "Monotonic Queue",
    "mainConcept": "Window Optimization",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/sliding-window-maximum/](https://leetcode.com/problems/sliding-window-maximum/"
  },
  {
    "title": "Smallest Positive Missing Number",
    "difficulty": "Hard",
    "pattern": "Array Indexing",
    "mainConcept": "Cyclic Placement",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/first-missing-positive/](https://leetcode.com/problems/first-missing-positive/"
  },
  {
    "title": "Find Surpasser Count of Each Element",
    "difficulty": "Hard",
    "pattern": "Merge Sort",
    "mainConcept": "Counting Technique",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/find-surpasser-count-of-each-element-in-array/](https://www.geeksforgeeks.org/find-surpasser-count-of-each-element-in-array/"
  },
  {
    "title": "Tournament Tree and Binary Heap",
    "difficulty": "Medium",
    "pattern": "Heap",
    "mainConcept": "Heap Structure",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/tournament-tree-and-binary-heap/](https://www.geeksforgeeks.org/tournament-tree-and-binary-heap/"
  },
  {
    "title": "Check for Palindrome in Stream",
    "difficulty": "Medium",
    "pattern": "Hashing",
    "mainConcept": "Rolling Hash",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/online-algorithm-for-checking-palindrome-in-a-stream/](https://www.geeksforgeeks.org/online-algorithm-for-checking-palindrome-in-a-stream/"
  },
  {
    "title": "Length of Largest Subarray with Contiguous Elements",
    "difficulty": "Medium",
    "pattern": "Hashing",
    "mainConcept": "Range Validation",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/length-largest-subarray-contiguous-elements-set-1/](https://www.geeksforgeeks.org/length-largest-subarray-contiguous-elements-set-1/"
  },
  {
    "title": "Group Anagrams Together",
    "difficulty": "Medium",
    "pattern": "Hashing",
    "mainConcept": "String Signature",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/group-anagrams/](https://leetcode.com/problems/group-anagrams/"
  },
  {
    "title": "Subarray Distinct Elements",
    "difficulty": "Medium",
    "pattern": "Sliding Window",
    "mainConcept": "Distinct Counting",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/count-distinct-elements-in-every-window-of-size-k/](https://www.geeksforgeeks.org/count-distinct-elements-in-every-window-of-size-k/"
  },
  {
    "title": "Find Recurring Sequence in Fraction",
    "difficulty": "Medium",
    "pattern": "HashMap",
    "mainConcept": "Cycle Detection",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/find-recurring-sequence-fraction/](https://www.geeksforgeeks.org/find-recurring-sequence-fraction/"
  },
  {
    "title": "K Maximum Sum Combinations from Two Arrays",
    "difficulty": "Hard",
    "pattern": "Heap",
    "mainConcept": "Best First Search",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/k-maximum-sum-combinations-two-arrays/](https://www.geeksforgeeks.org/k-maximum-sum-combinations-two-arrays/"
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

  console.log(`Successfully seeded ${questions.length} Heap and Hashing questions!`);
}
