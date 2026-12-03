import { NextResponse } from "next/server";
import { parseConnection } from "@/lib/connection";
import { badRequest, errorResponse, readJson } from "@/lib/request";
import { listCameras } from "@/lib/upstream";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const connection = parseConnection(await readJson(request));
  if (!connection) {
    return badRequest(
      "Enter a local network address, e.g. http://192.168.1.10:1984.",
    );
  }
  try {
    return NextResponse.json({ cameras: await listCameras(connection) });
  } catch (error) {
    return errorResponse(error);
  }
}
