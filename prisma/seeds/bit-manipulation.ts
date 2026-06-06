import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function seedBitManipulation() {
  console.log("Seeding Bit Manipulation questions...");

  const topic = await prisma.topic.findUnique({
    where: { slug: "bit-manipulation" }
  });

  if (!topic) {
    throw new Error("Topic Bit Manipulation not found. Please run the root seeder first.");
  }

  const questions = [
  {
    "title": "Count Set Bits in an Integer",
    "difficulty": "Easy",
    "pattern": "Bit Manipulation",
    "mainConcept": "Bit Counting",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/number-of-1-bits/](https://leetcode.com/problems/number-of-1-bits/"
  },
  {
    "title": "Find the Two Non-Repeating Elements",
    "difficulty": "Medium",
    "pattern": "XOR",
    "mainConcept": "Unique Elements",
    "priority": 5,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/find-two-non-repeating-elements-in-an-array-of-repeating-elements/](https://www.geeksforgeeks.org/find-two-non-repeating-elements-in-an-array-of-repeating-elements/"
  },
  {
    "title": "Program to Find Whether Number is Power of Two",
    "difficulty": "Easy",
    "pattern": "Bit Tricks",
    "mainConcept": "Power Check",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/power-of-two/](https://leetcode.com/problems/power-of-two/"
  },
  {
    "title": "Find Position of the Only Set Bit",
    "difficulty": "Easy",
    "pattern": "Bit Manipulation",
    "mainConcept": "Set Bit Detection",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/find-position-of-the-only-set-bit/](https://www.geeksforgeeks.org/find-position-of-the-only-set-bit/"
  },
  {
    "title": "Count Number of Bits to Flip",
    "difficulty": "Easy",
    "pattern": "XOR",
    "mainConcept": "Bit Difference",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/minimum-bit-flips-to-convert-number/](https://leetcode.com/problems/minimum-bit-flips-to-convert-number/"
  },
  {
    "title": "Count Total Set Bits from 1 to N",
    "difficulty": "Hard",
    "pattern": "DP + Bits",
    "mainConcept": "Bit Counting",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/count-total-set-bits-in-all-numbers-from-1-to-n/](https://www.geeksforgeeks.org/count-total-set-bits-in-all-numbers-from-1-to-n/"
  },
  {
    "title": "Copy Set Bits in a Range",
    "difficulty": "Medium",
    "pattern": "Bit Masking",
    "mainConcept": "Range Operations",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/copy-set-bits-in-a-range/](https://www.geeksforgeeks.org/copy-set-bits-in-a-range/"
  },
  {
    "title": "Divide Two Integers Without Using Division",
    "difficulty": "Hard",
    "pattern": "Bit Manipulation",
    "mainConcept": "Bit Arithmetic",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/divide-two-integers/](https://leetcode.com/problems/divide-two-integers/"
  },
  {
    "title": "Power Set",
    "difficulty": "Medium",
    "pattern": "Bitmasking",
    "mainConcept": "Subset Generation",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/subsets/](https://leetcode.com/problems/subsets/"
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

  console.log(`Successfully seeded ${questions.length} Bit Manipulation questions!`);
}
