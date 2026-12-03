"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useSyncExternalStore } from "react";
import type { Connection } from "@/lib/connection";
import { parseRaw, readRaw } from "@/lib/storage";

const noSubscribe = () => () => {};

/**
 * The saved connection: undefined while rendering on the server,
 * null when nothing is saved.
 */
export function useStoredConnection(): Connection | null | undefined {
  const raw = useSyncExternalStore(noSubscribe, readRaw, () => undefined);
  // Memoised on the raw string so the object stays stable between renders.
  return useMemo(() => (raw === undefined ? undefined : parseRaw(raw)), [raw]);
}

/** Like useStoredConnection, but sends you to /connect if nothing is saved. */
export function useConnection(): Connection | null {
  const router = useRouter();
  const connection = useStoredConnection();

  useEffect(() => {
    if (connection === null) router.replace("/connect");
  }, [connection, router]);

  return connection ?? null;
}
