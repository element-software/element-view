"use client";

import { ArrowLeft, Maximize } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useRef } from "react";
import { LiveVideo } from "@/components/live-video";
import { useConnection } from "@/components/use-connection";
import { isValidStream } from "@/lib/connection";

export default function CameraPage() {
  const { stream } = useParams<{ stream: string }>();
  const connection = useConnection();
  const frame = useRef<HTMLDivElement>(null);
  const name = decodeURIComponent(stream);

  if (!isValidStream(name)) {
    return <p className="viewer-message">Unknown camera.</p>;
  }

  return (
    <div className="camera-single" ref={frame}>
      <div className="camera-single-bar">
        <Link className="button button-secondary button-small" href="/">
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          All cameras
        </Link>
        <h1>{name.replaceAll("_", " ")}</h1>
        <button
          className="button button-secondary button-small"
          type="button"
          onClick={() => frame.current?.requestFullscreen()}
        >
          <Maximize aria-hidden="true" className="h-4 w-4" />
          Full screen
        </button>
      </div>
      {connection ? (
        <LiveVideo
          className="camera-single-video"
          connection={connection}
          stream={name}
        />
      ) : null}
    </div>
  );
}
