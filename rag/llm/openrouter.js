import { ChatOpenAI } from "@langchain/openai";
import * as dotenv from "dotenv";
dotenv.config();

export const llm = new ChatOpenAI({
    apiKey: process.env.OPENROUTER_API_KEY,

    // 🔥 Recommended model for RAG
    model: "anthropic/claude-opus-4.5",

    streaming: true,

    // Deterministic answers (important for RAG)
    temperature: 0,

    configuration: {
        baseURL: "https://openrouter.ai/api/v1",
        defaultHeaders: {
            // REQUIRED by OpenRouter
            "HTTP-Referer": "http://localhost:3000",
            "X-Title": "Bosch AI RAG Chatbot",
        },
    },
});
