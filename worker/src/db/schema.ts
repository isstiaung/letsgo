import { integer, sqliteTable, text, primaryKey, uniqueIndex, index } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

const now = sql`(datetime('now'))`;

export const users = sqliteTable("users", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  created_at: text("created_at").notNull().default(now),
});

export const profiles = sqliteTable("profiles", {
  user_id: text("user_id").primaryKey().references(() => users.id),
  answers: text("answers").notNull().default("{}"),
  updated_at: text("updated_at").notNull().default(now),
});

export const nodes = sqliteTable(
  "nodes",
  {
    id: text("id").primaryKey(),
    level: integer("level").notNull(),
    kind: text("kind").notNull(),
    parent_id: text("parent_id"),
    industry_id: text("industry_id"),
    label: text("label").notNull(),
    description: text("description").notNull().default(""),
    meta: text("meta").notNull().default("{}"),
    sort: integer("sort").notNull().default(0),
    generated: integer("generated").notNull().default(0),
    job_id: text("job_id"),
    created_by: text("created_by"),
    hidden: integer("hidden").notNull().default(0),
    created_at: text("created_at").notNull().default(now),
  },
  (t) => ({ parent: index("nodes_parent").on(t.parent_id), ik: index("nodes_industry_kind").on(t.industry_id, t.kind) }),
);

export const swipes = sqliteTable(
  "swipes",
  {
    user_id: text("user_id").notNull(),
    node_id: text("node_id").notNull(),
    direction: text("direction").notNull(),
    note: text("note"),
    updated_at: text("updated_at").notNull().default(now),
  },
  (t) => ({ pk: primaryKey({ columns: [t.user_id, t.node_id] }), node: index("swipes_node").on(t.node_id) }),
);

export const jobs = sqliteTable("jobs", {
  id: text("id").primaryKey(),
  kind: text("kind").notNull(),
  payload: text("payload").notNull().default("{}"),
  status: text("status").notNull().default("queued"),
  locked_at: text("locked_at"),
  error: text("error"),
  result: text("result"),
  created_by: text("created_by"),
  created_at: text("created_at").notNull().default(now),
  finished_at: text("finished_at"),
});

export const ideas = sqliteTable("ideas", {
  id: text("id").primaryKey(),
  node_id: text("node_id").notNull(),
  title: text("title").notNull(),
  body: text("body").notNull().default(""),
  author_id: text("author_id").notNull(),
  status: text("status").notNull().default("draft"),
  locked_at: text("locked_at"),
  error: text("error"),
  watch: integer("watch").notNull().default(0),
  focus: text("focus"),
  created_at: text("created_at").notNull().default(now),
  updated_at: text("updated_at").notNull().default(now),
});

export const ideaScores = sqliteTable(
  "idea_scores",
  {
    idea_id: text("idea_id").notNull(),
    user_id: text("user_id").notNull(),
    discretionary: integer("discretionary"),
    excitement: integer("excitement"),
    comment: text("comment"),
    updated_at: text("updated_at").notNull().default(now),
  },
  (t) => ({ pk: primaryKey({ columns: [t.idea_id, t.user_id] }) }),
);

export const reports = sqliteTable(
  "reports",
  {
    id: text("id").primaryKey(),
    idea_id: text("idea_id").notNull(),
    version: integer("version").notNull(),
    markdown: text("markdown").notNull(),
    scores: text("scores").notNull().default("{}"),
    sources: text("sources").notNull().default("[]"),
    verdict: text("verdict"),
    changed: text("changed"),
    model: text("model").notNull(),
    run_id: text("run_id"),
    artifact_key: text("artifact_key"),
    created_at: text("created_at").notNull().default(now),
  },
  (t) => ({ uv: uniqueIndex("reports_idea_version").on(t.idea_id, t.version) }),
);

export const runs = sqliteTable("runs", {
  id: text("id").primaryKey(),
  started_at: text("started_at").notNull().default(now),
  finished_at: text("finished_at"),
  summary: text("summary"),
});

export const notifications = sqliteTable(
  "notifications",
  {
    id: text("id").primaryKey(),
    user_id: text("user_id").notNull(),
    kind: text("kind").notNull(),
    title: text("title").notNull(),
    body: text("body").notNull().default(""),
    link: text("link"),
    created_at: text("created_at").notNull().default(now),
    read_at: text("read_at"),
  },
  (t) => ({ user: index("notifications_user").on(t.user_id, t.read_at, t.created_at) }),
);

export const validationSteps = sqliteTable("validation_steps", {
  id: text("id").primaryKey(),
  idea_id: text("idea_id").notNull(),
  kind: text("kind").notNull(),
  text: text("text").notNull(),
  source: text("source").notNull().default("founder"),
  target: integer("target").notNull().default(1),
  count: integer("count").notNull().default(0),
  learned: text("learned").notNull().default(""),
  sort: integer("sort").notNull().default(0),
  updated_by: text("updated_by"),
  created_at: text("created_at").notNull().default(now),
  updated_at: text("updated_at").notNull().default(now),
});

/** See migration 0005: a "More like this" card is held back from the founder who didn't ask until they answer its source card. */
export const heldCards = sqliteTable("held_cards", {
  node_id: text("node_id").primaryKey(),
  source_id: text("source_id").notNull(),
  asked_by: text("asked_by").notNull(),
  created_at: text("created_at").notNull().default(now),
});

export const faceoffs = sqliteTable(
  "faceoffs",
  {
    user_id: text("user_id").notNull(),
    idea_a: text("idea_a").notNull(),
    idea_b: text("idea_b").notNull(),
    winner_id: text("winner_id"),
    created_at: text("created_at").notNull().default(now),
  },
  (t) => ({ pk: primaryKey({ columns: [t.user_id, t.idea_a, t.idea_b] }) }),
);
