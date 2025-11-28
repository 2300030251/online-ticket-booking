-- Add is_featured column to events table
ALTER TABLE events ADD COLUMN is_featured BOOLEAN NOT NULL DEFAULT FALSE;

-- Update some existing events to be featured for demonstration
-- This will mark the first 3 events as featured if they exist
UPDATE events SET is_featured = TRUE WHERE id IN (
    SELECT id FROM events ORDER BY id LIMIT 3
);