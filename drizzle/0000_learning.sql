CREATE TABLE learning_events (
 seq INTEGER PRIMARY KEY AUTOINCREMENT,
 owner TEXT NOT NULL,
 event_id TEXT NOT NULL,
 payload TEXT NOT NULL,
 UNIQUE(owner, event_id)
);
--> statement-breakpoint
CREATE INDEX learning_owner_seq ON learning_events(owner, seq);
