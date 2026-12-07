import React, { useCallback, useEffect, useRef, useState } from "react";
import { Camera, Trash, ArrowRight, ArrowCounterClockwise, Notepad, Cards } from "@phosphor-icons/react";
import { EPS, C, FR, T, today } from "../lib/content";
import { useStore } from "../lib/store";
import { go } from "../lib/router";
import { sfx } from "../lib/sound";
import { party } from "../lib/fx";
import { Page, Btn, Kbd, Seg } from "../ui/kit";
import { Toon, Speech } from "../ui/Cast";
import { EpGrid, typing, modKey } from "./support";

const RATINGS = [
  { id: "nailed", label: "Nailed it", v: "good", xp: 30, color: "var(--color-good)" },
  { id: "partly", label: "Partly", v: "primary", xp: 20, color: "var(--color-mo)" },
  { id: "missed", label: "Missed it", v: "danger", xp: 10, color: "var(--color-rush)" },
];
const RATING = Object.fromEntries(RATINGS.map((r) => [r.id, r]));
const REACT = {
  nailed: { who: "RUSH", pose: "celebrate", line: "Yes! Full marks energy. Do it again on exam day." },
  partly: { who: "SAGE", pose: "think", line: "Most of it is there. Read the lines you skipped, then write it once more." },
  missed: { who: "SAGE", pose: "proud", line: "Good, now you know what to fix. Copy the model answer by hand and try again tomorrow." },
};
const MIN = 20;

// Shrinks a photo to at most 1000 px wide, as a JPEG, so it fits in local storage.
function shrink(file) {
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onerror = () => reject(new Error("read"));
    fr.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("image"));
      img.onload = () => {
        const k = Math.min(1, 1000 / img.width); const c = document.createElement("canvas");
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL("image/jpeg", 0.7));
      };
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  });
}
// Can local storage take this much more? If not, the photo stays on this page only.
function fits(str) { if (!str) return true; try { localStorage.setItem("buy-or-die-probe", str); localStorage.removeItem("buy-or-die-probe"); return true; } catch { try { localStorage.removeItem("buy-or-die-probe"); } catch { /* nothing to clean */ } return false; } }

const Badge = ({ rating }) => { const r = RATING[rating]; return r ? <span className="chip !text-ink border-2 shrink-0" style={{ borderColor: r.color }}>{r.label}</span> : null; };

