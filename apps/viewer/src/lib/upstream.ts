import type { Camera, Connection } from "./connection";

// Stateless pass-through to Frigate / go2rtc on the LAN. Nothing is cached,
// stored or logged: credentials only live for the length of one request.

export class UpstreamError extends Error {
  constructor(
    message: string,
    readonly status = 502,
  ) {
    super(message);
  }
}

async function call(c: Connection, path: string, init: RequestInit = {}) {
  try {
    return await fetch(c.url + path, {
      ...init,
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(5000),
    });
  } catch (error) {
    const cause = (error as { cause?: { code?: string } }).cause?.code ?? "";
    if (cause.includes("CERT") || cause.includes("SELF_SIGNED")) {
      throw new UpstreamError(
        "The server's HTTPS certificate isn't trusted. Use http:// on the internal port, or give it a valid certificate.",
      );
    }
    if ((error as Error).name === "TimeoutError") {
      throw new UpstreamError("The server didn't respond within 5 seconds.");
    }
    throw new UpstreamError("Couldn't reach the server. Check the address.");
  }
}

/** Returns the headers needed to authenticate this one request. */
async function authHeaders(c: Connection): Promise<Record<string, string>> {
  if (!c.username) return {};

  if (c.type === "go2rtc") {
    const token = Buffer.from(`${c.username}:${c.password ?? ""}`).toString(
      "base64",
    );
    return { Authorization: `Basic ${token}` };
  }

  const res = await call(c, "/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user: c.username, password: c.password ?? "" }),
  });
  if (!res.ok) throw new UpstreamError("Frigate rejected the login.", 401);
  const token = res.headers
    .getSetCookie()
    .map((cookie) => cookie.split(";")[0])
    .find((cookie) => cookie.startsWith("frigate_token="));
  if (!token) throw new UpstreamError("Frigate didn't return a session.", 401);
  return { Cookie: token };
}

async function json(res: Response) {
  if (res.status === 401 || res.status === 403) {
    throw new UpstreamError(
      "The server needs a valid username and password.",
      401,
    );
  }
  if (!res.ok) throw new UpstreamError(`The server returned ${res.status}.`);
  try {
    return (await res.json()) as unknown;
  } catch {
    throw new UpstreamError("The server's response wasn't what we expected.");
  }
}

type FrigateCamera = {
  enabled?: boolean;
  live?: { stream_name?: string; streams?: Record<string, string> };
};

export async function listCameras(c: Connection): Promise<Camera[]> {
  const headers = await authHeaders(c);

  if (c.type === "go2rtc") {
    const streams = await json(await call(c, "/api/streams", { headers }));
    if (!streams || typeof streams !== "object") return [];
    return Object.keys(streams).map((name) => ({ name, stream: name }));
  }

  const config = (await json(await call(c, "/api/config", { headers }))) as {
    cameras?: Record<string, FrigateCamera>;
  };
  return Object.entries(config?.cameras ?? {})
    .filter(([, cam]) => cam.enabled !== false)
    .map(([name, cam]) => ({
      name,
      // 0.14+ uses live.streams, older versions live.stream_name.
      stream:
        Object.values(cam.live?.streams ?? {})[0] ??
        cam.live?.stream_name ??
        name,
    }));
}

/** Exchanges a WebRTC offer for an answer. Media then flows directly. */
export async function exchangeOffer(
  c: Connection,
  stream: string,
  sdp: string,
): Promise<string> {
  const headers = await authHeaders(c);
  // Frigate's nginx proxies its bundled go2rtc under /api/go2rtc.
  const path = c.type === "frigate" ? "/api/go2rtc/webrtc" : "/api/webrtc";
  const res = await call(c, `${path}?src=${encodeURIComponent(stream)}`, {
    method: "POST",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify({ type: "offer", sdp }),
  });
  const answer = (await json(res)) as { sdp?: unknown };
  if (typeof answer?.sdp !== "string") {
    throw new UpstreamError("The stream didn't start. Check the camera name.");
  }
  return answer.sdp;
}
