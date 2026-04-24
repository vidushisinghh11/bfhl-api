const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const isValidEdge = (str) => {
  if (!str || typeof str !== "string") return false;
  str = str.trim();

  const regex = /^[A-Z]->[A-Z]$/;
  if (!regex.test(str)) return false;

  const [p, c] = str.split("->");
  if (p === c) return false;

  return true;
};

app.get("/", (req, res) => {
  res.send("BFHL API is running 🚀 Use POST /bfhl");
});

app.post("/bfhl", (req, res) => {
  const input = req.body.data || [];

  let invalid_entries = [];
  let duplicate_edges = [];
  let seen = new Set();
  let edges = [];

  // ✅ Step 1: Validate + handle duplicates
  for (let raw of input) {
    let str = raw.trim();

    if (!isValidEdge(str)) {
      invalid_entries.push(raw);
      continue;
    }

    if (seen.has(str)) {
      if (!duplicate_edges.includes(str)) {
        duplicate_edges.push(str);
      }
      continue;
    }

    seen.add(str);
    edges.push(str);
  }

  // ✅ Step 2: Build graph
  let graph = {};
  let childSet = new Set();
  let parentMap = {};

  for (let e of edges) {
    let [p, c] = e.split("->");

    if (!graph[p]) graph[p] = [];

    // multi-parent rule
    if (parentMap[c]) continue;

    graph[p].push(c);
    parentMap[c] = p;
    childSet.add(c);
  }

  // ✅ Step 3: Collect nodes
  let nodes = new Set();
  edges.forEach(e => {
    let [p, c] = e.split("->");
    nodes.add(p);
    nodes.add(c);
  });

  // ✅ Step 4: Find roots
  let roots = [...nodes].filter(n => !childSet.has(n));

  // ✅ Step 5: Build tree + detect cycle
  const buildTree = (node, visited) => {
    if (visited.has(node)) return null; // cycle
    visited.add(node);

    let children = graph[node] || [];
    let obj = {};

    for (let child of children) {
      let subtree = buildTree(child, new Set(visited));
      if (subtree === null) return null;
      obj[child] = subtree;
    }

    return obj;
  };

  // ✅ Step 6: Depth calculation (correct)
  const getDepth = (node) => {
    let children = graph[node] || [];
    if (children.length === 0) return 1;

    let depths = children.map(child => getDepth(child));
    return 1 + Math.max(...depths);
  };

  let hierarchies = [];
  let visitedGlobal = new Set();

  // helper to mark visited nodes
  const markVisited = (node) => {
    if (visitedGlobal.has(node)) return;
    visitedGlobal.add(node);

    let children = graph[node] || [];
    for (let child of children) {
      markVisited(child);
    }
  };

  // ✅ Step 7: Process trees
  for (let root of roots) {
    let tree = buildTree(root, new Set());

    if (tree === null) {
      hierarchies.push({
        root,
        tree: {},
        has_cycle: true
      });
    } else {
      let depth = getDepth(root);

      hierarchies.push({
        root,
        tree: { [root]: tree },
        depth
      });
    }

    markVisited(root);
  }

  // ✅ Step 8: Handle ALL cycles (important)
  let unvisited = new Set([...nodes].filter(n => !visitedGlobal.has(n)));

  while (unvisited.size > 0) {
    let cycleNodes = [...unvisited];
    let root = cycleNodes.sort()[0];

    const dfsCycle = (node) => {
      if (!unvisited.has(node)) return;
      unvisited.delete(node);

      let children = graph[node] || [];
      for (let child of children) {
        dfsCycle(child);
      }
    };

    dfsCycle(root);

    hierarchies.push({
      root,
      tree: {},
      has_cycle: true
    });
  }

  // ✅ Step 9: Summary
  let total_trees = hierarchies.filter(h => !h.has_cycle).length;
  let total_cycles = hierarchies.filter(h => h.has_cycle).length;

  let largest_tree_root = null;
  let maxDepth = -1;

  hierarchies.forEach(h => {
    if (!h.has_cycle) {
      if (
        h.depth > maxDepth ||
        (h.depth === maxDepth && h.root < largest_tree_root)
      ) {
        maxDepth = h.depth;
        largest_tree_root = h.root;
      }
    }
  });

  // ✅ FINAL RESPONSE
  res.json({
    user_id: "yourname_ddmmyyyy",
    email_id: "your_email@srmist.edu.in",
    college_roll_number: "your_roll_number",
    hierarchies,
    invalid_entries,
    duplicate_edges,
    summary: {
      total_trees,
      total_cycles,
      largest_tree_root
    }
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));