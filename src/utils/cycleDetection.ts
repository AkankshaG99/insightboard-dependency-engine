export function detectCycles(tasks: any[]) {
    const graph: Record<string, string[]> = {};
  
    tasks.forEach(task => {
      graph[task.id] = task.dependencies;
    });
  
    const visited = new Set<string>();
    const stack = new Set<string>();
  
    function dfs(node: string): boolean {
      if (stack.has(node)) return true;
      if (visited.has(node)) return false;
  
      visited.add(node);
      stack.add(node);
  
      for (const neighbor of graph[node] || []) {
        if (dfs(neighbor)) return true;
      }
  
      stack.delete(node);
      return false;
    }
  
    return tasks.some(task => dfs(task.id));
  }