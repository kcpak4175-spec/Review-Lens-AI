"use client";

import { MessageSquare, Plus, Settings, User, Database, Loader2 } from "lucide-react";
import { useState } from "react";

export default function Sidebar() {
    const [isIndexing, setIsIndexing] = useState(false);

    const handleIndexData = async () => {
        if (isIndexing) return;

        setIsIndexing(true);
        try {
            const res = await fetch('/api/index-data', { method: 'POST' });
            const data = await res.json();

            if (data.success) {
                alert(data.message);
            } else {
                alert('인덱싱 실패: ' + (data.error || '알 수 없는 오류'));
            }
        } catch (error) {
            console.error('Indexing fetch error:', error);
            alert('인덱싱 중 오류가 발생했습니다.');
        } finally {
            setIsIndexing(false);
        }
    };

    return (
        <div className="w-64 bg-gray-50 text-gray-900 flex flex-col h-full border-r border-gray-200">
            <div className="p-4 space-y-2">
                <button className="flex items-center gap-2 w-full p-3 rounded-lg bg-white border border-gray-200 hover:bg-gray-100 transition-colors text-sm font-medium shadow-sm">
                    <Plus size={18} />
                    <span>새 채팅</span>
                </button>

                <button
                    onClick={handleIndexData}
                    disabled={isIndexing}
                    className="flex items-center gap-2 w-full p-3 rounded-lg bg-blue-50 border border-blue-100 text-blue-600 hover:bg-blue-100 transition-colors text-sm font-medium shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isIndexing ? <Loader2 size={18} className="animate-spin" /> : <Database size={18} />}
                    <span>{isIndexing ? '인덱싱 중...' : '샘플 데이터 인덱싱'}</span>
                </button>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-2">
                <div className="text-xs font-semibold text-gray-500 mb-3 px-2">최근 채팅</div>
                <div className="space-y-1">
                    {/* Dummy History Items */}
                    <button className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-gray-200 transition-colors text-sm text-gray-700">
                        <MessageSquare size={16} />
                        <span className="truncate">노이즈 캔슬링 헤드폰 추천</span>
                    </button>
                    <button className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-gray-200 transition-colors text-sm text-gray-700">
                        <MessageSquare size={16} />
                        <span className="truncate">가성비 기계식 키보드</span>
                    </button>
                </div>
            </div>

            <div className="p-4 border-t border-gray-200">
                <button className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-gray-200 transition-colors text-sm text-gray-700">
                    <Settings size={18} />
                    <span>설정</span>
                </button>
                <button className="flex items-center gap-3 w-full p-2 mt-1 rounded-lg hover:bg-gray-200 transition-colors text-sm text-gray-700">
                    <User size={18} />
                    <span>사용자 프로필</span>
                </button>
            </div>
        </div>
    );
}
