-- Create reviews table
CREATE TABLE IF NOT EXISTS reviews (
    id TEXT PRIMARY KEY,
    rating INTEGER,
    title TEXT,
    content TEXT,
    author TEXT,
    date DATE,
    helpful_votes INTEGER,
    verified_purchase BOOLEAN,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- Allow anonymous access for viewing reviews (RAG reference)
DROP POLICY IF EXISTS "Allow anonymous select on reviews" ON reviews;
CREATE POLICY "Allow anonymous select on reviews" ON reviews FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow anonymous insert on reviews" ON reviews;
CREATE POLICY "Allow anonymous insert on reviews" ON reviews FOR INSERT WITH CHECK (true);
