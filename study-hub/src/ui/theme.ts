// Single source for palette + type tokens (from DESIGN.md)
export const C = {
  bg: "#12101F", bg2: "#1E1A33", bg3: "#2A2547", ink: "#F5F1FF", dim: "#A9A2C9",
  mo: "#FFB547", rush: "#FF4D4D", sage: "#4DD9FF", agency: "#B26CFF", good: "#3DF5A0",
  line: "#0B0915", gold: "#FFD84D", pink: "#FF6CCB", skin: "#E8B48A",
};
export const WHO_COLOR: Record<string, string> = {
  N: "#F5F1FF", MO: C.mo, RUSH: C.rush, SAGE: C.sage, VERA: C.agency, PIX: "#D9A8FF",
  GRANDPA: "#C9D6A3", MOM: "#FF9EC4", COUSIN: "#7DE3C3", BOSS: "#FF4D4D", STRIDE: "#FFD84D", STUDENT: "#9EC1FF",
};
export const WHO_NAME: Record<string, string> = {
  N: "NARRATOR", MO: "MO", RUSH: "RUSH", SAGE: "SAGE", VERA: "VERA", PIX: "PIX",
  GRANDPA: "GRANDPA", MOM: "MOM", COUSIN: "COUSIN", BOSS: "EXAM BOSS", STRIDE: "STRIDE", STUDENT: "STUDENT",
};
export const FPS = 30;
export const W = 1920;
export const H = 1080;
export const STROKE = 6;
