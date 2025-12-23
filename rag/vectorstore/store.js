import { QdrantClient } from "@qdrant/js-client-rest";
import { QdrantVectorStore } from "@langchain/qdrant";
import { embeddings } from "../embeddings/embedding.js";

let _vectorStore = null;

/**
 * Singleton VectorStore instance
 * (created once, reused everywhere)
 */
export async function getVectorStore() {
    if (_vectorStore) return _vectorStore;

    const client = new QdrantClient({
        url: "http://localhost:6333",
    });

    _vectorStore = await QdrantVectorStore.fromExistingCollection(
        embeddings,
        {
            client,
            collectionName: "bosch_rag_docs",
        }
    );

    return _vectorStore;
}
