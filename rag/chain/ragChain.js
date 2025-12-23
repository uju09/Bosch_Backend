import { llm } from "../llm/openrouter.js";
import { getRetriever } from "../retriever/retriever.js";
import { PromptTemplate } from "@langchain/core/prompts";
import { RunnableSequence } from "@langchain/core/runnables";

const prompt = PromptTemplate.fromTemplate(`
You are a helpful assistant.
Use ONLY the context below to answer the question. Use professional language in your answer.
If the answer is not in the context, say "I don't know".

Context:
{context}

Question:
{question}

Answer:
`);

export async function getRagChain() {
    const retriever = await getRetriever();

    const chain = RunnableSequence.from([
        {
            context: async (input) => {
                const docs = await retriever.invoke(input.question);
                return docs.map(d => d.pageContent).join("\n\n");
            },
            question: (input) => input.question,
        },
        prompt,
        llm,
    ]);

    return chain;
}
