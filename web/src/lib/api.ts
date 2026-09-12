export class ApiError extends Error {
  constructor(public status: number, message: string) { super(message); }
}
export async function api<T = any>(path: string, init?: RequestInit & { json?: unknown }): Promise<T> {
  const headers: Record<string, string> = { ...(init?.headers as Record<string, string>) };
  let body = init?.body;
  if (init?.json !== undefined) { headers["content-type"] = "application/json"; body = JSON.stringify(init.json); }
  const res = await fetch(`/api${path}`, { ...init, headers, body, credentials: "include" });
  if (!res.ok) {
    let msg = res.statusText;
    try { const e = await res.json(); msg = typeof e.error === "string" ? e.error : JSON.stringify(e.error ?? e); } catch {}
    throw new ApiError(res.status, msg);
  }
  return res.json();
}
