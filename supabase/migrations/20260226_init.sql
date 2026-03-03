-- Create chats table
CREATE TABLE IF NOT EXISTS chats (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create messages table
CREATE TABLE IF NOT EXISTS messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    chat_id UUID REFERENCES chats(id) ON DELETE CASCADE,
    role TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE chats ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Allow anonymous access (as requested: "인증 연동 불필요, 로그인하지 않은 사용자도 사용할 수 있도록 설정")
DROP POLICY IF EXISTS "Allow anonymous select on chats" ON chats;
CREATE POLICY "Allow anonymous select on chats" ON chats FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow anonymous insert on chats" ON chats;
CREATE POLICY "Allow anonymous insert on chats" ON chats FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Allow anonymous select on messages" ON messages;
CREATE POLICY "Allow anonymous select on messages" ON messages FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow anonymous insert on messages" ON messages;
CREATE POLICY "Allow anonymous insert on messages" ON messages FOR INSERT WITH CHECK (true);
