"use client";

import { useSyncExternalStore } from "react";

/**
 * Subscribes to `prefers-reduced-motion` as an external store.
 *
 * Deliberately not `useEffect` + `setState`: reading the query in an effect and
 * setting state synchronously triggers a cascading render on every mount, which
 * React's lint rules flag. `useSyncExternalStore` reads it during render
 * instead, so consumers can derive from it rather than storing a copy.
 *
 * The server snapshot is `false` — markup is generated assuming motion is
 * allowed, then corrected on the client if the user has asked for less.
 */

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

const getSnapshot = () => window.matchMedia(QUERY).matches;
const getServerSnapshot = () => false;

export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
