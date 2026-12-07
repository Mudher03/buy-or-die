import React from "react";
import { Star, ArrowLeft } from "@phosphor-icons/react";
import { go } from "../lib/router";
import { sfx } from "../lib/sound";

const V = {
  primary: "bg-mo text-line border-line hov-none",
  good: "bg-good text-line border-line",
  danger: "bg-rush text-line border-line",
  sage: "bg-sage text-line border-line",
  agency: "bg-agency text-line border-line",
  ghost: "bg-bg3 text-ink border-transparent hov",
  quiet: "bg-transparent text-dim border-transparent hov",
};
export function Btn({ v = "primary", size = "md", className = "", children, onClick, silent, ...rest }) {
  const solid = !["ghost", "quiet"].includes(v);
  const sz = size === "lg" ? "px-6 py-3.5 text-lg" : size === "sm" ? "px-3 py-1.5 text-sm" : "px-4.5 py-2.5 text-[15px]";
  return (
    <button {...rest} onClick={(e) => { if (!silent) sfx.click(); onClick?.(e); }}
      className={`press inline-flex items-center justify-center gap-2 rounded-[14px] font-display font-extrabold border-[3px] disabled:opacity-45 ${solid ? "shadow-[0_4px_0_var(--color-line)] active:shadow-[0_1px_0_var(--color-line)] active:translate-y-[3px]" : ""} ${V[v]} ${sz} ${className}`}>
      {children}
    </button>
  );
}
export const Kbd = ({ children, className = "" }) => <kbd className={`inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-md bg-line/60 border border-ink/20 text-[12px] font-bold font-body text-ink/90 ${className}`}>{children}</kbd>;

export function Bar({ pct, color = "var(--color-mo)", h = 10, className = "", label }) {
  return (
    <div className={`rounded-full bg-line/70 overflow-hidden ${className}`} style={{ height: h }} role="progressbar" aria-valuenow={Math.round(pct * 100)} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <div className="h-full rounded-full origin-left" style={{ width: "100%", transform: `scaleX(${Math.max(0, Math.min(1, pct))})`, background: color, transition: "transform 400ms var(--ease-out)" }} />
    </div>
  );
}
export function Stars({ n = 0, of = 3, size = 22, className = "" }) {
  return <span className={`inline-flex gap-0.5 ${className}`} role="img" aria-label={`${n} of ${of} stars`}>{Array.from({ length: of }, (_, i) => <Star key={i} size={size} weight="fill" color={i < n ? "var(--color-gold)" : "var(--color-bg4)"} />)}</span>;
}
export function Page({ title, sub, back, right, children, wide }) {
  return (
    <div className={`mx-auto w-full ${wide ? "max-w-[1240px]" : "max-w-[1040px]"} px-4 sm:px-6 py-6 pb-28 lg:pb-10`}>
      <header className="flex items-start gap-3 mb-6">
        {back ? <button aria-label="Back" onClick={() => go(back)} className="press hov mt-1 grid place-items-center w-10 h-10 rounded-xl bg-bg3 shrink-0"><ArrowLeft size={20} weight="bold" /></button> : null}
        <div className="min-w-0 flex-1">
          <h1 className="text-3xl sm:text-4xl">{title}</h1>
          {sub ? <p className="text-dim mt-1.5 max-w-[62ch]">{sub}</p> : null}
        </div>
        {right}
      </header>
      {children}
    </div>
  );
}
export const Empty = ({ title, children, action }) => (
  <div className="card p-8 text-center">
    <h3 className="text-xl">{title}</h3>
    <p className="text-dim mt-2 max-w-[48ch] mx-auto">{children}</p>
    {action ? <div className="mt-4">{action}</div> : null}
  </div>
);
export const Seg = ({ options, value, onChange, label }) => (
  <div role="radiogroup" aria-label={label} className="inline-flex flex-wrap gap-1 p-1 rounded-2xl bg-bg2 border-2 border-ink/8">
    {options.map(([id, text]) => (
      <button key={id} role="radio" aria-checked={value === id} onClick={() => onChange(id)} className={`press px-3.5 py-1.5 rounded-xl text-sm font-bold ${value === id ? "bg-mo text-line" : "text-dim hov"}`}>{text}</button>
    ))}
  </div>
);
