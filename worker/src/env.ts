export interface Env {
  DB: D1Database;
  ARTIFACTS: R2Bucket;
  ASSETS: Fetcher;
  /** Optional weekly reminder email; see lib/nudge.ts. */
  EMAIL?: SendEmail;
  NUDGE_FROM?: string;
  NUDGE_TO?: string;
  APP_URL?: string;
  ALLOWED_EMAILS: string;
  FOUNDER_NAMES?: string;
  ACCESS_TEAM_DOMAIN?: string;
  ACCESS_AUD?: string;
  HARNESS_SERVICE_TOKEN_ID?: string;
  DEV_USER_EMAIL?: string;
  DEV_HARNESS_SECRET?: string;
}

export type Principal = { kind: "user"; id: string; email: string; name: string } | { kind: "harness" };

export type AppVars = { principal: Principal; user: { id: string; email: string; name: string }; other: { id: string; email: string; name: string } };
