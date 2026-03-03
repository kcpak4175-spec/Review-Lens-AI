import { NextRequest, NextResponse } from 'next/server';
import { getVectorStore } from '@/lib/vectorstore';
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { PromptTemplate } from '@langchain/core/prompts';
import { StringOutputParser } from '@langchain/core/output_parsers';
import { RunnableSequence } from '@langchain/core/runnables';

export async function POST(req: NextRequest) {
    try {
        const { message } = await req.json();

        if (!message) {
            return NextResponse.json({ error: '메시지가 없습니다.' }, { status: 400 });
        }

        // 1. Get Vector Store
        const vectorStore = await getVectorStore();

        // 2. Search Similarity
        const searchResults = await vectorStore.similaritySearch(message, 3);
        const context = searchResults.map(doc => doc.pageContent).join('\n\n');

        // 3. Setup Gemini LLM
        const llm = new ChatGoogleGenerativeAI({
            model: "gemini-flash-latest",
            apiKey: process.env.GOOGLE_API_KEY,
            temperature: 0,
        });

        const promptTemplate = `
당신은 쇼핑 리뷰 분석 전문가입니다. 제공된 리뷰 정보를 바탕으로 사용자의 질문에 답변하세요.
만약 답변을 위한 충분한 정보가 없다면, 모른다고 답변하기보다는 아는 범위 내에서 성실히 답변하세요.

관련 리뷰 정보:
{context}

사용자 질문: {question}

답변 (친절하고 분석적인 어조로):
`;

        const prompt = PromptTemplate.fromTemplate(promptTemplate);

        const chain = RunnableSequence.from([
            {
                context: () => context,
                question: (input: any) => input.question,
            },
            prompt,
            llm,
            new StringOutputParser(),
        ]);

        const response = await chain.invoke({ question: message });

        return NextResponse.json({
            answer: response,
            context: searchResults.map(d => d.pageContent) // For debugging or specialized UI
        });

    } catch (error: any) {
        console.error('Chat API Error:', error);

        // Check if Google key is missing
        if (error.message?.includes('API key') || !process.env.GOOGLE_API_KEY) {
            return NextResponse.json({
                answer: "죄송합니다. 현재 Gemini API 키가 설정되지 않았거나 유효하지 않습니다. .env 파일의 GOOGLE_API_KEY를 확인해 주세요.",
                error: "MISSING_API_KEY"
            });
        }

        return NextResponse.json({
            answer: "분석 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
            error: error.message
        }, { status: 500 });
    }
}