function Question({ ep }) {
  const meta = EPS[ep - 1]; const model = C.models["V" + ep]; const fr = FR["V" + ep];
  const saved = useStore((s) => s.arena[ep]);
  const [mode, setMode] = useState(saved?.photo && !saved?.text ? "photo" : "text");
  const [text, setText] = useState(saved?.text || ""); const [photo, setPhoto] = useState(saved?.photo || null);
  const [shown, setShown] = useState(false); const [rated, setRated] = useState(null); const [note, setNote] = useState(""); const [busy, setBusy] = useState(false);
  const [gain, setGain] = useState(0); const fileRef = useRef(null); const revealRef = useRef(null);
  const ready = text.trim().length >= MIN || !!photo;

  // Saves to the store. If the photo does not fit, it is kept on this page and the rest is saved without it.
  const save = useCallback((entry) => {
    const st = useStore.getState(); const prev = st.arena;
    const put = (e) => st.set({ arena: { ...useStore.getState().arena, [ep]: e } });
    if (entry.photo && !fits(entry.photo)) { setNote("Your photo is too big to keep after you close this page. It stays here for now, and your rating is saved."); entry = { ...entry, photo: null }; }
    try { put(entry); } catch {
      try { useStore.setState({ arena: prev }); put({ ...entry, photo: null }); } catch { /* storage is full: keep going with what is on the page */ }
      setNote("Storage on this computer is full, so the photo was not saved. Your answer is still on this page.");
    }
  }, [ep]);

  const onFile = async (e) => {
    const f = e.target.files?.[0]; if (!f) return; setBusy(true); setNote("");
    try { setPhoto(await shrink(f)); } catch { setNote("That file could not be read as a picture. Try a JPG or PNG."); }
    setBusy(false); e.target.value = "";
  };
  const reveal = () => {
    if (!ready) return; sfx.whoosh(); setShown(true); setRated(null);
    save({ ...(saved || {}), text, photo, rating: saved?.rating || null, date: saved?.date || null });
    requestAnimationFrame(() => revealRef.current?.focus({ preventScroll: false }));
  };
  const rate = useCallback((id) => {
    const r = RATING[id]; const st = useStore.getState(); const cur = st.arena[ep]; const day = today();
    const first = !(cur?.rating && cur?.date === day);
    save({ text, photo, rating: id, date: day });
    if (first) { st.addXp(r.xp); setGain(r.xp); } else setGain(0);
    if (id !== "nailed") [...new Set((fr?.elements || []).map((x) => x.concept))].filter((c) => T[c]).forEach((c) => st.miss(c, id === "missed" ? 1 : 0.5));
    if (id === "nailed") { sfx.correct(3); party(); } else if (id === "partly") sfx.star(0); else sfx.wrong();
    setRated(id);
  }, [ep, text, photo, fr, save]);

  useEffect(() => {
    if (!shown) return;
    const h = (e) => { if (typing(e) || modKey(e)) return; const r = RATINGS[+e.key - 1]; if (r && /^[123]$/.test(e.key)) { e.preventDefault(); rate(r.id); } };
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  }, [shown, rate]);

  const again = () => { setShown(false); setRated(null); setGain(0); };
  const re = rated ? REACT[rated] : null;

  return (
    <div className="space-y-5">
      <section className="card p-5 sm:p-6" style={{ borderTop: `5px solid ${meta.accent}` }}>
        <div className="flex items-start gap-3">
          <span className="grid place-items-center w-12 h-12 rounded-2xl text-2xl shrink-0" style={{ background: meta.accent + "33" }} aria-hidden>{meta.icon}</span>
          <div className="flex-1 min-w-0"><p className="num text-[13px] font-bold text-dim">EP{ep} · {meta.topic}</p><h2 className="text-xl sm:text-2xl mt-0.5">{meta.homework}</h2></div>
          <Badge rating={saved?.rating} />
        </div>
      </section>

      {!shown ? (
        <section className="card p-5 sm:p-6">
          <Seg label="How do you want to answer?" options={[["text", "Type it"], ["photo", "Photo of my handwriting"]]} value={mode} onChange={setMode} />
          {mode === "text" ? (
            <div className="mt-4">
              <label htmlFor="arena-text" className="block font-bold mb-1.5">Your answer</label>
              <textarea id="arena-text" value={text} onChange={(e) => setText(e.target.value)} rows={8} placeholder="Write it the way you would in the exam. No peeking." className="w-full rounded-2xl bg-bg border-2 border-ink/15 p-4 text-[16px] leading-relaxed text-ink placeholder:text-dim resize-y min-h-[180px]" />
              <p className="num text-[13px] font-bold text-dim mt-1" aria-live="polite">{text.trim().length < MIN ? `${text.trim().length} / ${MIN} characters to unlock the model answer` : `${text.trim().length} characters`}</p>
            </div>
          ) : (
            <div className="mt-4">
              <label htmlFor="arena-photo" className="block font-bold mb-1.5">Upload a photo of my handwritten answer</label>
              <input ref={fileRef} id="arena-photo" type="file" accept="image/*" onChange={onFile} className="sr-only" />
              {photo ? (
                <div className="rounded-2xl border-2 border-ink/15 bg-bg p-2">
                  <img src={photo} alt="Your handwritten answer" className="block w-full max-h-[460px] object-contain rounded-xl" />
                  <div className="flex flex-wrap gap-2 mt-2"><Btn v="ghost" size="sm" className="min-h-10" onClick={() => fileRef.current?.click()}><Camera size={16} weight="fill" /> Choose another</Btn><Btn v="quiet" size="sm" className="min-h-10" onClick={() => setPhoto(null)}><Trash size={16} weight="fill" /> Remove photo</Btn></div>
                </div>
              ) : (
                <button onClick={() => fileRef.current?.click()} disabled={busy} className="press hov w-full min-h-[180px] rounded-2xl border-2 border-dashed border-ink/30 bg-bg grid place-items-center p-6 text-center">
                  <span><Camera size={36} weight="fill" className="mx-auto text-mo" aria-hidden /><span className="block font-display font-extrabold text-lg mt-2">{busy ? "Reading your photo" : "Choose a photo"}</span><span className="block text-dim text-[14px] mt-0.5">Write the answer on paper first, then snap it.</span></span>
                </button>
              )}
            </div>
          )}
          {note ? <p className="mt-3 rounded-xl bg-bg3 px-3.5 py-2.5 text-[14px] font-semibold" role="status">{note}</p> : null}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Btn size="lg" disabled={!ready} onClick={reveal} silent>Show the model answer</Btn>
            {!ready ? <span className="text-dim text-[14px] font-semibold">{mode === "text" ? "Write at least a sentence first." : "Add your photo first."}</span> : null}
          </div>
        </section>
      ) : (
        <>
          <section ref={revealRef} tabIndex={-1} aria-label="Your answer next to the model answer" className="grid md:grid-cols-2 gap-4 outline-none">
            <div className="card p-5 rise" style={{ "--i": 0 }}>
              <h3 className="text-lg mb-2.5">Your answer</h3>
              {photo ? <img src={photo} alt="Your handwritten answer" className="block w-full rounded-xl border-2 border-ink/15" /> : null}
              {text.trim() ? <p className={`whitespace-pre-wrap text-[16px] leading-relaxed ${photo ? "mt-3" : ""}`}>{text}</p> : null}
            </div>
            <div className="card-hi p-5 rise" style={{ "--i": 1, borderColor: "var(--color-good)" }}>
              <h3 className="text-lg mb-2.5">Model answer</h3>
              <ul className="space-y-2.5">{model.lines.map((l, i) => <li key={i} className="flex gap-2.5 text-[16px] leading-snug"><span className="num grid place-items-center w-6 h-6 rounded-full bg-bg4 text-[12px] font-bold shrink-0 mt-0.5" aria-hidden>{i + 1}</span><span>{l}</span></li>)}</ul>
            </div>
          </section>
          {note ? <p className="rounded-xl bg-bg3 px-3.5 py-2.5 text-[14px] font-semibold" role="status">{note}</p> : null}
          <section className="card p-5 sm:p-6">
            <h3 className="text-xl">How did you do?</h3>
            <p className="text-dim text-[14px] mt-1">Compare line by line and be honest. Nobody else sees this.</p>
            <div className="mt-4 grid sm:grid-cols-3 gap-2.5">
              {RATINGS.map((r, i) => <Btn key={r.id} v={r.v} size="lg" aria-pressed={rated === r.id} onClick={() => rate(r.id)} silent className={rated && rated !== r.id ? "opacity-55" : ""}>{r.label} <Kbd className="hidden sm:inline-flex">{i + 1}</Kbd></Btn>)}
            </div>
            <div aria-live="polite" className="mt-4">
              {re ? (
                <div key={rated} className="flex items-end gap-3 pop">
                  <Toon who={re.who} pose={re.pose} size={110} talk={1} />
                  <div className="flex-1 min-w-0 pb-2">
                    <Speech who={re.who}>{re.line}</Speech>
                    <p className="num font-display font-extrabold mt-2" style={{ color: RATING[rated].color }}>{gain ? `+${gain} XP` : "Saved. XP for this question is once a day."}</p>
                  </div>
                </div>
              ) : null}
            </div>
            {rated ? (
              <div className="mt-4 flex flex-wrap gap-2.5 rise">
                {ep < 10 ? <Btn onClick={() => go(`/arena/${ep + 1}`)}>Next question <ArrowRight size={18} weight="bold" /></Btn> : <Btn onClick={() => go("/arena")}>All questions</Btn>}
                <Btn v="ghost" onClick={again}><ArrowCounterClockwise size={18} weight="bold" /> Try again</Btn>
                <Btn v="ghost" onClick={() => go(`/notes/${ep}`)}><Notepad size={18} weight="fill" /> Notes</Btn>
                <Btn v="ghost" onClick={() => go(`/flashcards?ep=${ep}`)}><Cards size={18} weight="fill" /> Flashcards</Btn>
              </div>
            ) : <div className="mt-3"><Btn v="quiet" size="sm" className="min-h-10" onClick={again}>Edit my answer</Btn></div>}
          </section>
        </>
      )}
    </div>
  );
}

export default function Arena({ ep }) {
  const arena = useStore((s) => s.arena);
  if (!(ep >= 1 && ep <= 10)) {
    const done = EPS.slice(0, 10).filter((e) => arena[e.ep]?.rating).length;
    return (
      <Page title="Open-Ended Arena" sub="One written question per episode. Answer from memory, then check yourself against the model answer." right={<span className="chip !text-ink mt-2 shrink-0"><span className="num">{done}</span> / 10 answered</span>}>
        <EpGrid href={(n) => `/arena/${n}`} sub={(e) => e.homework} badge={(e) => <Badge rating={arena[e.ep]?.rating} />} />
      </Page>
    );
  }
  return (
    <Page back="/arena" title="Open-Ended Arena" sub="Answer first. The model answer stays hidden until you do.">
      <Question key={ep} ep={ep} />
    </Page>
  );
}
