/** 
 * -----------------------------
 *  NODE CLASS
 * -----------------------------
 * Represents one vertex (node) in the graph.
 * Each node stores:
 *  - its own value (like "A" or "S")
 *  - a set of its adjacent (neighbor) nodes
 * 
 * Using a Set instead of an array means:
 *  - no duplicate neighbors
 *  - efficient O(1) lookup / add / delete
 */
class Node {
  constructor(value, adjacent = new Set()) {
    this.value = value;      // actual value held by this vertex
    this.adjacent = adjacent; // set of connected Node instances
  }
}

/** 
 * -----------------------------
 *  GRAPH CLASS
 * -----------------------------
 * Represents an entire graph (collection of nodes + edges)
 * The graph can be thought of as:
 *   nodes: a Set of all Node objects
 *   edges: implicit, via each Node’s `adjacent` set
 * 
 * In this implementation the graph is UNDIRECTED and UNWEIGHTED:
 *  - edges go both ways (A ↔ B)
 *  - no weights or costs associated
 */
class Graph {
  constructor() {
    // Use a Set to store all nodes (no duplicates)
    this.nodes = new Set();
  }

  /** 
   * -----------------------------
   * addVertex(vertex)
   * -----------------------------
   * Adds a single vertex (Node) to the graph.
   * 
   * @param {Node} vertex - an instance of the Node class
   * 
   * Example:
   *    let a = new Node("A")
   *    graph.addVertex(a)
   */
  addVertex(vertex) {
    // Add node object to graph’s main Set
    this.nodes.add(vertex);
  }

  /** 
   * -----------------------------
   * addVertices(vertexArray)
   * -----------------------------
   * Adds multiple vertices at once for convenience.
   * 
   * @param {Array<Node>} vertexArray - list of Node instances
   * 
   * Each vertex is passed to addVertex() above.
   */
  addVertices(vertexArray) {
    for (let v of vertexArray) this.addVertex(v);
  }

  /** 
   * -----------------------------
   * addEdge(v1, v2)
   * -----------------------------
   * Connects two vertices together by adding
   * each one to the other’s adjacency Set.
   * 
   * Because this is an UNDIRECTED graph:
   *    A ↔ B  means both A knows about B, and B knows about A.
   * 
   * @param {Node} v1 - first vertex
   * @param {Node} v2 - second vertex
   */
  addEdge(v1, v2) {
    v1.adjacent.add(v2);
    v2.adjacent.add(v1);
  }

  /** 
   * -----------------------------
   * removeEdge(v1, v2)
   * -----------------------------
   * Removes the undirected connection between two vertices.
   * 
   * Deletes each node from the other's adjacency Set.
   * 
   * @param {Node} v1 - first vertex
   * @param {Node} v2 - second vertex
   */
  removeEdge(v1, v2) {
    v1.adjacent.delete(v2);
    v2.adjacent.delete(v1);
  }

  /** 
   * -----------------------------
   * removeVertex(vertex)
   * -----------------------------
   * Completely removes a vertex from the graph.
   * This means:
   *   1) Delete it from all other nodes' adjacency sets
   *   2) Clear its own adjacency list (no dangling references)
   *   3) Remove it from the graph’s main nodes Set
   * 
   * @param {Node} vertex - the node to remove
   */
  removeVertex(vertex) {
    // Remove this vertex from all its neighbors’ adjacency sets
    for (let neighbor of vertex.adjacent) {
      neighbor.adjacent.delete(vertex);
    }

    // Clear its own adjacency set to fully detach it
    vertex.adjacent.clear();

    // Finally remove from the main graph
    this.nodes.delete(vertex);
  }

  /** 
   * -----------------------------
   * depthFirstSearch(start)
   * -----------------------------
   * Returns an array of node VALUES visited
   * in Depth-First Search order.
   * 
   * DFS explores as deep as possible down one branch
   * before backtracking.
   * 
   * Uses recursion and a Set to track visited nodes.
   * 
   * Example:
   *    graph.depthFirstSearch(S)
   *    -> ["S", "P", "U", "X", "Q", "V", "Y", "R", "W", "T"]
   */
  depthFirstSearch(start) {
    const visited = new Set(); // tracks which nodes have been seen
    const result = [];         // stores the order of visited node values

    function dfs(node) {
      if (!node || visited.has(node)) return; // base case: null or already visited

      visited.add(node);          // mark as seen
      result.push(node.value);    // record node’s value

      // Recursively visit each unvisited neighbor
      for (let neighbor of node.adjacent) {
        dfs(neighbor);
      }
    }

    dfs(start);
    return result;
  }

  /** 
   * -----------------------------
   * breadthFirstSearch(start)
   * -----------------------------
   * Returns an array of node VALUES visited
   * in Breadth-First Search order.
   * 
   * BFS explores level by level using a queue:
   *   1. Visit the start node
   *   2. Visit all of its direct neighbors
   *   3. Then visit all of THEIR unvisited neighbors
   * 
   * We mark nodes as "visited" the moment we enqueue them
   * to avoid adding duplicates.
   * 
   * Example:
   *    graph.breadthFirstSearch(S)
   *    -> ["S", "U", "V", "W", "T", "R", "Q", "Y", "X", "P"]
   */
  breadthFirstSearch(start) {
    const visited = new Set([start]); // mark start node immediately
    const queue = [start];            // initialize queue with start node
    const result = [];                // stores order of visited node values

    while (queue.length) {
      // 1. Take the first node in the queue
      const node = queue.shift();

      // 2. Record its value
      result.push(node.value);

      // 3. Look at each neighbor
      for (let neighbor of node.adjacent) {
        // 4. If we haven’t visited it, enqueue and mark as visited
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    // When the queue is empty, we’ve visited everything reachable
    return result;
  }
}

// Export classes so test file can import them
module.exports = { Graph, Node };
