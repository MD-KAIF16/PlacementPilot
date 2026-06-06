import fs from 'fs';
import path from 'path';

function getPlatform(url) {
  if (url.includes('leetcode.com')) return 'LeetCode';
  if (url.includes('geeksforgeeks.org')) return 'GeeksForGeeks';
  if (url.includes('interviewbit.com')) return 'InterviewBit';
  if (url.includes('hackerrank.com')) return 'HackerRank';
  return 'Unknown';
}

function parseMarkdownData(filename) {
  const text = fs.readFileSync(filename, 'utf8');
  const lines = text.split('\n').filter(l => l.trim().startsWith('|'));
  const questions = [];
  
  for (const line of lines) {
    const parts = line.split('|').map(s => s.trim()).filter((_, i, arr) => i > 0 && i < arr.length - 1);
    // Ignore header
    if (parts.length < 6 || parts[1] === 'Question' || parts[1].includes('---')) continue;
    
    const title = parts[1];
    const difficulty = parts[2];
    const pattern = parts[3];
    const mainConcept = parts[4];
    const priorityStr = parts[5];
    const priority = (priorityStr.match(/⭐/g) || []).length;
    
    // The link might be wrapped in markdown
    let linkRaw = parts[6];
    let linkMatch = linkRaw.match(/https?:\/\/[^\s\)]+/);
    let link = linkMatch ? linkMatch[0] : '';
    if (link.endsWith(']')) link = link.slice(0, -1);
    
    questions.push({
      title,
      difficulty,
      pattern,
      mainConcept,
      priority,
      platform: getPlatform(link),
      externalLink: link
    });
  }
  return questions;
}

function writeSeeder(filename, topicName, topicSlug, questions) {
  const content = `import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function seed${topicName.replace(/[^a-zA-Z0-9]/g, '')}() {
  console.log("Seeding ${topicName} questions...");

  const topic = await prisma.topic.findUnique({
    where: { slug: "${topicSlug}" }
  });

  if (!topic) {
    throw new Error("Topic ${topicName} not found. Please run the root seeder first.");
  }

  const questions = ${JSON.stringify(questions, null, 2)};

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

  console.log(\`Successfully seeded \${questions.length} ${topicName} questions!\`);
}
`;

  fs.writeFileSync(path.join('prisma', 'seeds', filename), content);
}

const dpQuestions = parseMarkdownData('raw-dp.md');
writeSeeder('dynamic-programming.ts', 'Dynamic Programming', 'dynamic-programming', dpQuestions);

const bitQuestions = parseMarkdownData('raw-bit.md');
writeSeeder('bit-manipulation.ts', 'Bit Manipulation', 'bit-manipulation', bitQuestions);

const segmentQuestions = parseMarkdownData('raw-segment.md');
writeSeeder('segment-trees.ts', 'Segment Trees', 'segment-trees', segmentQuestions);

console.log("Phase 3.9 Seeder files generated successfully!");
