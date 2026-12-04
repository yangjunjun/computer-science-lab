'use strict';

function shortestPath(graph, start, target) {
  const parent = new Map([[start, start]]);
  const queue = [start];
  for (let head = 0; head < queue.length; head += 1) {
    const vertex = queue[head];
    if (vertex === target) {
      const path = [vertex];
      while (path[path.length - 1] !== start) path.push(parent.get(path[path.length - 1]));
      return path.reverse();
    }
    for (const neighbor of graph.get(vertex) ?? []) {
      if (parent.has(neighbor)) continue;
      parent.set(neighbor, vertex);
      queue.push(neighbor);
    }
  }
  return null;
}
module.exports = { shortestPath };
if (require.main === module) {
  const graph = new Map([['A', ['B', 'C']], ['B', ['D']], ['C', ['E']], ['D', ['E']]]);
  console.log(shortestPath(graph, 'A', 'E'));
}
