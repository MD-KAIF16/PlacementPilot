import fs from 'fs';
import path from 'path';

function getPlatform(url) {
  if (url.includes('leetcode.com')) return 'LeetCode';
  if (url.includes('geeksforgeeks.org')) return 'GeeksForGeeks';
  if (url.includes('interviewbit.com')) return 'InterviewBit';
  return 'Unknown';
}

function parseArraysText() {
  const text = fs.readFileSync('arrays.txt', 'utf8');
  const lines = text.split('\n').filter(l => l.trim().length > 0);
  const questions = [];
  
  for (const line of lines) {
    const parts = line.split(' ');
    // This is a bit tricky due to spaces in titles. Let's look for http
    const linkMatch = line.match(/https?:\/\/[^\s]+/);
    if (!linkMatch) continue;
    const link = linkMatch[0];
    
    // Find stars
    const starMatch = line.match(/⭐+/);
    const priority = starMatch ? starMatch[0].length : 1;
    
    // Hardcoded parsing for Arrays text:
    // It usually goes: # Title Title Difficulty Pattern Concept Stars Link
    // We can extract difficulty:
    let difficulty = 'Medium';
    if (line.includes(' Easy ')) difficulty = 'Easy';
    if (line.includes(' Medium ')) difficulty = 'Medium';
    if (line.includes(' Medium-Hard ')) difficulty = 'Medium-Hard';
    if (line.includes(' Hard ')) difficulty = 'Hard';
    if (line.includes(' Very Hard ')) difficulty = 'Very Hard';
    
    // Let's just create a manual parser for arrays since it's 25 lines
    const titleEndIdx = line.indexOf(difficulty) - 1;
    const numberEndIdx = line.indexOf(' ');
    const title = line.substring(numberEndIdx + 1, titleEndIdx).trim();
    
    // Everything between difficulty and stars is pattern + concept
    const afterDiff = line.substring(line.indexOf(difficulty) + difficulty.length).trim();
    const patternConcept = afterDiff.substring(0, afterDiff.indexOf('⭐')).trim();
    
    // Let's just split pattern Concept roughly in half, or leave them generic if it's too hard
    const words = patternConcept.split(' ');
    const pattern = words.slice(0, Math.ceil(words.length / 2)).join(' ');
    const concept = words.slice(Math.ceil(words.length / 2)).join(' ');
    
    questions.push({
      title,
      difficulty,
      pattern: pattern || 'Array Logic',
      mainConcept: concept || 'Array Basics',
      priority,
      platform: getPlatform(link),
      externalLink: link
    });
  }
  return questions;
}

function parseMarkdownData() {
  const text = fs.readFileSync('data.md', 'utf8');
  const sections = text.split('<TOPIC_BREAK>');
  
  return sections.map(section => {
    const lines = section.split('\n').filter(l => l.trim().startsWith('|'));
    const questions = [];
    
    for (const line of lines) {
      const parts = line.split('|').map(s => s.trim()).filter((_, i, arr) => i > 0 && i < arr.length - 1);
      if (parts.length < 6) continue;
      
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
  });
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

const arraysQuestions = parseArraysText();
const mdQuestions = parseMarkdownData();

if (!fs.existsSync(path.join('prisma', 'seeds'))) {
  fs.mkdirSync(path.join('prisma', 'seeds'), { recursive: true });
}

writeSeeder('arrays.ts', 'Arrays', 'arrays', arraysQuestions);
writeSeeder('linked-list.ts', 'Linked List', 'linked-list', mdQuestions[0]);
writeSeeder('stack-queue.ts', 'Stack and Queue', 'stack-queue', mdQuestions[1]);
writeSeeder('searching-sorting.ts', 'Searching and Sorting', 'searching-sorting', mdQuestions[2]);
writeSeeder('backtracking.ts', 'Backtracking', 'backtracking', mdQuestions[3]);
writeSeeder('strings.ts', 'Strings', 'strings', mdQuestions[4]);
writeSeeder('matrix.ts', 'Matrix', 'matrix', mdQuestions[5]);
writeSeeder('greedy.ts', 'Greedy', 'greedy', mdQuestions[6]);
writeSeeder('binary-trees.ts', 'Binary Trees', 'binary-trees', mdQuestions[7]);

console.log("Seeder files generated successfully!");
