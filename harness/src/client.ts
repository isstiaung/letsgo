import { cfg } from "./config";

function headers(extra: Record<string, string> = {}) {
  const h: Record<string, string> = { ...extra };
  if (cfg.accessId && cfg.accessSecret) {
    h["CF-Access-Client-Id"] = cfg.accessId;
    h["CF-Access-Client-Secret"] = cfg.accessSecret;
  } else if (cfg.devSecret) {
    h["authorization"] = `Bearer ${cfg.devSecret}`;
  }
  return h;
}

export async function call<T = any>(path: string, body?: unknown, method = "POST"): Promise<T> {
  const res = await fetch(`${cfg.url}/api/harness${path}`, {
    method,
    headers: headers(body !== undefined ? { "content-type": "application/json" } : {}),
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`${method} ${path} → ${res.status}: ${text.slice(0, 500)}`);
  return text ? JSON.parse(text) : (undefined as T);
}

export async function putArtifact(key: string, content: string, contentType = "application/json") {
  const res = await fetch(`${cfg.url}/api/harness/artifacts/${key}`, { method: "PUT", headers: headers({ "content-type": contentType }), body: content });
  if (!res.ok) throw new Error(`artifact ${key} → ${res.status}`);
  return key;
}
