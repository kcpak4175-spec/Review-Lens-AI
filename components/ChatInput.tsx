import { Paperclip, ArrowUp } from "lucide-react";
import { useState, useRef, useEffect } from "react";

interface ChatInputProps {
    onSendMessage: (message: string) => void;
}

export default function ChatInput({ onSendMessage }: ChatInputProps) {
    const [text, setText] = useState("");
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    // Auto-resize textarea
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = "auto";
            textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
        }
    }, [text]);

    const handleSubmit = () => {
        if (text.trim()) {
            onSendMessage(text.trim());
            setText("");
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
        }
    };

    return (
        <div className="max-w-3xl w-full mx-auto p-4">
            <div className="relative flex items-end bg-gray-100 rounded-3xl border border-gray-200 shadow-sm focus-within:ring-2 focus-within:ring-blue-500 overflow-hidden px-4 md:px-5 py-3">
                <button
                    className="text-gray-400 hover:text-gray-600 pb-[2px] mr-2"
                    aria-label="파일 첨부"
                >
                    <Paperclip size={20} />
                </button>
                <textarea
                    ref={textareaRef}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="리뷰를 분석할 상품 링크나 질문을 입력하세요..."
                    className="max-h-52 flex-1 resize-none bg-transparent outline-none m-0 p-0 text-gray-900 placeholder-gray-500 leading-relaxed"
                    rows={1}
                />
                <button
                    onClick={handleSubmit}
                    disabled={!text.trim()}
                    className="ml-2 flex items-center justify-center w-8 h-8 rounded-full bg-black text-white disabled:bg-gray-300 disabled:text-gray-500 transition-colors"
                    aria-label="메시지 전송"
                >
                    <ArrowUp size={18} strokeWidth={3} />
                </button>
            </div>
            <div className="text-center mt-3 text-xs text-gray-400">
                AI는 실수를 할 수 있습니다. 중요한 정보는 확인하세요.
            </div>
        </div>
    );
}
