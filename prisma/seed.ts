import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  const hashedPassword = await bcrypt.hash("password123", 10);

  const testUser = await prisma.user.upsert({
    where: { email: "test@example.com" },
    update: {},
    create: {
      name: "Test Student",
      email: "test@example.com",
      hashedPassword,
      college: "Global Tech University",
      branch: "Computer Science",
      graduationYear: 2026,
      onboardingCompleted: true,
      profileStats: {
        create: {
          placementScore: 85,
          currentStreak: 5,
          dsaProgress: 40,
          aptitudeProgress: 60,
          interviewProgress: 20,
          resumeScore: 75,
          totalSolved: 120,
        }
      },
      settings: {
        create: {
          notificationsEnabled: true,
          darkMode: true,
        }
      },
      progress: {
        create: {
          totalQuestionsSolved: 120,
          totalQuestionsAttempted: 150,
          dsaProgress: 40,
          aptitudeProgress: 60,
          interviewProgress: 20,
        }
      },
      dashboardActivity: {
        create: [
          {
            activityType: "PROBLEM_SOLVED",
            description: "Solved 'Two Sum' in DSA module",
          },
          {
            activityType: "MOCK_INTERVIEW",
            description: "Completed System Design Mock Interview",
          }
        ]
      }
    },
  });

  const topics = [
    { name: 'Arrays', slug: 'arrays', totalQuestions: 25, icon: 'LayoutList' },
    { name: 'Strings', slug: 'strings', totalQuestions: 22, icon: 'Type' },
    { name: 'Linked List', slug: 'linked-list', totalQuestions: 26, icon: 'Link' },
    { name: 'Stack and Queue', slug: 'stack-and-queue', totalQuestions: 26, icon: 'Layers' },
    { name: 'Recursion', slug: 'recursion', totalQuestions: 0, icon: 'Repeat' },
    { name: 'Binary Search', slug: 'binary-search', totalQuestions: 0, icon: 'SearchCode' },
    { name: 'Maths / Number Theory', slug: 'maths', totalQuestions: 0, icon: 'Calculator' },
    { name: 'Searching and Sorting', slug: 'searching-and-sorting', totalQuestions: 23, icon: 'Search' },
    { name: 'Matrix', slug: 'matrix', totalQuestions: 10, icon: 'Grid' },
    { name: 'Backtracking', slug: 'backtracking', totalQuestions: 21, icon: 'CornerUpLeft' },
    { name: 'Greedy', slug: 'greedy', totalQuestions: 22, icon: 'Zap' },
    { name: 'Bit Manipulation', slug: 'bit-manipulation', totalQuestions: 9, icon: 'Binary' },
    { name: 'Binary Trees', slug: 'binary-trees', totalQuestions: 33, icon: 'GitMerge' },
    { name: 'Binary Search Trees', slug: 'bst', totalQuestions: 0, icon: 'Binary' },
    { name: 'Heap & Hashing', slug: 'heap-hashing', totalQuestions: 27, icon: 'Hash' },
    { name: 'Graphs', slug: 'graphs', totalQuestions: 34, icon: 'Share2' },
    { name: 'Trie', slug: 'trie', totalQuestions: 0, icon: 'Text' },
    { name: 'Disjoint Set Union', slug: 'dsu', totalQuestions: 0, icon: 'Group' },
    { name: 'Dynamic Programming', slug: 'dynamic-programming', totalQuestions: 49, icon: 'Cpu' },
    { name: 'Segment Trees', slug: 'segment-trees', totalQuestions: 6, icon: 'Network' },
  ];

  for (const topic of topics) {
    await prisma.topic.upsert({
      where: { slug: topic.slug },
      update: {},
      create: {
        name: topic.name,
        slug: topic.slug,
        icon: topic.icon,
        totalQuestions: 0,
      },
    });
  }

  // Run all topic seeders
  const { seedArrays } = await import("./seeds/arrays");
  await seedArrays();
  
  const { seedLinkedList } = await import("./seeds/linked-list");
  await seedLinkedList();
  
  const { seedStackandQueue } = await import("./seeds/stack-queue");
  await seedStackandQueue();
  
  const { seedSearchingandSorting } = await import("./seeds/searching-sorting");
  await seedSearchingandSorting();
  
  const { seedBacktracking } = await import("./seeds/backtracking");
  await seedBacktracking();
  
  const { seedStrings } = await import("./seeds/strings");
  await seedStrings();
  
  const { seedMatrix } = await import("./seeds/matrix");
  await seedMatrix();
  
  const { seedGreedy } = await import("./seeds/greedy");
  await seedGreedy();
  
  const { seedBinaryTrees } = await import("./seeds/binary-trees");
  await seedBinaryTrees();

  const { seedHeapandHashing } = await import("./seeds/heap-hashing");
  await seedHeapandHashing();

  const { seedGraphs } = await import("./seeds/graphs");
  await seedGraphs();

  const { seedDynamicProgramming } = await import("./seeds/dynamic-programming");
  await seedDynamicProgramming();

  const { seedBitManipulation } = await import("./seeds/bit-manipulation");
  await seedBitManipulation();

  const { seedSegmentTrees } = await import("./seeds/segment-trees");
  await seedSegmentTrees();

  const { seedAptitude } = await import("./seeds/aptitude");
  await seedAptitude();

  console.log("Database seeded successfully!");
  console.log("Test User Details:");
  console.log(`Email: ${testUser.email}`);
  console.log(`Password: password123`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
