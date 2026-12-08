import React, { useMemo } from "react";
import { Quiz } from "./Quiz";
import { shuffle, sample } from "../lib/content";
import { NOTEBOOK, FLAG_FOR } from "../lib/hour";

// Notebook Race: the exam allows 5 minutes with handwritten notes, so practise finding the page.
const PAGES = [...new Set(NOTEBOOK.map(([, p]) => p))];
export default function Notebook(p) {
  const qs = useMemo(() => shuffle(NOTEBOOK).map(([topic, page]) => ({
    prompt: `Where in your notebook: ${topic}?`,
    options: [page, ...sample(PAGES.filter((x) => x !== page), 3)].sort((a, b) => a - b).map((x) => `Page ${x}`),
    answer: `Page ${page}`, why: `Page ${page}. Grab the ${FLAG_FOR[page]}.`, hint: `The flag to grab: ${FLAG_FOR[page]}.`,
  })), []);
  return <Quiz {...p} id="notebook" title="Notebook Race" sub="Which page is it on?" qs={qs} perQ={10} fixedOptions help="You get 5 minutes with your notes. Know the page before you open it." />;
}
