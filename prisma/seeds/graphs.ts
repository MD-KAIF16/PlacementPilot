import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function seedGraphs() {
  console.log("Seeding Graphs questions...");

  const topic = await prisma.topic.findUnique({
    where: { slug: "graphs" }
  });

  if (!topic) {
    throw new Error("Topic Graphs not found. Please run the root seeder first.");
  }

  const questions = [
  {
    "title": "BFS",
    "difficulty": "Easy",
    "pattern": "Graph Traversal",
    "mainConcept": "Breadth First Search",
    "priority": 5,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/breadth-first-search-or-bfs-for-a-graph/](https://www.geeksforgeeks.org/breadth-first-search-or-bfs-for-a-graph/"
  },
  {
    "title": "DFS",
    "difficulty": "Easy",
    "pattern": "Graph Traversal",
    "mainConcept": "Depth First Search",
    "priority": 5,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/depth-first-search-or-dfs-for-a-graph/](https://www.geeksforgeeks.org/depth-first-search-or-dfs-for-a-graph/"
  },
  {
    "title": "Flood Fill Algorithm",
    "difficulty": "Medium",
    "pattern": "DFS/BFS",
    "mainConcept": "Connected Components",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/flood-fill/](https://leetcode.com/problems/flood-fill/"
  },
  {
    "title": "Number of Triangles",
    "difficulty": "Medium",
    "pattern": "Graph Theory",
    "mainConcept": "Cycle Counting",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/number-of-triangles-in-a-undirected-graph/](https://www.geeksforgeeks.org/number-of-triangles-in-a-undirected-graph/"
  },
  {
    "title": "Detect Cycle in Undirected Graph",
    "difficulty": "Medium",
    "pattern": "DFS / Union Find",
    "mainConcept": "Cycle Detection",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/graph-valid-tree/](https://leetcode.com/problems/graph-valid-tree/"
  },
  {
    "title": "Detect Cycle in Directed Graph",
    "difficulty": "Medium",
    "pattern": "DFS",
    "mainConcept": "Back Edge Detection",
    "priority": 5,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/detect-cycle-in-a-graph/](https://www.geeksforgeeks.org/detect-cycle-in-a-graph/"
  },
  {
    "title": "Rat in a Maze Problem",
    "difficulty": "Medium",
    "pattern": "Backtracking",
    "mainConcept": "Path Search",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/rat-in-a-maze/](https://www.geeksforgeeks.org/rat-in-a-maze/"
  },
  {
    "title": "Steps by Knight",
    "difficulty": "Medium",
    "pattern": "BFS",
    "mainConcept": "Shortest Path",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/minimum-steps-reach-target-knight/](https://www.geeksforgeeks.org/minimum-steps-reach-target-knight/"
  },
  {
    "title": "Clone Graph",
    "difficulty": "Medium",
    "pattern": "DFS/BFS",
    "mainConcept": "Graph Copy",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/clone-graph/](https://leetcode.com/problems/clone-graph/"
  },
  {
    "title": "Number of Operations to Make Network Connected",
    "difficulty": "Medium",
    "pattern": "DFS / Union Find",
    "mainConcept": "Connected Components",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/number-of-operations-to-make-network-connected/](https://leetcode.com/problems/number-of-operations-to-make-network-connected/"
  },
  {
    "title": "Dijkstra Algorithm",
    "difficulty": "Hard",
    "pattern": "Shortest Path",
    "mainConcept": "Greedy + Heap",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/network-delay-time/](https://leetcode.com/problems/network-delay-time/"
  },
  {
    "title": "Topological Sort",
    "difficulty": "Medium",
    "pattern": "DAG",
    "mainConcept": "Dependency Ordering",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/course-schedule-ii/](https://leetcode.com/problems/course-schedule-ii/"
  },
  {
    "title": "Oliver and the Game",
    "difficulty": "Hard",
    "pattern": "Trees + DFS",
    "mainConcept": "Ancestor Queries",
    "priority": 3,
    "platform": "HackerRank",
    "externalLink": "https://www.hackerrank.com/challenges/kittys-calculations-on-a-tree](https://www.hackerrank.com/challenges/kittys-calculations-on-a-tree"
  },
  {
    "title": "Minimum Time Required by Each Job",
    "difficulty": "Hard",
    "pattern": "DAG",
    "mainConcept": "Scheduling",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/minimum-time-taken-by-each-job-to-be-completed-given-by-a-directed-acyclic-graph/](https://www.geeksforgeeks.org/minimum-time-taken-by-each-job-to-be-completed-given-by-a-directed-acyclic-graph/"
  },
  {
    "title": "Find Whether Path Exists",
    "difficulty": "Medium",
    "pattern": "DFS/BFS",
    "mainConcept": "Reachability",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/find-whether-path-exists-two-cells-matrix/](https://www.geeksforgeeks.org/find-whether-path-exists-two-cells-matrix/"
  },
  {
    "title": "Prims Algorithm",
    "difficulty": "Hard",
    "pattern": "MST",
    "mainConcept": "Minimum Spanning Tree",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/min-cost-to-connect-all-points/](https://leetcode.com/problems/min-cost-to-connect-all-points/"
  },
  {
    "title": "Negative Weight Cycle",
    "difficulty": "Hard",
    "pattern": "Bellman Ford",
    "mainConcept": "Cycle Detection",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/detect-negative-cycle-graph-bellman-ford/](https://www.geeksforgeeks.org/detect-negative-cycle-graph-bellman-ford/"
  },
  {
    "title": "Floyd Warshall",
    "difficulty": "Hard",
    "pattern": "All Pairs Shortest Path",
    "mainConcept": "Dynamic Programming",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/floyd-warshall-algorithm-dp-16/](https://www.geeksforgeeks.org/floyd-warshall-algorithm-dp-16/"
  },
  {
    "title": "Graph Coloring",
    "difficulty": "Hard",
    "pattern": "Backtracking",
    "mainConcept": "Coloring Constraint",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/m-coloring-problem/](https://www.geeksforgeeks.org/m-coloring-problem/"
  },
  {
    "title": "Snake and Ladder",
    "difficulty": "Medium",
    "pattern": "BFS",
    "mainConcept": "State Graph",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/snake-ladder-problem-2/](https://www.geeksforgeeks.org/snake-ladder-problem-2/"
  },
  {
    "title": "Kosaraju Algorithm",
    "difficulty": "Hard",
    "pattern": "SCC",
    "mainConcept": "Strongly Connected Components",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/kosarajus-algorithm-in-c/](https://www.geeksforgeeks.org/kosarajus-algorithm-in-c/"
  },
  {
    "title": "Journey to the Moon",
    "difficulty": "Medium",
    "pattern": "DFS",
    "mainConcept": "Connected Components",
    "priority": 4,
    "platform": "HackerRank",
    "externalLink": "https://www.hackerrank.com/challenges/journey-to-the-moon](https://www.hackerrank.com/challenges/journey-to-the-moon"
  },
  {
    "title": "Vertex Cover",
    "difficulty": "Hard",
    "pattern": "Graph Theory",
    "mainConcept": "Coverage Optimization",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/introduction-and-approximate-solution-for-vertex-cover-problem/](https://www.geeksforgeeks.org/introduction-and-approximate-solution-for-vertex-cover-problem/"
  },
  {
    "title": "M Coloring Problem",
    "difficulty": "Hard",
    "pattern": "Backtracking",
    "mainConcept": "Graph Coloring",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/m-coloring-problem/](https://www.geeksforgeeks.org/m-coloring-problem/"
  },
  {
    "title": "Cheapest Flights Within K Stops",
    "difficulty": "Hard",
    "pattern": "Shortest Path",
    "mainConcept": "Modified Dijkstra",
    "priority": 5,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/cheapest-flights-within-k-stops/](https://leetcode.com/problems/cheapest-flights-within-k-stops/"
  },
  {
    "title": "Find if Path Exists in Graph",
    "difficulty": "Easy",
    "pattern": "DFS/BFS",
    "mainConcept": "Reachability",
    "priority": 4,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/find-if-path-exists-in-graph/](https://leetcode.com/problems/find-if-path-exists-in-graph/"
  },
  {
    "title": "Alien Dictionary",
    "difficulty": "Hard",
    "pattern": "Topological Sort",
    "mainConcept": "Character Ordering",
    "priority": 5,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/given-sorted-dictionary-find-precedence-characters/](https://www.geeksforgeeks.org/given-sorted-dictionary-find-precedence-characters/"
  },
  {
    "title": "Kruskal MST",
    "difficulty": "Hard",
    "pattern": "Union Find",
    "mainConcept": "Minimum Spanning Tree",
    "priority": 5,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/kruskals-minimum-spanning-tree-algorithm-greedy-algo-2/](https://www.geeksforgeeks.org/kruskals-minimum-spanning-tree-algorithm-greedy-algo-2/"
  },
  {
    "title": "Total Number of Spanning Trees",
    "difficulty": "Hard",
    "pattern": "Matrix Tree Theorem",
    "mainConcept": "Combinatorics",
    "priority": 2,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/total-number-spanning-trees-graph/](https://www.geeksforgeeks.org/total-number-spanning-trees-graph/"
  },
  {
    "title": "Find Longest Path in Directed Acyclic Graph",
    "difficulty": "Hard",
    "pattern": "DAG DP",
    "mainConcept": "Longest Path",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/find-longest-path-directed-acyclic-graph/](https://www.geeksforgeeks.org/find-longest-path-directed-acyclic-graph/"
  },
  {
    "title": "Two Clique Problem",
    "difficulty": "Hard",
    "pattern": "Graph Coloring",
    "mainConcept": "Complement Graph",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/two-clique-problem-check-graph-can-divided-two-cliques/](https://www.geeksforgeeks.org/two-clique-problem-check-graph-can-divided-two-cliques/"
  },
  {
    "title": "Minimize Cash Flow",
    "difficulty": "Hard",
    "pattern": "Greedy Graph",
    "mainConcept": "Debt Settlement",
    "priority": 4,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/minimize-cash-flow-among-given-set-friends-borrowed-money/](https://www.geeksforgeeks.org/minimize-cash-flow-among-given-set-friends-borrowed-money/"
  },
  {
    "title": "Water Jug",
    "difficulty": "Medium",
    "pattern": "BFS",
    "mainConcept": "State Space Search",
    "priority": 3,
    "platform": "GeeksForGeeks",
    "externalLink": "https://www.geeksforgeeks.org/water-jug-problem-using-bfs/](https://www.geeksforgeeks.org/water-jug-problem-using-bfs/"
  },
  {
    "title": "Water Jug 2",
    "difficulty": "Medium",
    "pattern": "Math / BFS",
    "mainConcept": "State Transition",
    "priority": 3,
    "platform": "LeetCode",
    "externalLink": "https://leetcode.com/problems/water-and-jug-problem/](https://leetcode.com/problems/water-and-jug-problem/"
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

  console.log(`Successfully seeded ${questions.length} Graphs questions!`);
}
