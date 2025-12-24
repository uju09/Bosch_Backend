import { getVectorStore } from "../vectorstore/store.js";

/**
 * Creates a retriever from Qdrant vector store
 */
export async function getRetriever() {
    const vectorStore = await getVectorStore();

    return vectorStore.asRetriever({
        k: 4,
    });
}
