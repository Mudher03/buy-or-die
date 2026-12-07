import { loadFont as rubik } from "@remotion/google-fonts/Rubik";
import { loadFont as inter } from "@remotion/google-fonts/Inter";
export const HEAD = rubik("normal", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] }).fontFamily;
export const BODY = inter("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin", "latin-ext"] }).fontFamily;
