import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import {chat} from "./controllers/Chat";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

console.log("GEMINI API",process.env.GEMINI_API_KEY)

const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);

//routers
app.post("/api/chat", chat);


app.listen(5000, () => console.log("🚀 Server running on port 5000"));
