import { openai } from "../config/openai";

export async function generateTasks(transcript: string) {
  const prompt = `
Extract tasks from the transcript.

Return STRICT JSON only:
[
  {
    "id": "task-1",
    "description": "string",
    "priority": "low | medium | high",
    "dependencies": ["task-2"]
  }
]
No explanation.
`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "You are a task extraction engine." },
      { role: "user", content: transcript + "\n\n" + prompt }
    ]
  });

  return response.choices[0].message.content;
}