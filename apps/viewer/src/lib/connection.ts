// Shared by the browser (storage) and the local proxy (validation).
// Keep this file free of imports so `node --test` can load it directly.

export type SourceType = "frigate" | "go2rtc";

export type Connection = {
  type: SourceType;
  /** Origin only, e.g. http://192.168.1.10:1984 */
  url: string;
  username?: string;
  password?: string;
};

export type Camera = { name: string; stream: string };

const STREAM_PATTERN = /^[\w.-]{1,64}$/;

export function isValidStream(value: unknown): value is string {
  return typeof value === "string" && STREAM_PATTERN.test(value);
}

function isPrivateIPv4(host: string): boolean {
  const parts = host.split(".").map(Number);
  if (
    parts.length !== 4 ||
    parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)
  ) {
    return false;
  }
  const [a, b] = parts;
  return (
    a === 10 ||
    a === 127 ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168)
  );
}

/**
 * Only addresses on the local network are allowed, so the proxy can't be
 * used to reach the internet.
 * ponytail: checks the hostname, not the resolved IP. A .local name that
 * resolves to a public address would pass; resolve and re-check with
 * node:dns if the proxy is ever exposed beyond a trusted LAN.
 */
export function isLanHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (host === "localhost" || host === "::1") return true;
  if (/^f[cd][0-9a-f]{2}:/.test(host)) return true; // IPv6 unique local
  if (/^\d+\.\d+\.\d+\.\d+$/.test(host)) return isPrivateIPv4(host);
  return /^[a-z0-9-]+(\.[a-z0-9-]+)*\.(local|lan|home\.arpa)$/.test(host);
}

/** Validates untrusted input. Returns null rather than throwing. */
export function parseConnection(input: unknown): Connection | null {
  if (!input || typeof input !== "object") return null;
  const { type, url, username, password } = input as Record<string, unknown>;

  if (type !== "frigate" && type !== "go2rtc") return null;
  if (typeof url !== "string" || url.length > 256) return null;
  if (username !== undefined && typeof username !== "string") return null;
  if (password !== undefined && typeof password !== "string") return null;
  if ((username?.length ?? 0) > 128 || (password?.length ?? 0) > 256) {
    return null;
  }

  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
  if (parsed.username || parsed.password) return null;
  if (!isLanHost(parsed.hostname)) return null;

  return {
    type,
    url: parsed.origin,
    ...(username ? { username } : {}),
    ...(password ? { password } : {}),
  };
}
