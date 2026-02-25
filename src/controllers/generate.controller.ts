import { Request, Response } from "express";
import { generateTasks } from "../services/llm.service";
import { TasksArraySchema } from "../schema/task.schema";
import { sanitizeDependencies } from "../services/dependency.service";
import { detectCycles } from "../utils/cycleDetection";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function generateController(
  req: Request,
  res: Response
) {
  try {
    const { transcript } = req.body;

    const raw = await generateTasks(transcript);
    const parsed = JSON.parse(raw || "[]");

    const validated = TasksArraySchema.parse(parsed);
    const sanitized = sanitizeDependencies(validated);
    const hasCycle = detectCycles(sanitized);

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
        graphJson: JSON.stringify(finalTasks)
      }
    });

    return res.json({ success: true, tasks: finalTasks });

  } catch (error) {
    return res.status(400).json({
      error: "Processing failed",
      details: error
    });
  }
}