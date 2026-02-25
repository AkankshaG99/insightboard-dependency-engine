"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateTasks = generateTasks;
const openai_1 = require("../config/openai");
async function generateTasks(transcript) {
    const prompt = `
Extract tasks from the transcript.
Return STRICT JSON array format:
[
  {
    "id": "task-1",
    "description": "string",
    "priority": "low | medium | high",
    "dependencies": ["task-2"]
  }
]
No explanation. Only JSON.
`;
    const response = await openai_1.openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
            { role: "system", content: "You are a task extraction engine." },
            { role: "user", content: transcript + "\n\n" + prompt }
        ]
    });
    return response.choices[0].message.content;
}
