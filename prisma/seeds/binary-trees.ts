import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function seedBinaryTrees() {
  console.log("Seeding Binary Trees questions...");

  const topic = await prisma.topic.findUnique({
    where: { slug: "binary-trees" }
  });

  if (!topic) {
    throw new Error("Topic Binary Trees not found. Please run the root seeder first.");
  }

  const questions = [
  {
    "title": "Maximum Depth of Binary Tree",
    "difficulty": "Easy",
    "pattern": "DFS",
    "mainConcept": "Tree Height",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/maximum-depth-of-binary-tree/"
  },
  {
    "title": "Reverse Level Order Traversal",
    "difficulty": "Easy",
    "pattern": "BFS",
    "mainConcept": "Level Traversal",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/reverse-level-order-traversal/"
  },
  {
    "title": "Subtree of Another Tree",
    "difficulty": "Easy",
    "pattern": "DFS",
    "mainConcept": "Tree Comparison",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/subtree-of-another-tree/"
  },
  {
    "title": "Invert Binary Tree",
    "difficulty": "Easy",
    "pattern": "DFS",
    "mainConcept": "Tree Manipulation",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/invert-binary-tree/"
  },
  {
    "title": "Binary Tree Level Order Traversal",
    "difficulty": "Easy",
    "pattern": "BFS",
    "mainConcept": "Level Traversal",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/binary-tree-level-order-traversal/"
  },
  {
    "title": "Left View of Binary Tree",
    "difficulty": "Medium",
    "pattern": "BFS/DFS",
    "mainConcept": "Visible Nodes",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/left-view-binary-tree/"
  },
  {
    "title": "Right View of Binary Tree",
    "difficulty": "Medium",
    "pattern": "BFS/DFS",
    "mainConcept": "Visible Nodes",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/right-view-binary-tree/"
  },
  {
    "title": "ZigZag Tree Traversal",
    "difficulty": "Medium",
    "pattern": "BFS",
    "mainConcept": "Alternate Levels",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/"
  },
  {
    "title": "Mirror Binary Tree",
    "difficulty": "Easy",
    "pattern": "DFS",
    "mainConcept": "Tree Reflection",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/create-a-mirror-tree-from-the-given-binary-tree/"
  },
  {
    "title": "Leaf at Same Level",
    "difficulty": "Medium",
    "pattern": "DFS",
    "mainConcept": "Tree Validation",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/check-leaves-level/"
  },
  {
    "title": "Check for Balanced Tree",
    "difficulty": "Easy",
    "pattern": "DFS",
    "mainConcept": "Height Balance",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/balanced-binary-tree/"
  },
  {
    "title": "Transform to Sum Tree",
    "difficulty": "Medium",
    "pattern": "Postorder DFS",
    "mainConcept": "Tree Transformation",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/convert-a-given-tree-to-sum-tree/"
  },
  {
    "title": "Check if Tree is Isomorphic",
    "difficulty": "Medium",
    "pattern": "DFS",
    "mainConcept": "Structure Matching",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/tree-isomorphism-problem/"
  },
  {
    "title": "Same Tree",
    "difficulty": "Easy",
    "pattern": "DFS",
    "mainConcept": "Tree Equality",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/same-tree/"
  },
  {
    "title": "Construct Tree from Preorder and Inorder",
    "difficulty": "Medium",
    "pattern": "Recursion",
    "mainConcept": "Tree Construction",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/"
  },
  {
    "title": "Height of Binary Tree",
    "difficulty": "Easy",
    "pattern": "DFS",
    "mainConcept": "Tree Basics",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/write-a-c-program-to-find-the-maximum-depth-or-height-of-a-tree/"
  },
  {
    "title": "Diameter of Binary Tree",
    "difficulty": "Medium",
    "pattern": "DFS",
    "mainConcept": "Longest Path",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/diameter-of-binary-tree/"
  },
  {
    "title": "Top View of Binary Tree",
    "difficulty": "Hard",
    "pattern": "BFS + HashMap",
    "mainConcept": "Horizontal Distance",
    "priority": 5,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/top-view-of-binary-tree/"
  },
  {
    "title": "Bottom View of Binary Tree",
    "difficulty": "Hard",
    "pattern": "BFS + HashMap",
    "mainConcept": "Horizontal Distance",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/bottom-view-of-binary-tree/"
  },
  {
    "title": "Diagonal Traversal",
    "difficulty": "Hard",
    "pattern": "DFS/BFS",
    "mainConcept": "Diagonal Mapping",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/diagonal-traversal-of-binary-tree/"
  },
  {
    "title": "Boundary Traversal",
    "difficulty": "Hard",
    "pattern": "DFS",
    "mainConcept": "Boundary Nodes",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/boundary-traversal-of-binary-tree/"
  },
  {
    "title": "Construct Tree from String with Brackets",
    "difficulty": "Hard",
    "pattern": "Recursion",
    "mainConcept": "String Parsing",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/construct-binary-tree-string-bracket-representation/"
  },
  {
    "title": "Binary Tree to BST",
    "difficulty": "Hard",
    "pattern": "Inorder Traversal",
    "mainConcept": "Tree Conversion",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/binary-tree-to-binary-search-tree-conversion/"
  },
  {
    "title": "Duplicate Subtree in Binary Tree",
    "difficulty": "Hard",
    "pattern": "Hashing + DFS",
    "mainConcept": "Subtree Detection",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/check-binary-tree-contains-duplicate-subtrees-size-2/"
  },
  {
    "title": "Check if a Given Graph is Tree or Not",
    "difficulty": "Medium",
    "pattern": "DFS/Union Find",
    "mainConcept": "Connectivity",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/check-given-graph-tree/"
  },
  {
    "title": "Lowest Common Ancestor (Binary Tree)",
    "difficulty": "Hard",
    "pattern": "DFS",
    "mainConcept": "Ancestor Search",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/"
  },
  {
    "title": "Minimum Distance Between Two Nodes",
    "difficulty": "Medium",
    "pattern": "LCA",
    "mainConcept": "Tree Distance",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/find-distance-between-two-nodes-of-a-binary-tree/"
  },
  {
    "title": "Duplicate Subtrees",
    "difficulty": "Hard",
    "pattern": "Serialization",
    "mainConcept": "Subtree Matching",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/find-duplicate-subtrees/"
  },
  {
    "title": "Kth Ancestor of a Node",
    "difficulty": "Hard",
    "pattern": "DFS",
    "mainConcept": "Ancestor Tracking",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/k-th-ancestor-node-binary-tree-set-2/"
  },
  {
    "title": "Binary Tree Maximum Path Sum",
    "difficulty": "Hard",
    "pattern": "DFS",
    "mainConcept": "Global Maximum",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/binary-tree-maximum-path-sum/"
  },
  {
    "title": "Serialize and Deserialize Binary Tree",
    "difficulty": "Hard",
    "pattern": "DFS/BFS",
    "mainConcept": "Tree Encoding",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/"
  },
  {
    "title": "Binary Tree to DLL",
    "difficulty": "Hard",
    "pattern": "Inorder Traversal",
    "mainConcept": "DLL Conversion",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/convert-binary-tree-to-doubly-linked-list/"
  },
  {
    "title": "Print All K-Sum Paths in a Binary Tree",
    "difficulty": "Hard",
    "pattern": "Prefix Sum + DFS",
    "mainConcept": "Path Tracking",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/print-k-sum-paths-binary-tree/"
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

  console.log(`Successfully seeded ${questions.length} Binary Trees questions!`);
}
