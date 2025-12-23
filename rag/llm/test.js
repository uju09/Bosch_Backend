import { llm } from "./openrouter.js";

async function test() {
    try {
        console.log("Testing OpenRouter LLM...");

        const res = await llm.invoke(
            "Explain Retrieval Augmented Generation in one clear sentence."
        );

        console.log("LLM response:");
        console.log(res.content);
    } catch (err) {
        console.error("LLM test failed:", err);
    }
}

test();
