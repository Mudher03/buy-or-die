// Keeps keyboard focus inside an open dialog, closes it on Escape, and hands focus back when it shuts.
import { useEffect, useRef } from "react";
export function useTrap(open, onClose) {
  const ref = useRef(null); const opener = useRef(null);
  // remember the last thing focused outside the dialog (autoFocus moves focus before effects run)
  useEffect(() => {
    const f = (e) => { if (!e.target.closest?.("[role=dialog]")) opener.current = e.target; };
    const c = (e) => { const b = e.target.closest?.("button, a[href]"); if (b && !b.closest("[role=dialog]")) opener.current = b; };
    document.addEventListener("focusin", f); document.addEventListener("click", c, true);
    return () => { document.removeEventListener("focusin", f); document.removeEventListener("click", c, true); };
  }, []);
  useEffect(() => {
    if (!open) return;
    const before = opener.current;
    const h = (e) => {
      if (e.key === "Escape" && onClose) { e.preventDefault(); e.stopPropagation(); onClose(); return; }
      if (e.key !== "Tab" || !ref.current) return;
      const els = [...ref.current.querySelectorAll("button, a[href], input, textarea, select, [tabindex]:not([tabindex='-1'])")].filter((x) => !x.disabled);
      if (!els.length) return;
      const first = els[0], lastEl = els[els.length - 1];
      if (!ref.current.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
      else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", h, true);
    return () => { window.removeEventListener("keydown", h, true); if (before && before.focus && document.contains(before)) before.focus(); };
  }, [open, onClose]);
  return ref;
}
