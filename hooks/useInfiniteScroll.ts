import { useEffect, useEffectEvent, useRef } from "react";

/**
 * Calls `onLoadMore` when the returned sentinel element scrolls into view.
 *
 * The observer is recreated whenever `enabled` flips back to true, and a new
 * observer reports the sentinel's current state straight away. So if the
 * sentinel is still visible after a load finishes, the next load starts
 * automatically.
 */
export function useInfiniteScroll<T extends Element>(
  onLoadMore: () => void,
  enabled: boolean,
) {
  const sentinelRef = useRef<T>(null);
  const handleIntersect = useEffectEvent(onLoadMore);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!enabled || !sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) handleIntersect();
      },
      // Start loading slightly before the user reaches the bottom.
      { rootMargin: "200px" },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [enabled]);

  return sentinelRef;
}
