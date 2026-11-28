ALTER TABLE users ADD COLUMN welcome_sent INTEGER NOT NULL DEFAULT 0;
UPDATE users SET welcome_sent = 1;
