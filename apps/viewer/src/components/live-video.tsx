"use client";

import { useEffect, useRef, useState } from "react";
import type { Connection } from "@/lib/connection";
import { openStream } from "@/lib/webrtc";

type Status = "connecting" | "live" | "error";

export function LiveVideo({
  connection,
  stream,
  className = "",
}: {
  connection: Connection;
  stream: string;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<Status>("connecting");
  const [message, setMessage] = useState("");
  const [attempt, setAttempt] = useState(0);
  const failures = useRef(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let pc: RTCPeerConnection | undefined;
    let retry: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;

    const fail = (reason: string) => {
      if (cancelled || retry) return;
      setStatus("error");
      setMessage(reason);
      // Back off 2s, 4s, 8s … up to 30s.
      retry = setTimeout(
        () => setAttempt((n) => n + 1),
        Math.min(30_000, 2000 * 2 ** Math.min(failures.current++, 4)),
      );
    };

    setStatus("connecting");
    openStream(video, connection, stream)
      .then((opened) => {
        if (cancelled) return opened.close();
        pc = opened;
        pc.addEventListener("connectionstatechange", () => {
          if (pc?.connectionState === "connected") {
            setStatus("live");
            failures.current = 0;
          }
          if (
            pc?.connectionState === "failed" ||
            pc?.connectionState === "disconnected"
          ) {
            fail("Connection lost. Retrying…");
          }
        });
      })
      .catch((error: Error) => fail(error.message));

    return () => {
      cancelled = true;
      clearTimeout(retry);
      pc?.close();
      video.srcObject = null;
    };
    // `attempt` is the retry trigger.
  }, [connection, stream, attempt]);

  return (
    <div className={`live-video ${className}`}>
      <video ref={videoRef} autoPlay muted playsInline aria-label={stream} />
      {status !== "live" && (
        <div className="live-video-status" role="status">
          {status === "connecting" ? (
            <span className="live-video-spinner" aria-hidden="true" />
          ) : null}
          <span>{status === "connecting" ? "Connecting…" : message}</span>
        </div>
      )}
    </div>
  );
}
