/** Number of products rendered on first load. */
export const INITIAL_PAGE_SIZE = 9;

/** Number of products appended on each infinite-scroll step. */
export const PAGE_SIZE = 6;

/**
 * Simulated latency for each infinite-scroll step. The catalogue is already in
 * memory, so this only exists to make the loading state visible.
 */
export const LOAD_MORE_DELAY_MS = 600;
