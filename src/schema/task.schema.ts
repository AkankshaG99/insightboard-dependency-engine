import { z } from "zod";

export const TaskSchema = z.object({
  id: z.string(),
  description: z.string(),
  priority: z.enum(["low", "medium", "high"]),
  dependencies: z.array(z.string())
});

export const TasksArraySchema = z.array(TaskSchema);