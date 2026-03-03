import { cn } from "@/lib/utils";
import { User, Sparkles } from "lucide-react";

interface MessageBubbleProps {
    role: "user" | "assistant";
    content: string;
}

export default function MessageBubble({ role, content }: MessageBubbleProps) {
    const isUser = role === "user";

    return (
        <div className={cn("flex w-full px-4 py-8", isUser ? "justify-end" : "justify-start bg-gray-50 rounded-lg")}>
            <div className={cn("flex max-w-3xl w-full gap-4 md:gap-6", isUser && "flex-row-reverse")}>

                {/* Avatar */}
                <div className="flex-shrink-0">
                    {isUser ? (
                        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600">
                            <User size={18} />
                        </div>
                    ) : (
                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                            <Sparkles size={18} />
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className={cn(
                    "flex flex-col gap-2 min-w-0 flex-1",
                    isUser && "items-end"
                )}>
                    {/* Use standard markdown parsing logic here if needed. For UI mockup, simple whitespace pre-wrap */}
                    <div className={cn(
                        "prose max-w-none text-base leading-relaxed break-words whitespace-pre-wrap",
                        isUser && "bg-gray-100 px-5 py-3 rounded-2xl md:max-w-2xl inline-block"
                    )}>
                        {content}
                    </div>
                </div>

            </div>
        </div>
    );
}
