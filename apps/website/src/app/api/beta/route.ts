import { NextResponse } from "next/server";

type Submission = Record<string, unknown>;
const required = [
  "email",
  "manufacturer",
  "model",
  "platform",
  "currentApp",
  "reason",
] as const;

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  const endpoint = process.env.BETA_SUBMISSION_ENDPOINT;
  if (!endpoint)
    return NextResponse.json(
      { error: "Beta registration is not configured." },
      { status: 503 },
    );
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin)
    return NextResponse.json(
      { error: "Invalid request origin." },
      { status: 403 },
    );
  if (Number(request.headers.get("content-length") ?? 0) > 12_000)
    return NextResponse.json(
      { error: "Submission is too large." },
      { status: 413 },
    );

  let body: Submission;
  try {
    body = (await request.json()) as Submission;
  } catch {
    return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
  }
  if (text(body.website, 200)) return NextResponse.json({ ok: true });
  const data = {
    email: text(body.email, 254),
    manufacturer: text(body.manufacturer, 100),
    model: text(body.model, 100),
    platform: text(body.platform, 20),
    currentApp: text(body.currentApp, 100),
    reason: text(body.reason, 1500),
    feedback: text(body.feedback, 1500),
    consent: body.consent === "yes",
    submittedAt: new Date().toISOString(),
  };
  if (
    required.some((field) => !data[field]) ||
    !data.consent ||
    !/^\S+@\S+\.\S+$/.test(data.email)
  )
    return NextResponse.json(
      { error: "Complete all required fields and provide consent." },
      { status: 400 },
    );

  let target: URL;
  try {
    target = new URL(endpoint);
  } catch {
    return NextResponse.json(
      { error: "Submission service is misconfigured." },
      { status: 503 },
    );
  }
  if (target.protocol !== "https:")
    return NextResponse.json(
      { error: "Submission service must use HTTPS." },
      { status: 503 },
    );
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (process.env.BETA_SUBMISSION_TOKEN)
    headers.Authorization = `Bearer ${process.env.BETA_SUBMISSION_TOKEN}`;
  try {
    const response = await fetch(target, {
      method: "POST",
      headers,
      body: JSON.stringify(data),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error("Provider rejected submission");
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "The submission service is temporarily unavailable." },
      { status: 502 },
    );
  }
}
