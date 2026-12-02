CREATE TABLE IF NOT EXISTS follows (
  follower_id TEXT NOT NULL,
  artist_id TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (follower_id, artist_id)
);

CREATE TABLE IF NOT EXISTS sync_state (
  owner_id TEXT PRIMARY KEY,
  data TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS email_codes (
  email TEXT PRIMARY KEY,
  hash TEXT NOT NULL,
  expires INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS qr_sessions (
  id TEXT PRIMARY KEY,
  device TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  token TEXT,
  created_at INTEGER NOT NULL,
  expires INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS rate_limits (
  key TEXT PRIMARY KEY,
  count INTEGER NOT NULL DEFAULT 0,
  start INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS password_resets (
  email TEXT PRIMARY KEY,
  hash TEXT NOT NULL,
  expires INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS email_changes (
  user_id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  hash TEXT NOT NULL,
  expires INTEGER NOT NULL
);

ALTER TABLE releases ADD COLUMN reason TEXT;
ALTER TABLE releases ADD COLUMN offline_allowed INTEGER NOT NULL DEFAULT 0;
ALTER TABLE users ADD COLUMN password_hash TEXT;
ALTER TABLE users ADD COLUMN salt TEXT;
ALTER TABLE users ADD COLUMN token_version INTEGER NOT NULL DEFAULT 0;
ALTER TABLE users ADD COLUMN email_verified INTEGER NOT NULL DEFAULT 0;
ALTER TABLE users ADD COLUMN welcome_sent INTEGER NOT NULL DEFAULT 0;
ALTER TABLE artists ADD COLUMN owner_id TEXT;
UPDATE users SET email_verified = 1;
UPDATE users SET welcome_sent = 1;

CREATE TABLE IF NOT EXISTS workshop_items (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  author TEXT NOT NULL,
  kind TEXT NOT NULL,
  title TEXT NOT NULL,
  tags TEXT NOT NULL DEFAULT '',
  payload TEXT NOT NULL,
  preview TEXT NOT NULL DEFAULT '',
  downloads INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'published',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS workshop_items_kind ON workshop_items (kind, status, downloads);
CREATE INDEX IF NOT EXISTS workshop_items_user ON workshop_items (user_id);

CREATE TABLE IF NOT EXISTS workshop_installs (
  item_id TEXT NOT NULL,
  user_id TEXT NOT NULL,
  PRIMARY KEY (item_id, user_id)
);
