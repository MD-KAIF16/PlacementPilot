import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const topicsToRestore = [
  { name: "Recursion", slug: "recursion", icon: "Repeat" },
  { name: "Binary Search", slug: "binary-search", icon: "Search" },
  { name: "Maths / Number Theory", slug: "maths", icon: "Calculator" },
  { name: "BST", slug: "bst", icon: "Binary" },
  { name: "Trie", slug: "trie", icon: "Network" },
  { name: "Disjoint Set Union", slug: "dsu", icon: "Layers" },
];

async function restore() {
  for (const t of topicsToRestore) {
    await prisma.topic.upsert({
      where: { slug: t.slug },
      update: {},
      create: {
        name: t.name,
        slug: t.slug,
        icon: t.icon,
        totalQuestions: 0
      }
    });
  }
  console.log("Restored topics");
}

restore().catch(console.error).finally(() => prisma.$disconnect());
