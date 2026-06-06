import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function seedLinkedList() {
  console.log("Seeding Linked List questions...");

  const topic = await prisma.topic.findUnique({
    where: { slug: "linked-list" }
  });

  if (!topic) {
    throw new Error("Topic Linked List not found. Please run the root seeder first.");
  }

  const questions = [
  {
    "title": "Reverse Linked List",
    "difficulty": "Easy",
    "pattern": "Iterative / Recursion",
    "mainConcept": "Pointer Manipulation",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/reverse-linked-list/"
  },
  {
    "title": "Linked List Cycle",
    "difficulty": "Easy",
    "pattern": "Fast & Slow Pointer",
    "mainConcept": "Floyd Cycle Detection",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/linked-list-cycle/"
  },
  {
    "title": "Merge Two Sorted Lists",
    "difficulty": "Easy",
    "pattern": "Two Pointers",
    "mainConcept": "Merge Logic",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/merge-two-sorted-lists/"
  },
  {
    "title": "Delete Node in a Linked List",
    "difficulty": "Easy",
    "pattern": "Pointer Update",
    "mainConcept": "Node Deletion",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/delete-node-in-a-linked-list/"
  },
  {
    "title": "Remove Duplicates from Unsorted Linked List",
    "difficulty": "Medium",
    "pattern": "Hashing",
    "mainConcept": "Duplicate Removal",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/remove-duplicates-from-an-unsorted-linked-list/"
  },
  {
    "title": "Sort Linked List of 0s,1s,2s",
    "difficulty": "Medium",
    "pattern": "Counting",
    "mainConcept": "Linked List Sorting",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/sort-a-linked-list-of-0s-1s-or-2s/"
  },
  {
    "title": "Multiply Two Numbers Represented as Linked Lists",
    "difficulty": "Medium",
    "pattern": "Simulation",
    "mainConcept": "Number Processing",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/multiply-two-numbers-represented-linked-lists/"
  },
  {
    "title": "Remove Nth Node From End",
    "difficulty": "Medium",
    "pattern": "Two Pointers",
    "mainConcept": "Fast-Slow Gap",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/remove-nth-node-from-end-of-list/"
  },
  {
    "title": "Reorder List",
    "difficulty": "Medium",
    "pattern": "Split + Reverse + Merge",
    "mainConcept": "Linked List Manipulation",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/reorder-list/"
  },
  {
    "title": "Detect and Remove Loop",
    "difficulty": "Medium",
    "pattern": "Floyd Algorithm",
    "mainConcept": "Cycle Removal",
    "priority": 5,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/detect-and-remove-loop-in-a-linked-list/"
  },
  {
    "title": "Intersection of Two Linked Lists",
    "difficulty": "Medium",
    "pattern": "Two Pointers",
    "mainConcept": "Length Difference",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/intersection-of-two-linked-lists/"
  },
  {
    "title": "Flatten a Multilevel Linked List",
    "difficulty": "Hard",
    "pattern": "Recursion",
    "mainConcept": "Multi-level Flattening",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/flatten-a-linked-list/"
  },
  {
    "title": "Linked List Zig-Zag Fashion",
    "difficulty": "Medium",
    "pattern": "Rearrangement",
    "mainConcept": "Alternate Ordering",
    "priority": 2,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/linked-list-in-zig-zag-fashion/"
  },
  {
    "title": "Reverse Doubly Linked List",
    "difficulty": "Easy",
    "pattern": "Pointer Manipulation",
    "mainConcept": "DLL Reversal",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/reverse-a-doubly-linked-list/"
  },
  {
    "title": "Delete Nodes Having Greater Value on Right",
    "difficulty": "Hard",
    "pattern": "Reverse + Traversal",
    "mainConcept": "Dominating Elements",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/delete-nodes-which-have-a-greater-value-on-right-side/"
  },
  {
    "title": "Segregate Even and Odd Nodes",
    "difficulty": "Medium",
    "pattern": "Partitioning",
    "mainConcept": "Stable Rearrangement",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/segregate-even-and-odd-elements-in-a-linked-list/"
  },
  {
    "title": "Next Higher Value Node with Arbitrary Pointer",
    "difficulty": "Hard",
    "pattern": "Pointer Manipulation",
    "mainConcept": "Arbitrary Pointer",
    "priority": 2,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/populate-arbitrary-pointer/"
  },
  {
    "title": "Rearrange Linked List In Place",
    "difficulty": "Medium",
    "pattern": "Linked List Manipulation",
    "mainConcept": "Reordering",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/rearrange-a-given-linked-list-in-place/"
  },
  {
    "title": "Sort Bitonic Doubly Linked List",
    "difficulty": "Hard",
    "pattern": "DLL + Merge",
    "mainConcept": "Bitonic Sequence",
    "priority": 2,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/sort-the-bitonic-doubly-linked-list/"
  },
  {
    "title": "Merge K Sorted Lists",
    "difficulty": "Hard",
    "pattern": "Heap",
    "mainConcept": "Multi-way Merge",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/merge-k-sorted-lists/"
  },
  {
    "title": "Merge Sort for Linked List",
    "difficulty": "Hard",
    "pattern": "Divide & Conquer",
    "mainConcept": "Merge Sort",
    "priority": 5,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/merge-sort-for-linked-list/"
  },
  {
    "title": "Quick Sort on Linked List",
    "difficulty": "Hard",
    "pattern": "Divide & Conquer",
    "mainConcept": "Quick Sort",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/quicksort-on-singly-linked-list/"
  },
  {
    "title": "Sum of Two Linked Lists",
    "difficulty": "Medium",
    "pattern": "Simulation",
    "mainConcept": "Carry Handling",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/add-two-numbers/"
  },
  {
    "title": "Flattening a Linked List",
    "difficulty": "Hard",
    "pattern": "Recursion / Merge",
    "mainConcept": "Multi-level Merge",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/flattening-a-linked-list/"
  },
  {
    "title": "Clone Linked List with Random Pointer",
    "difficulty": "Hard",
    "pattern": "Hashing / Interweaving",
    "mainConcept": "Deep Copy",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/copy-list-with-random-pointer/"
  },
  {
    "title": "Subtract Two Numbers Represented as Linked Lists",
    "difficulty": "Medium",
    "pattern": "Simulation",
    "mainConcept": "Borrow Handling",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/subtract-two-numbers-represented-as-linked-lists/"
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

  console.log(`Successfully seeded ${questions.length} Linked List questions!`);
}
