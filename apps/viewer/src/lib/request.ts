import { NextResponse } from "next/server";
import { UpstreamError } from "./upstream";

/**
 * Reads a JSON body from a same-origin request only. Requiring
 * application/json forces a CORS preflight, which this app never approves,
 * so other websites can't use the proxy to probe your network.
 */
export async function readJson(request: Request): Promise<unknown> {
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return null;
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return null;
  }
  try {
    return await request.json();
  } catch {
    return null;
  }
}

export function errorResponse(error: unknown) {
  if (error instanceof UpstreamError) {
    return NextResponse.json(
      { error: error.message },
      { status: error.status },
    );
  }
  // Deliberately not logged: errors may contain addresses or credentials.
  return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
}

export const badRequest = (message: string) =>
  NextResponse.json({ error: message }, { status: 400 });
