import { HuggingFaceInferenceEmbeddings } from "@langchain/community/embeddings/hf";
import dotenv from "dotenv";
dotenv.config();

console.log("HF TOKEN:", process.env.HUGGINGFACEHUB_API_KEY?.slice(0, 10));

async function testHuggingFaceEmbeddings() {
    const embeddings = new HuggingFaceInferenceEmbeddings({
        apiKey: process.env.HUGGINGFACEHUB_API_KEY,
        model: "BAAI/bge-small-en-v1.5",
    });

    const vector = await embeddings.embedQuery(
        "What is retrieval augmented generation?"
    );

    console.log("Vector length:", vector.length);
}
testHuggingFaceEmbeddings().catch((error) => {
    console.error("Error during embedding:", error);
});