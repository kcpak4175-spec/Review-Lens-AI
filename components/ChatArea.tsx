import MessageBubble from "./MessageBubble";
import { MessageSquare, Sparkles } from "lucide-react";

export type Message = {
    id: string;
    role: "user" | "assistant";
    content: string;
};

interface ChatAreaProps {
    messages: Message[];
    onPromptClick: (text: string) => void;
}

const RECOMMENDED_PROMPTS = [
    "노이즈 캔슬링 무선 헤드폰 30만원대 리뷰 요약해줘",
    "원룸용 공기청정기 장단점 비교해줘",
    "5만원대 집들이 선물용 무드등 추천해줘",
    "무선 이어폰 통화품질 좋은 모델 실사용 후기 알려줘"
];

export default function ChatArea({ messages, onPromptClick }: ChatAreaProps) {
    if (messages.length === 0) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center p-4">
                <div className="max-w-3xl w-full flex flex-col items-center justify-center space-y-8 animate-in fade-in duration-700">

                    <div className="flex flex-col items-center text-center space-y-4">
                        <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 shadow-sm">
                            <Sparkles size={32} />
                        </div>
                        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                            무엇을 도와드릴까요?
                        </h1>
                        <p className="text-gray-500 max-w-md">
                            상품 링크를 붙여넣거나 원하는 상품의 리뷰 요약을 요청해보세요.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-2xl mt-8">
                        {RECOMMENDED_PROMPTS.map((prompt, i) => (
                            <button
                                key={i}
                                onClick={() => onPromptClick(prompt)}
                                className="text-left p-4 rounded-2xl border border-gray-200 bg-white hover:bg-gray-50 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <div className="flex items-start gap-3">
                                    <MessageSquare className="text-gray-400 mt-1 flex-shrink-0" size={18} />
                                    <span className="text-gray-700 text-sm leading-relaxed">{prompt}</span>
                                </div>
                            </button>
                        ))}
                    </div>

                </div>
            </div>
        );
    }

    return (
        <div className="flex-1 overflow-y-auto w-full pb-32 scroll-smooth">
            {messages.map((message) => (
                <MessageBubble
                    key={message.id}
                    role={message.role}
                    content={message.content}
                />
            ))}
        </div>
    );
}
