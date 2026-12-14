import { useSyncExternalStore } from "react";
import { DEFAULT_COLUMNS, GRID_BREAKPOINTS } from "@/lib/grid";

function subscribe(onChange: () => void) {
  const lists = GRID_BREAKPOINTS.map(({ query }) => window.matchMedia(query));
  lists.forEach((list) => list.addEventListener("change", onChange));
  return () =>
    lists.forEach((list) => list.removeEventListener("change", onChange));
}

function getSnapshot(): number {
  const match = GRID_BREAKPOINTS.find(
    ({ query }) => window.matchMedia(query).matches,
  );
  return match?.columns ?? 1;
}

const getServerSnapshot = () => DEFAULT_COLUMNS;

/** Current number of product grid columns, updated on viewport resize. */
export function useColumnCount(): number {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
