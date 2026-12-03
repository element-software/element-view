"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LiveVideo } from "@/components/live-video";
import { useConnection } from "@/components/use-connection";
import type { Camera } from "@/lib/connection";
import { postJson } from "@/lib/storage";

export default function CamerasPage() {
  const connection = useConnection();
  const [cameras, setCameras] = useState<Camera[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!connection) return;
    postJson<{ cameras: Camera[] }>("/api/cameras", connection)
      .then((data) => setCameras(data.cameras))
      .catch((e: Error) => setError(e.message));
  }, [connection]);

  if (error) {
    return (
      <div className="viewer-message">
        <p className="form-alert">{error}</p>
        <Link className="button button-primary" href="/connect">
          Check connection
        </Link>
      </div>
    );
  }
  if (!connection || !cameras) {
    return (
      <p className="viewer-message" role="status">
        Loading cameras…
      </p>
    );
  }
  if (cameras.length === 0) {
    return <p className="viewer-message">No cameras found on this server.</p>;
  }

  return (
    <>
      <h1 className="sr-only">Cameras</h1>
      <ul className="camera-wall">
        {cameras.map((camera) => (
          <li key={camera.name}>
            <Link
              className="camera-wall-tile"
              href={`/camera/${encodeURIComponent(camera.stream)}`}
            >
              <LiveVideo connection={connection} stream={camera.stream} />
              <span className="camera-wall-name">
                {camera.name.replaceAll("_", " ")}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
