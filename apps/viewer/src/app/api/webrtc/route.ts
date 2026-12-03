import { NextResponse } from "next/server";
import { isValidStream, parseConnection } from "@/lib/connection";
import { badRequest, errorResponse, readJson } from "@/lib/request";
import { exchangeOffer } from "@/lib/upstream";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = (await readJson(request)) as Record<string, unknown> | null;
  const connection = parseConnection(body?.connection);
  const { stream, sdp } = body ?? {};
  if (
    !connection ||
    !isValidStream(stream) ||
    typeof sdp !== "string" ||
    sdp.length > 20_000
  ) {
    return badRequest("Invalid stream request.");
  }
  try {
    return NextResponse.json({
      sdp: await exchangeOffer(connection, stream, sdp),
    });
  } catch (error) {
    return errorResponse(error);
  }
}
