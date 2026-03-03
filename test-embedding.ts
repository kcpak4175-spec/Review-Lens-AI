import "dotenv/config";
import { CSVLoader } from "@langchain/community/document_loaders/fs/csv";
import { PineconeStore } from "@langchain/pinecone";
import { embeddings, pineconeIndex } from "./lib/vectorstore";
import path from "path";

async function main() {
    try {
        const csvPath = path.join(process.cwd(), 'samples', 'review.csv');
        const loader = new CSVLoader(csvPath);
        const docs = await loader.load();

        console.log("Docs length:", docs?.length);
        console.log("Embeddings:", embeddings);

        const res = await embeddings.embedDocuments(["hello", "world"]);
        console.log("Embed result:", res);

    } catch (err) {
        console.error("Test error:", err);
    }
}
main();
