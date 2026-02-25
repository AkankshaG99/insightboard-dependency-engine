# InsightBoard Dependency Engine

## Level Completed
Level 1 – Robust Backend

## Tech Stack

Backend:
- Node.js
- Express
- TypeScript
- Prisma ORM
- SQLite
- OpenAI API

Frontend:
- Next.js
- TypeScript
- Tailwind CSS

Hosting:
- Backend: Render
- Frontend: Vercel

---

## Architecture Overview

The system converts meeting transcripts into structured task dependency graphs.

Flow:
1. Transcript sent to backend
2. LLM generates structured JSON
3. Schema validation using Zod
4. Dependency sanitization
5. Cycle detection
6. Data persistence in database
7. Structured response returned

---

## Cycle Detection Algorithm

Cycle detection is implemented using Depth-First Search (DFS).

Approach:
- Build adjacency list of task dependencies
- Track visited nodes
- Track recursion stack
- If a node is revisited while in stack → cycle detected
- If cycle found → tasks marked as "Blocked/Error"
- Application does not crash

---

## Dependency Validation

AI models may hallucinate dependency IDs.

Before saving:
- All dependency IDs are checked against valid task IDs
- Invalid IDs are automatically removed

---

## Setup Instructions (Local)

1. Clone repository
