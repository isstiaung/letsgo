import type { IdeaStatus, JobKind, JobStatus, NodeKind, SwipeDirection } from "./constants";

export interface User { id: string; email: string; name: string }

export interface NodeRow {
  id: string;
  level: number;
  kind: NodeKind;
  parent_id: string | null;
  industry_id: string | null;
  label: string;
  description: string;
  meta: Record<string, unknown>;
  sort: number;
  generated: boolean;
  hidden: boolean;
}

export interface CardView extends NodeRow {
  /** breadcrumbs from industry down to the parent, for context on the card */
  path: { id: string; kind: NodeKind; label: string }[];
}

export interface SwipeRow { user_id: string; node_id: string; direction: SwipeDirection; note: string | null; updated_at: string }

export interface DeckSummary {
  id: string;               // "l1" | "l2:<industryId>" | "l3:<pathId>"
  level: 1 | 2 | 3;
  title: string;
  subtitle?: string;
  industry_id: string | null;
  total: number;
  mine_done: number;
  theirs_done: number;
  matched: number;
  /** for L2 decks: whether the generate button should show and why not */
  gate?: { both_finished: boolean; pending_job: boolean; new_pairs: number; generated_pairs: number };
}

export interface MatchNode extends NodeRow {
  mine: SwipeDirection | null;
  theirs: SwipeDirection | null;
  mine_note: string | null;
  theirs_note: string | null;
  idea_count: number;
  children: MatchNode[];
}

export interface IdeaRow {
  id: string;
  node_id: string;
  title: string;
  body: string;
  author_id: string;
  status: IdeaStatus;
  locked_at: string | null;
  error: string | null;
  created_at: string;
  updated_at: string;
}

export interface IdeaScoreRow { idea_id: string; user_id: string; discretionary: number | null; excitement: number | null; comment: string | null; updated_at: string }

export interface ReportRow {
  id: string;
  idea_id: string;
  version: number;
  markdown: string;
  scores: Record<string, { score: number; comment: string }>;
  sources: { title: string; url: string; note?: string }[];
  verdict: string | null;
  model: string;
  run_id: string | null;
  artifact_key: string | null;
  created_at: string;
}

export interface JobRow {
  id: string;
  kind: JobKind;
  payload: Record<string, unknown>;
  status: JobStatus;
  locked_at: string | null;
  error: string | null;
  created_at: string;
  finished_at: string | null;
}

export interface RunRow { id: string; started_at: string; finished_at: string | null; summary: Record<string, unknown> | null }
