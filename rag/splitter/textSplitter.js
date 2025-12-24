export async function splitDocs(docs) {
    const chunks = [];

    for (const doc of docs) {
        const text = doc.pageContent;

        // Split by "Question X.X.X"
        const parts = text.split(/Question\s+\d+\.\d+\.\d+/g);
        const matches = text.match(/Question\s+\d+\.\d+\.\d+/g);

        if (!matches) {
            // fallback: keep whole page
            chunks.push(doc);
            continue;
        }

        for (let i = 0; i < parts.length; i++) {
            if (!parts[i].trim()) continue;

            const chunkText = `
${matches[i - 1] ?? ""}
${parts[i]}
      `.trim();

            chunks.push({
                ...doc,
                pageContent: chunkText,
                metadata: {
                    ...doc.metadata,
                    chunkType: "tisaq_question",
                },
            });
        }
    }

    return chunks;
}
