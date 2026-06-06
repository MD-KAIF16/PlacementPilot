import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function seedAptitude() {
  console.log("Seeding Aptitude Categories and Topics...");

  const categories = [
    {
      name: "Quantitative Aptitude",
      slug: "quant",
      order: 1,
      topics: [
        { name: "Number System", slug: "number-system", icon: "Hash", isPriority: false },
        { name: "Percentage", slug: "percentage", icon: "Percent", isPriority: true },
        { name: "Profit & Loss", slug: "profit-loss", icon: "TrendingUp", isPriority: true },
        { name: "Ratio & Proportion", slug: "ratio-proportion", icon: "DivideSquare", isPriority: false },
        { name: "Average", slug: "average", icon: "BarChart", isPriority: false },
        { name: "Simple Interest", slug: "simple-interest", icon: "Landmark", isPriority: false },
        { name: "Compound Interest", slug: "compound-interest", icon: "PiggyBank", isPriority: false },
        { name: "Time & Work", slug: "time-work", icon: "Clock", isPriority: true },
        { name: "Pipes & Cisterns", slug: "pipes-cisterns", icon: "Droplets", isPriority: false },
        { name: "Time Speed Distance", slug: "time-speed-distance", icon: "Gauge", isPriority: false },
        { name: "Boats & Streams", slug: "boats-streams", icon: "Ship", isPriority: false },
        { name: "Partnership", slug: "partnership", icon: "Handshake", isPriority: false },
        { name: "Ages", slug: "ages", icon: "CalendarDays", isPriority: false },
        { name: "Mixture & Alligation", slug: "mixture-alligation", icon: "Beaker", isPriority: false },
        { name: "Permutation & Combination", slug: "permutation-combination", icon: "Network", isPriority: false },
        { name: "Probability", slug: "probability", icon: "Dices", isPriority: false },
        { name: "Data Interpretation", slug: "data-interpretation", icon: "PieChart", isPriority: true },
        { name: "Quadratic Equations", slug: "quadratic-equations", icon: "FunctionSquare", isPriority: false },
        { name: "Simplification", slug: "simplification", icon: "Calculator", isPriority: false },
        { name: "Surds & Indices", slug: "surds-indices", icon: "Superscript", isPriority: false },
      ]
    },
    {
      name: "Logical Reasoning",
      slug: "reasoning",
      order: 2,
      topics: [
        { name: "Blood Relations", slug: "blood-relations", icon: "Users", isPriority: false },
        { name: "Direction Sense", slug: "direction-sense", icon: "Compass", isPriority: false },
        { name: "Coding Decoding", slug: "coding-decoding", icon: "Code", isPriority: true },
        { name: "Seating Arrangement", slug: "seating-arrangement", icon: "LayoutTemplate", isPriority: true },
        { name: "Circular Seating Arrangement", slug: "circular-seating-arrangement", icon: "CircleDot", isPriority: false },
        { name: "Linear Arrangement", slug: "linear-arrangement", icon: "AlignJustify", isPriority: false },
        { name: "Syllogism", slug: "syllogism", icon: "Waypoints", isPriority: true },
        { name: "Statement & Assumption", slug: "statement-assumption", icon: "MessageSquare", isPriority: false },
        { name: "Statement & Conclusion", slug: "statement-conclusion", icon: "CheckSquare", isPriority: false },
        { name: "Cause & Effect", slug: "cause-effect", icon: "ArrowRightLeft", isPriority: false },
        { name: "Analogy", slug: "analogy", icon: "Scaling", isPriority: false },
        { name: "Classification", slug: "classification", icon: "Blocks", isPriority: false },
        { name: "Puzzle Based Questions", slug: "puzzles", icon: "Puzzle", isPriority: true },
        { name: "Ranking & Order", slug: "ranking-order", icon: "ListOrdered", isPriority: false },
        { name: "Calendar", slug: "calendar", icon: "Calendar", isPriority: false },
        { name: "Clock", slug: "clock", icon: "Clock", isPriority: false },
        { name: "Input Output", slug: "input-output", icon: "ArrowRight", isPriority: false },
        { name: "Data Sufficiency", slug: "data-sufficiency", icon: "Database", isPriority: false },
      ]
    },
    {
      name: "Verbal Ability",
      slug: "verbal",
      order: 3,
      topics: [
        { name: "Reading Comprehension", slug: "reading-comprehension", icon: "BookOpen", isPriority: true },
        { name: "Cloze Test", slug: "cloze-test", icon: "TextSelect", isPriority: false },
        { name: "Para Jumbles", slug: "para-jumbles", icon: "Shuffle", isPriority: true },
        { name: "Sentence Rearrangement", slug: "sentence-rearrangement", icon: "ListTree", isPriority: false },
        { name: "Error Detection", slug: "error-detection", icon: "Strikethrough", isPriority: true },
        { name: "Sentence Improvement", slug: "sentence-improvement", icon: "PenLine", isPriority: false },
        { name: "Fill in the Blanks", slug: "fill-in-the-blanks", icon: "FormInput", isPriority: false },
        { name: "Active Passive Voice", slug: "active-passive-voice", icon: "Repeat", isPriority: false },
        { name: "Direct Indirect Speech", slug: "direct-indirect-speech", icon: "Quote", isPriority: false },
        { name: "Synonyms", slug: "synonyms", icon: "WholeWord", isPriority: false },
        { name: "Antonyms", slug: "antonyms", icon: "ArrowRightLeft", isPriority: false },
        { name: "Vocabulary Builder", slug: "vocabulary-builder", icon: "Languages", isPriority: false },
        { name: "One Word Substitution", slug: "one-word-substitution", icon: "LetterText", isPriority: false },
        { name: "Idioms & Phrases", slug: "idioms-phrases", icon: "MessageCircle", isPriority: false },
      ]
    }
  ];

  for (const cat of categories) {
    const category = await prisma.aptitudeCategory.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, order: cat.order },
      create: { name: cat.name, slug: cat.slug, order: cat.order },
    });

    for (const top of cat.topics) {
      await prisma.aptitudeTopic.upsert({
        where: { slug: top.slug },
        update: { name: top.name, icon: top.icon, isPriority: top.isPriority, categoryId: category.id },
        create: { name: top.name, slug: top.slug, icon: top.icon, isPriority: top.isPriority, categoryId: category.id },
      });
    }
    console.log(`Seeded category: ${cat.name} with ${cat.topics.length} topics`);
  }

  console.log("Seeding Mock Test definitions...");
  const tests = [
    { company: "TCS NQT", title: "TCS NQT National Qualifier Test", durationMinutes: 180, totalQuestions: 92 },
    { company: "Infosys", title: "Infosys Certification Exam", durationMinutes: 100, totalQuestions: 54 },
    { company: "Accenture", title: "Accenture Cognitive Assessment", durationMinutes: 90, totalQuestions: 90 },
    { company: "Cognizant", title: "Cognizant GenC Aptitude", durationMinutes: 100, totalQuestions: 80 },
    { company: "Wipro", title: "Wipro NLTH", durationMinutes: 128, totalQuestions: 64 },
    { company: "Capgemini", title: "Capgemini Excellence Assessment", durationMinutes: 100, totalQuestions: 50 },
  ];

  for (const test of tests) {
    await prisma.mockTest.upsert({
      where: { company: test.company },
      update: test,
      create: test,
    });
  }
  
  console.log(`Seeded ${tests.length} mock tests!`);
}
