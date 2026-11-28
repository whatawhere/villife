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

ALTER TABLE artists ADD COLUMN owner_id TEXT;
