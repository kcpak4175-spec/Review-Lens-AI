const { Pinecone } = require("@pinecone-database/pinecone");

async function main() {
    try {
        const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });
        const res = await pc.inference.embed({
            model: 'llama-text-embed-v2',
            inputs: ['hello world'],
            parameters: { inputType: 'passage', truncate: 'END' }
        });
        console.log("Response keys:", Object.keys(res));
    } catch (err) {
        console.error("Error with object:", err.message);
    }
}
main();
