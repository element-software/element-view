import { parseConnection, type Connection } from "./connection";

// The connection lives only in this browser. sessionStorage by default
// (gone when the tab closes); localStorage only if you tick "remember".
const KEY = "element-view:connection";

export function readRaw(): string | null {
  return sessionStorage.getItem(KEY) ?? localStorage.getItem(KEY);
}

export function parseRaw(raw: string | null): Connection | null {
  if (!raw) return null;
  try {
    return parseConnection(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function saveConnection(connection: Connection, remember: boolean) {
  forgetConnection();
  (remember ? localStorage : sessionStorage).setItem(
    KEY,
    JSON.stringify(connection),
  );
}

export function forgetConnection() {
  sessionStorage.removeItem(KEY);
  localStorage.removeItem(KEY);
}

export function isRemembered() {
  return localStorage.getItem(KEY) !== null;
}

export async function postJson<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) throw new Error(data.error ?? `Request failed (${res.status}).`);
  return data;
}
