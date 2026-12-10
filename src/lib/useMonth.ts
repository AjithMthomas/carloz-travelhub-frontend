import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** This month (0-11) in the visitor's own clock; December while the page is built and hydrated. */
export function useMonth(): number {
  return useSyncExternalStore(noop, () => new Date().getMonth(), () => 11);
}
