## Graphs model relationships

A **graph** is a set of **nodes** (vertices) connected by **edges**. Social networks, road maps, course prerequisites, web links and package dependencies are all graphs. Edges can be **directed** (prerequisite A before B) or undirected (friendship), and **weighted** (distance) or not.

## Representing a graph

An **adjacency list** maps each node to its neighbors and is the usual choice:

```python
graph: dict[str, list[str]] = {
    "programming-foundations": ["web-fundamentals", "databases-and-sql"],
    "web-fundamentals": ["frontend-react", "backend-nodejs"],
    "databases-and-sql": ["backend-nodejs"],
    "frontend-react": [],
    "backend-nodejs": ["system-design"],
    "system-design": [],
}
```

## Breadth-first search (BFS)

BFS explores neighbors level by level using a queue. In an unweighted graph it finds the **shortest path**:

```python
from collections import deque

def shortest_path(graph: dict[str, list[str]], start: str, goal: str) -> list[str] | None:
    queue = deque([[start]])
    visited = {start}
    while queue:
        path = queue.popleft()
        node = path[-1]
        if node == goal:
            return path
        for neighbor in graph.get(node, []):
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(path + [neighbor])
    return None
```

## Depth-first search (DFS)

DFS goes as deep as possible before backtracking, with recursion or a stack. It is used to find connected components, detect cycles and explore all paths.

```python
def reachable(graph: dict[str, list[str]], start: str) -> set[str]:
    seen: set[str] = set()
    stack = [start]
    while stack:
        node = stack.pop()
        if node in seen:
            continue
        seen.add(node)
        stack.extend(graph.get(node, []))
    return seen
```

> **Warning:** Always track visited nodes. Graphs can contain cycles, and without a visited set your search will loop forever.

## Topological sort

For a directed graph without cycles, a **topological order** lists nodes so every edge points forward: a valid order to take courses, build packages or run tasks.

```python
def topo_sort(graph: dict[str, list[str]]) -> list[str]:
    indegree = {n: 0 for n in graph}
    for edges in graph.values():
        for m in edges:
            indegree[m] += 1
    ready = deque(n for n, d in indegree.items() if d == 0)
    order = []
    while ready:
        n = ready.popleft()
        order.append(n)
        for m in graph[n]:
            indegree[m] -= 1
            if indegree[m] == 0:
                ready.append(m)
    if len(order) != len(graph):
        raise ValueError("graph has a cycle")
    return order
```

## Grids are graphs

Many problems give you a 2D grid. Treat each cell as a node with up to four neighbors, then use BFS or DFS, for example to count islands of `1`s in a grid of `0`s and `1`s.

## Weighted graphs

When edges have different costs, BFS no longer finds the cheapest path. **Dijkstra's algorithm** uses a priority queue (`heapq`) instead of a plain queue. Read about it once you are comfortable with BFS.

## Exercises

1. Count the islands in a grid of `"1"` and `"0"` strings.
2. Given course prerequisites as pairs, decide whether all courses can be finished (cycle detection).
3. Find the minimum number of moves for a knight to go between two squares on a chessboard.
