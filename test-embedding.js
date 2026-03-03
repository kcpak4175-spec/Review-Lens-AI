
const { PineconeEmbeddings } = require("@langchain/pinecone");

async function main() {
    try {
        const embeddings = new PineconeEmbeddings({
            model: "llama-text-embed-v2",
            apiKey: process.env.PINECONE_API_KEY
        });
        const res = await embeddings.embedDocuments(["hello world", "test message"]);
        console.log("Length:", res?.length);
        console.log("Type:", typeof res);
        console.log("Is array:", Array.isArray(res));
    } catch (err) {
        console.error("Error during embedding:", err);
    }
}
main();
