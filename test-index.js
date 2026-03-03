const { Pinecone } = require("@pinecone-database/pinecone");

async function main() {
    try {
        const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });
        const indexDescription = await pc.describeIndex("review-chatbot");
        console.log("Index dimensions:", indexDescription.dimension);
    } catch (err) {
        console.error("Error:", err);
    }
}
main();
