import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

export async function splitDocs(docs) {
    const splitter = new RecursiveCharacterTextSplitter({
        chunkSize: 200,
        chunkOverlap: 50,
    });

    return await splitter.splitDocuments(docs);
}
