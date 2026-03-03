"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import ChatArea, { Message } from "@/components/ChatArea";
import ChatInput from "@/components/ChatInput";

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (text: string) => {
    if (isLoading) return;

    // 1. Add user message
    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      // 2. Call real Chat API
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      });

      const data = await response.json();

      // 3. Add AI response
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.answer || "죄송합니다. 답변을 생성하는 중에 문제가 발생했습니다.",
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "API 호출 중 오류가 발생했습니다. 서버 연결 상태를 확인해주세요.",
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-full bg-white overflow-hidden">
      {/* Sidebar */}
      <div className="hidden md:flex flex-shrink-0">
        <Sidebar />
      </div>

      {/* Main Chat Content */}
      <div className="flex-1 flex flex-col relative h-full w-full">
        {/* Top Mobile Header (Optional, if needed for mobile layout) */}
        <div className="md:hidden flex h-14 items-center px-4 border-b border-gray-200 bg-white">
          <span className="font-semibold text-gray-800">리뷰 렌즈 AI</span>
        </div>

        {/* Chat Area Container */}
        <div className="flex-1 overflow-hidden flex flex-col relative w-full">
          <ChatArea messages={messages} onPromptClick={handleSendMessage} />

          {/* Input Area anchored to bottom */}
          <div className="absolute bottom-0 w-full bg-gradient-to-t from-white via-white to-transparent pt-6 pb-2">
            <ChatInput onSendMessage={handleSendMessage} />
          </div>
        </div>
      </div>
    </div>
  );
}
