-- Validation tracker, idea face-off, and monthly report refresh.
CREATE TABLE validation_steps (
  id TEXT PRIMARY KEY,
  idea_id TEXT NOT NULL REFERENCES ideas(id),
  kind TEXT NOT NULL,
  text TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'founder',
  target INTEGER NOT NULL DEFAULT 1,
  count INTEGER NOT NULL DEFAULT 0,
  learned TEXT NOT NULL DEFAULT '',
  sort INTEGER NOT NULL DEFAULT 0,
  updated_by TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX validation_steps_idea ON validation_steps(idea_id);

-- idea_a < idea_b, so a pair has one row per founder. winner_id NULL means too close to call.
CREATE TABLE faceoffs (
  user_id TEXT NOT NULL REFERENCES users(id),
  idea_a TEXT NOT NULL REFERENCES ideas(id),
  idea_b TEXT NOT NULL REFERENCES ideas(id),
  winner_id TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, idea_a, idea_b)
);

ALTER TABLE ideas ADD COLUMN watch INTEGER NOT NULL DEFAULT 0;
ALTER TABLE ideas ADD COLUMN focus TEXT;
ALTER TABLE reports ADD COLUMN changed TEXT;
