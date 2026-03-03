import { Pinecone } from '@pinecone-database/pinecone';
import { PineconeStore } from '@langchain/pinecone';
import { Embeddings } from '@langchain/core/embeddings';

const pc = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY!,
});

export const pineconeIndex = pc.Index('review-chatbot');

// Custom Embeddings class to fix @langchain/pinecone bug with Pinecone SDK v4+
export class CustomPineconeEmbeddings extends Embeddings {
    constructor() {
        super({});
    }

    async embedDocuments(texts: string[]): Promise<number[][]> {
        const batchSize = 50; // Use 50 to stay safe below the 96 limit
        const allEmbeddings: number[][] = [];

        for (let i = 0; i < texts.length; i += batchSize) {
            const batch = texts.slice(i, i + batchSize);
            const res = await pc.inference.embed({
                model: 'llama-text-embed-v2',
                inputs: batch,
                parameters: { inputType: 'passage', truncate: 'END' }
            });
            const batchEmbeddings = res.data.map(d => (d as any).values as number[]);
            allEmbeddings.push(...batchEmbeddings);
        }

        return allEmbeddings;
    }

    async embedQuery(text: string): Promise<number[]> {
        const res = await pc.inference.embed({
            model: 'llama-text-embed-v2',
            inputs: [text],
            parameters: { inputType: 'query', truncate: 'END' }
        });
        return (res.data[0] as any).values as number[];
    }
}

export const embeddings = new CustomPineconeEmbeddings();

export async function getVectorStore() {
    return await PineconeStore.fromExistingIndex(embeddings, {
        pineconeIndex,
        textKey: 'text', // Key in metadata for the actual content
    });
}
