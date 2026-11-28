-- Remember each subscriber's site language for emails and redirects.
ALTER TABLE subscribers ADD COLUMN lang TEXT NOT NULL DEFAULT 'es' CHECK (lang IN ('es', 'en'));
