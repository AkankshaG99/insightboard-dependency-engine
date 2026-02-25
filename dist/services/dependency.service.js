"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sanitizeDependencies = sanitizeDependencies;
function sanitizeDependencies(tasks) {
    const validIds = new Set(tasks.map(t => t.id));
    return tasks.map(task => ({
        ...task,
        dependencies: task.dependencies.filter(dep => validIds.has(dep))
    }));
}
