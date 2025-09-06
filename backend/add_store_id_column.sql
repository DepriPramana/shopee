-- Add store_id column to upload_sessions table
ALTER TABLE upload_sessions ADD COLUMN store_id INTEGER;

-- Add foreign key constraint (SQLite doesn't support adding FK constraints directly)
-- We'll handle this in the application logic for now

-- Update existing records to use a default store (assuming store ID 1 exists)
-- UPDATE upload_sessions SET store_id = 1 WHERE store_id IS NULL;