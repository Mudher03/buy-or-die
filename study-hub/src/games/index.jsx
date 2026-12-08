import React, { useMemo, useRef, useState } from "react";
import { Cards, ArrowsDownUp, FirstAid, ListNumbers, Tag, MapTrifold, MaskHappy, UsersThree, Sword, Lightning, PencilSimpleLine, Skull } from "@phosphor-icons/react";
import Match from "./Match";
import Sort from "./Sort";
import Risk from "./Risk";
import Order from "./Order";
import Tactic from "./Tactic";
import MapIt from "./MapIt";
import Duel from "./Duel";
import Blank from "./Blank";
import Notebook from "./Notebook";
import { Sprint, Survival, WhoAmI, GenGuess, Daily, MiniBoss, FinalBoss, FixRound } from "./quizGames";
import { G, T, EPS } from "../lib/content";
import { useStore, weakTerms } from "../lib/store";
import { go } from "../lib/router";

export const GAMES = [
  { id: "match", n: 1, name: "Match Rush", blurb: "Timed memory-match: flip a term and its definition. Fast pairs build combos.", C: Match, Icon: Cards, color: "#B26CFF", drill: true },
  { id: "sort", n: 2, name: "Sort It", blurb: "Cards fall. Drag each into the right bucket before it hits the floor.", C: Sort, Icon: ArrowsDownUp, color: "#4DD9FF" },
  { id: "risk", n: 3, name: "Fix the Risk", blurb: "Worried customers line up. Name the risk, hand over the right fix.", C: Risk, Icon: FirstAid, color: "#FF7A3D" },
  { id: "order", n: 4, name: "Put It in Order", blurb: "Maslow, the 6 perception stages, the memory flow. Against the clock.", C: Order, Icon: ListNumbers, color: "#3DF5A0" },
  { id: "tactic", n: 5, name: "Spot the Tactic", blurb: "Price tags and checkouts fly past. Tag the nudge or the pricing trick.", C: Tactic, Icon: Tag, color: "#FFD84D" },
  { id: "map", n: 6, name: "Map It", blurb: "Place invented brands on a perceptual map from clues, then find the gap.", C: MapIt, Icon: MapTrifold, color: "#FFB547" },
  { id: "who", n: 7, name: "Who Am I?", blurb: "A brand character describes itself. Archetype or Aaker dimension?", C: WhoAmI, Icon: MaskHappy, color: "#FF6CCB" },
  { id: "gen", n: 8, name: "Generation Guess", blurb: "Who is talking: Boomer, Gen X, Gen Y or Gen Z?", C: GenGuess, Icon: UsersThree, color: "#3DF5A0" },
  { id: "duel", n: 9, name: "Confusion Duel", blurb: "A fighting-game bout between look-alike terms. Don't mix them up.", C: Duel, Icon: Sword, color: "#FF4D4D", drill: true },
  { id: "sprint", n: 10, name: "60-Second Sprint", blurb: "Rapid mixed questions. The multiplier grows with your streak.", C: Sprint, Icon: Lightning, color: "#FFB547", drill: true },
  { id: "blank", n: 11, name: "Fill the Blank", blurb: "Type the missing term. Forgiving spelling, speed bonus.", C: Blank, Icon: PencilSimpleLine, color: "#4DD9FF", drill: true },
  { id: "survival", n: 12, name: "Survival", blurb: "Endless mixed questions until 3 hearts are gone. Chase the high score.", C: Survival, Icon: Skull, color: "#B26CFF", drill: true },
];
export const GAME = Object.fromEntries(GAMES.map((g) => [g.id, g]));
const SPECIAL = { daily: Daily, miniboss: MiniBoss, finalboss: FinalBoss, notebook: Notebook };

// Mounts one game. `key` remount = restart. Handles campaign progress and drill chains.
export function PlayRoute({ id, query }) {
  const [run, setRun] = useState(0); const finished = useRef(false);
  const [fix, setFix] = useState(null); // { terms, round } while a missed-questions round is on
  const ep = query.ep ? +query.ep : null; const slot = query.slot !== undefined ? +query.slot : null;
  const drill = !!query.drill; const chain = query.chain ? query.chain.split(",").filter(Boolean) : [];
  const weak = useMemo(() => weakTerms(useStore.getState(), 14).map((t) => t.id), []);
  const hour = !!query.hour; const list = (k) => (query[k] ? query[k].split(",") : null); // the Final Hour page picks sets by query
  const asked = useMemo(() => (query.terms ? { terms: list("terms") } : null), [query.terms]); // eslint-disable-line
  const pool = asked ? asked : drill && weak.length ? { terms: weak } : ep && id !== "miniboss" ? { eps: [ep] } : null;
  const Comp = SPECIAL[id] || GAME[id]?.C;
  if (!Comp) { go("/arcade"); return null; }
  const campaign = ep && slot !== null ? G.campaign[ep]?.[slot] : null;
  const opts = { ...(campaign?.[1] || {}), short: !!campaign, ...(query.sets ? { sets: list("sets") } : {}), ...(query.duels ? { duels: list("duels") } : {}) };
  const home = hour ? "/hour" : id === "daily" ? "/" : ep ? `/level/${ep}` : drill ? "/drill" : id === "finalboss" ? "/campaign" : "/arcade";
  const nextHref = chain.length ? `/play/${chain[0]}?drill=1${chain.length > 1 ? `&chain=${chain.slice(1).join(",")}` : ""}` : null;
  // every end screen with misses offers another round of just those, until a round ends with none
  const offerFix = (r, round) => { const terms = (r.misses || []).filter((t) => T[t]); if (terms.length) { r.fixLabel = `Round ${round}: the ${terms.length} you missed`; r.onFix = () => setFix({ terms, round, k: Date.now() }); } };
  const leave = () => go(finished.current && nextHref ? nextHref : home);
  const onDone = (r) => {
    const st = useStore.getState();
    if (campaign && (r.kind === "win" || r.acc >= 0.6)) st.setStep(ep, "g" + slot);
    if (id === "miniboss" && r.stars) st.setStars(ep, r.stars);
    offerFix(r, 2);
    finished.current = true; if (nextHref) r.backLabel = `Next: ${GAME[chain[0]].name}`; else if (ep) r.backLabel = "Back to the level"; else if (hour) r.backLabel = "Back to the Final Hour";
  };
  if (fix) return <FixRound key={fix.k} terms={fix.terms} round={fix.round} onQuit={leave} restart={() => setFix({ ...fix, k: Date.now() })}
    onDone={(r) => { r.backLabel = nextHref ? `Next: ${GAME[chain[0]].name}` : ep ? "Back to the level" : hour ? "Back to the Final Hour" : "Back"; r.inFix = true; if (r.misses?.length) { offerFix(r, fix.round + 1); r.headline = `${r.misses.length} TO GO`; } else if (r.kind === "win") { r.headline = "ALL FIXED!"; r.cleared = true; } }} />;
  return <Comp key={run + id + (query.chain || "")} pool={pool} ep={ep} opts={opts} onDone={onDone} onQuit={() => go(finished.current && nextHref ? nextHref : home)} restart={() => { finished.current = false; setRun((n) => n + 1); }} />;
}
