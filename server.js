import express from "express";
import { runRAG } from "./rag/chain/test.js";

const app = express();
app.use(express.json());

const port = 8000;

app.post("/api/chat", async (req, res) => {
    const { question } = req.body;

    if (!question) {
        return res.status(400).json({
            error: "Question parameter is required",
        });
    }

    try {
        const answer = await runRAG(question);

        // ✅ MUST be JSON
        res.json({ answer });
    } catch (error) {
        console.error("Error running RAG:", error);
        res.status(500).json({
            error: "Internal server error",
        });
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});