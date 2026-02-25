"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksArraySchema = exports.TaskSchema = void 0;
const zod_1 = require("zod");
exports.TaskSchema = zod_1.z.object({
    id: zod_1.z.string(),
    description: zod_1.z.string(),
    priority: zod_1.z.enum(["low", "medium", "high"]),
    dependencies: zod_1.z.array(zod_1.z.string())
});
exports.TasksArraySchema = zod_1.z.array(exports.TaskSchema);
