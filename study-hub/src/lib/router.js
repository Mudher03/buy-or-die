import { useSyncExternalStore } from "react";

const sub = (f) => { window.addEventListener("hashchange", f); return () => window.removeEventListener("hashchange", f); };
const snap = () => window.location.hash || "#/";
export function useRoute() {
  const hash = useSyncExternalStore(sub, snap);
  const [p, q = ""] = hash.replace(/^#/, "").split("?");
  const parts = p.split("/").filter(Boolean);
  return { path: "/" + parts.join("/"), parts, query: Object.fromEntries(new URLSearchParams(q)) };
}
export const go = (to) => { window.location.hash = to; window.scrollTo(0, 0); };
export const back = (fallback = "/") => { if (window.history.length > 1) window.history.back(); else go(fallback); };
