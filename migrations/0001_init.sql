-- Stage-1 store: subscribers, one-time tokens and download log.

CREATE TABLE subscribers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'unsubscribed')),
  marketing INTEGER NOT NULL DEFAULT 0,          -- 1 = ticked "Envíame beats nuevos y ofertas"
  consent_at TEXT,                               -- when marketing consent was given (ISO 8601)
  terms_at TEXT NOT NULL,                        -- when license + privacy notice were accepted
  source TEXT NOT NULL DEFAULT 'web' CHECK (source IN ('web', 'discord', 'whatsapp')),
  genres TEXT NOT NULL DEFAULT '',               -- comma-separated genres downloaded, e.g. "trap,lofi"
  discord_id TEXT UNIQUE,
  confirmed_at TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

-- Only SHA-256 hashes of tokens are stored, never the tokens themselves.
CREATE TABLE tokens (
  token_hash TEXT PRIMARY KEY,
  subscriber_id INTEGER NOT NULL REFERENCES subscribers(id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK (kind IN ('confirm', 'download', 'unsubscribe')),
  beat_slug TEXT,
  expires_at TEXT,                               -- NULL = never expires (unsubscribe links)
  used_at TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE INDEX tokens_subscriber ON tokens (subscriber_id, kind);

CREATE TABLE downloads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  subscriber_id INTEGER NOT NULL REFERENCES subscribers(id) ON DELETE CASCADE,
  beat_slug TEXT NOT NULL,
  channel TEXT NOT NULL CHECK (channel IN ('web', 'discord')),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE INDEX downloads_beat ON downloads (beat_slug);
