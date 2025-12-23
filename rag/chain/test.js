import { getRagChain } from "./ragChain.js";
import { ingest } from "../ingest.js";

export async function runRAG(question) {
    // ingest().catch((err) => {
    //     console.error("❌ Ingestion failed:", err);
    //     process.exit(1);
    // });
    const chain = await getRagChain();

    const res = await chain.invoke({
        question
    });

    console.log("Answer:\n", res.content);

    return res.content;
}

