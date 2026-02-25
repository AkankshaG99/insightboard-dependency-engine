import express from "express";
import cors from "cors";
import { generateController } from "./controllers/generate.controller";

const app = express();

app.use(cors());
app.use(express.json());

app.post("/generate", generateController);

export default app;