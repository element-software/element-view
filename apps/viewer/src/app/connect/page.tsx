"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useStoredConnection } from "@/components/use-connection";
import type { Camera, Connection, SourceType } from "@/lib/connection";
import {
  forgetConnection,
  isRemembered,
  postJson,
  saveConnection,
} from "@/lib/storage";

const PLACEHOLDER: Record<SourceType, string> = {
  frigate: "http://192.168.1.10:5000",
  go2rtc: "http://192.168.1.10:1984",
};

export default function ConnectPage() {
  const saved = useStoredConnection();
  // Wait for the browser so the form starts with any saved details.
  return saved === undefined ? null : <ConnectForm saved={saved} />;
}

function ConnectForm({ saved }: { saved: Connection | null }) {
  const router = useRouter();
  const [type, setType] = useState<SourceType>(saved?.type ?? "frigate");
  const [url, setUrl] = useState(saved?.url ?? "");
  const [username, setUsername] = useState(saved?.username ?? "");
  const [password, setPassword] = useState(saved?.password ?? "");
  const [remember, setRemember] = useState(() => isRemembered());
  const [hasSaved, setHasSaved] = useState(saved !== null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const connection = {
      type,
      url: url.trim(),
      ...(username ? { username, password } : {}),
    };
    try {
      const { cameras } = await postJson<{ cameras: Camera[] }>(
        "/api/cameras",
        connection,
      );
      if (cameras.length === 0) {
        throw new Error("Connected, but no cameras were found.");
      }
      saveConnection(
        { ...connection, url: new URL(connection.url).origin },
        remember,
      );
      router.push("/");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  function onForget() {
    forgetConnection();
    setUrl("");
    setUsername("");
    setPassword("");
    setRemember(false);
    setHasSaved(false);
  }

  return (
    <div className="viewer-narrow">
      <h1 className="viewer-title">Connect to your cameras</h1>
      <p className="viewer-intro">
        Element View talks to Frigate or go2rtc on your local network. Your
        details stay in this browser and video goes straight from your server to
        this screen.
      </p>

      <form className="form-panel form-grid" onSubmit={onSubmit}>
        <div className="form-field">
          <label htmlFor="type">Server type</label>
          <select
            id="type"
            value={type}
            onChange={(e) => setType(e.target.value as SourceType)}
          >
            <option value="frigate">Frigate</option>
            <option value="go2rtc">go2rtc</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="url">Address</label>
          <input
            id="url"
            type="url"
            required
            inputMode="url"
            autoComplete="off"
            placeholder={PLACEHOLDER[type]}
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            aria-describedby="url-help"
          />
          <p className="form-help" id="url-help">
            {type === "frigate"
              ? "Use port 5000 (no login), or 8971 with a username and password. 8971 needs a valid certificate or TLS turned off."
              : "go2rtc's API port, normally 1984."}{" "}
            Local addresses only.
          </p>
        </div>

        <div className="form-grid form-grid-cols">
          <div className="form-field">
            <label htmlFor="username">Username (optional)</label>
            <input
              id="username"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="form-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              disabled={!username}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        <div className="checkbox-field">
          <input
            id="remember"
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
          <label htmlFor="remember">
            Remember on this device. Leave unticked to forget everything when
            you close the tab.
          </label>
        </div>

        {error ? (
          <p className="form-alert" role="alert">
            {error}
          </p>
        ) : null}

        <div className="viewer-actions">
          <button
            className="button button-primary"
            type="submit"
            disabled={busy}
          >
            {busy ? "Connecting…" : "Connect"}
          </button>
          {hasSaved ? (
            <button
              className="button button-quiet"
              type="button"
              onClick={onForget}
            >
              Forget this connection
            </button>
          ) : null}
        </div>
      </form>
    </div>
  );
}
