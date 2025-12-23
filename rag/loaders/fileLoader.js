import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import fs from "fs";
import path from "path";

export async function loadDocs() {
    const docsDir = path.join(process.cwd(), "data/docs");
    console.log(docsDir);
    const files = fs.readdirSync(docsDir);

    const documents = [];

    for (const file of files) {
        const filePath = path.join(docsDir, file);

        if (file.endsWith(".pdf")) {
            const loader = new PDFLoader(filePath, {
                splitPages: true,
            });
            documents.push(...(await loader.load()));
        }
    }

    console.log(documents);


    return documents;
}
