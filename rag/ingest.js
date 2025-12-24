import dotenv from "dotenv";
dotenv.config();

import { loadDocs } from "./loaders/fileLoader.js";
import { splitDocs } from "./splitter/textSplitter.js";
import { getVectorStore } from "./vectorstore/store.js";

export async function ingest() {
    console.log("📄 Loading documents...");
    const docs = await loadDocs();

    console.log(`Loaded ${docs.length} documents`);

    console.log("✂️ Splitting documents...");
    const chunks = await splitDocs(docs);

    console.log(`Generated ${chunks.length} chunks`);

    console.log("📦 Connecting to Qdrant...");
    const vectorStore = await getVectorStore();

    console.log("🧠 Storing embeddings in Qdrant...");
    await vectorStore.addDocuments(chunks);


    console.log("✅ Ingestion completed successfully");
}

// ingest().catch((error) => {
//     console.error("❌ Error during ingestion:", error);
//     process.exit(1);
// });



