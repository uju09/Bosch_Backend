import { llm } from "../llm/openrouter.js";
import { getRetriever } from "../retriever/retriever.js";
import { PromptTemplate } from "@langchain/core/prompts";
import { RunnableSequence } from "@langchain/core/runnables";

const prompt = PromptTemplate.fromTemplate(`
You are a compliance assistant.

Use ONLY the provided context to answer the question.
Write in formal, audit-ready language.
If the answer is not explicitly present in the context,
state that the information is not available in the provided document.
Do NOT make assumptions.
Respond in markdown format.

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
