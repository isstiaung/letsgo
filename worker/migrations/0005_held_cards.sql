-- Cards made by "More like this" resemble the card they came from, so showing them to the other founder
-- early would give away the asker's yes. Each stays out of the other founder's sight until that founder
-- has answered the source card. Kept in its own table so it is never sent along with a card.
CREATE TABLE held_cards (
  node_id TEXT PRIMARY KEY REFERENCES nodes(id),
  source_id TEXT NOT NULL,
  asked_by TEXT NOT NULL REFERENCES users(id),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX held_cards_source ON held_cards(source_id);

-- Cards that earlier "More like this" requests already made.
INSERT INTO held_cards (node_id, source_id, asked_by)
SELECT n.id, json_extract(j.payload, '$.node_id'), j.created_by
FROM nodes n JOIN jobs j ON j.id = n.job_id
WHERE j.kind = 'more_like' AND n.kind = 'opportunity' AND j.created_by IS NOT NULL AND json_extract(j.payload, '$.node_id') IS NOT NULL;
