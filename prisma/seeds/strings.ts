import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function seedStrings() {
  console.log("Seeding Strings questions...");

  const topic = await prisma.topic.findUnique({
    where: { slug: "strings" }
  });

  if (!topic) {
    throw new Error("Topic Strings not found. Please run the root seeder first.");
  }

  const questions = [
  {
    "title": "Valid Palindrome",
    "difficulty": "Easy",
    "pattern": "Two Pointers",
    "mainConcept": "String Traversal",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/valid-palindrome/"
  },
  {
    "title": "Valid Anagram",
    "difficulty": "Easy",
    "pattern": "Hashing",
    "mainConcept": "Character Frequency",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/valid-anagram/"
  },
  {
    "title": "Valid Parentheses",
    "difficulty": "Easy",
    "pattern": "Stack",
    "mainConcept": "Balanced Brackets",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/valid-parentheses/"
  },
  {
    "title": "Remove Consecutive Characters",
    "difficulty": "Easy",
    "pattern": "String Processing",
    "mainConcept": "Duplicate Removal",
    "priority": 2,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/remove-consecutive-duplicates-string/"
  },
  {
    "title": "Longest Common Prefix",
    "difficulty": "Easy",
    "pattern": "String Traversal",
    "mainConcept": "Prefix Matching",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/longest-common-prefix/"
  },
  {
    "title": "Convert a Sentence into its Equivalent Mobile Numeric Keypad Sequence",
    "difficulty": "Easy",
    "pattern": "Mapping",
    "mainConcept": "Character Mapping",
    "priority": 2,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/convert-sentence-equivalent-mobile-numeric-keypad-sequence/"
  },
  {
    "title": "Print all the Duplicates in the Input String",
    "difficulty": "Easy",
    "pattern": "Hashing",
    "mainConcept": "Frequency Counting",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/print-all-the-duplicates-in-the-input-string/"
  },
  {
    "title": "Longest Substring Without Repeating Characters",
    "difficulty": "Medium",
    "pattern": "Sliding Window",
    "mainConcept": "HashMap + Window",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/longest-substring-without-repeating-characters/"
  },
  {
    "title": "Longest Repeating Character Replacement",
    "difficulty": "Medium",
    "pattern": "Sliding Window",
    "mainConcept": "Variable Window",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/longest-repeating-character-replacement/"
  },
  {
    "title": "Group Anagrams",
    "difficulty": "Medium",
    "pattern": "Hashing",
    "mainConcept": "String Signature",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/group-anagrams/"
  },
  {
    "title": "Longest Palindromic Substring",
    "difficulty": "Medium",
    "pattern": "Expand Around Center",
    "mainConcept": "Palindrome Logic",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/longest-palindromic-substring/"
  },
  {
    "title": "Palindromic Substrings",
    "difficulty": "Medium",
    "pattern": "Expand Around Center",
    "mainConcept": "Palindrome Counting",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/palindromic-substrings/"
  },
  {
    "title": "Next Permutation",
    "difficulty": "Hard",
    "pattern": "Simulation",
    "mainConcept": "Permutation Logic",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/next-permutation/"
  },
  {
    "title": "Count Palindromic Subsequences",
    "difficulty": "Hard",
    "pattern": "Dynamic Programming",
    "mainConcept": "Subsequence Counting",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/count-palindromic-subsequence-given-string/"
  },
  {
    "title": "Smallest Window in a String Containing all the Characters of Another String",
    "difficulty": "Hard",
    "pattern": "Sliding Window",
    "mainConcept": "Minimum Window",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/minimum-window-substring/"
  },
  {
    "title": "Wildcard String Matching",
    "difficulty": "Hard",
    "pattern": "Dynamic Programming",
    "mainConcept": "Pattern Matching",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/wildcard-matching/"
  },
  {
    "title": "Longest Prefix Suffix",
    "difficulty": "Medium",
    "pattern": "KMP",
    "mainConcept": "LPS Array",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/longest-prefix-also-suffix/"
  },
  {
    "title": "Rabin-Karp Algorithm for Pattern Searching",
    "difficulty": "Hard",
    "pattern": "Rolling Hash",
    "mainConcept": "String Matching",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/rabin-karp-algorithm-for-pattern-searching/"
  },
  {
    "title": "Transform One String to Another using Minimum Number of Given Operation",
    "difficulty": "Hard",
    "pattern": "Greedy",
    "mainConcept": "String Transformation",
    "priority": 2,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/transform-one-string-to-another-using-minimum-number-of-given-operation/"
  },
  {
    "title": "Minimum Window Substring",
    "difficulty": "Hard",
    "pattern": "Sliding Window",
    "mainConcept": "Window Optimization",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/minimum-window-substring/"
  },
  {
    "title": "Boyer Moore Algorithm for Pattern Searching",
    "difficulty": "Hard",
    "pattern": "Pattern Matching",
    "mainConcept": "Bad Character Heuristic",
    "priority": 2,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/boyer-moore-algorithm-for-pattern-searching/"
  },
  {
    "title": "Word Wrap",
    "difficulty": "Hard",
    "pattern": "Dynamic Programming",
    "mainConcept": "Text Justification",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/word-wrap-problem-dp-19/"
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

  console.log(`Successfully seeded ${questions.length} Strings questions!`);
}
