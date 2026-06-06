import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function seedSegmentTrees() {
  console.log("Seeding Segment Trees questions...");

  const topic = await prisma.topic.findUnique({
    where: { slug: "segment-trees" }
  });

  if (!topic) {
    throw new Error("Topic Segment Trees not found. Please run the root seeder first.");
  }

  const questions = [
  {
    "title": "Range Sum Query",
    "difficulty": "Hard",
    "pattern": "Segment Tree",
    "mainConcept": "Range Query",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/range-sum-query-mutable/](https://leetcode.com/problems/range-sum-query-mutable/"
  },
  {
    "title": "Range Minimum Query",
    "difficulty": "Hard",
    "pattern": "Segment Tree",
    "mainConcept": "Range Minimum",
    "priority": 5,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/segment-tree-set-1-range-minimum-query/](https://www.geeksforgeeks.org/segment-tree-set-1-range-minimum-query/"
  },
  {
    "title": "Range Sum Query Mutable",
    "difficulty": "Hard",
    "pattern": "Segment Tree",
    "mainConcept": "Updates + Queries",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/range-sum-query-mutable/](https://leetcode.com/problems/range-sum-query-mutable/"
  },
  {
    "title": "Create Sorted Array Through Instructions",
    "difficulty": "Hard",
    "pattern": "Fenwick Tree / Segment Tree",
    "mainConcept": "Order Statistics",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/create-sorted-array-through-instructions/](https://leetcode.com/problems/create-sorted-array-through-instructions/"
  },
  {
    "title": "Count of Range Sum",
    "difficulty": "Hard",
    "pattern": "Segment Tree",
    "mainConcept": "Prefix Sum Queries",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/count-of-range-sum/](https://leetcode.com/problems/count-of-range-sum/"
  },
  {
    "title": "Count of Smaller Numbers After Self",
    "difficulty": "Hard",
    "pattern": "Fenwick Tree / Segment Tree",
    "mainConcept": "Coordinate Compression",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/count-of-smaller-numbers-after-self/](https://leetcode.com/problems/count-of-smaller-numbers-after-self/"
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

  console.log(`Successfully seeded ${questions.length} Segment Trees questions!`);
}
