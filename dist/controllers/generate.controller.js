"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateController = generateController;
const llm_service_1 = require("../services/llm.service");
const task_schema_1 = require("../schema/task.schema");
const dependency_service_1 = require("../services/dependency.service");
const cycleDetection_1 = require("../utils/cycleDetection");
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function generateController(req, res) {
    try {
        const { transcript } = req.body;
        const raw = await (0, llm_service_1.generateTasks)(transcript);
        const parsed = JSON.parse(raw || "[]");
        const validated = task_schema_1.TasksArraySchema.parse(parsed);
        const sanitized = (0, dependency_service_1.sanitizeDependencies)(validated);
        const hasCycle = (0, cycleDetection_1.detectCycles)(sanitized);
        const finalTasks = sanitized.map(task => ({
            ...task,
            status: hasCycle ? "Blocked/Error" : "Ready"
        }));
        const savedTranscript = await prisma.transcript.create({
            data: { content: transcript }
        });
        await prisma.taskGraph.create({
            data: {
                transcriptId: savedTranscript.id,
                graphJson: finalTasks
            }
        });
        res.json({ success: true, tasks: finalTasks });
    }
    catch (error) {
        res.status(400).json({ error: "Processing failed", details: error });
    }
}
