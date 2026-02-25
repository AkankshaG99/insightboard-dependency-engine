"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.detectCycles = detectCycles;
function detectCycles(tasks) {
    const graph = {};
    tasks.forEach(task => {
        graph[task.id] = task.dependencies;
    });
    const visited = new Set();
    const stack = new Set();
    function dfs(node) {
        if (stack.has(node))
            return true;
        if (visited.has(node))
            return false;
        visited.add(node);
        stack.add(node);
        for (const neighbor of graph[node] || []) {
            if (dfs(neighbor))
                return true;
        }
        stack.delete(node);
        return false;
    }
    return tasks.some(task => dfs(task.id));
}
