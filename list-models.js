const { GoogleGenerativeAI } = require("@google/generative-ai");

async function main() {
    try {
        const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
        // Using the v1 REST API indirectly via the SDK might be tricky to list, 
        // but let's try the fetch approach if the SDK doesn't expose listModels easily in all versions.
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GOOGLE_API_KEY}`);
        const data = await response.json();
        console.log("Models:", JSON.stringify(data, null, 2));
    } catch (error) {
        console.error("List Error:", error);
    }
}
main();
