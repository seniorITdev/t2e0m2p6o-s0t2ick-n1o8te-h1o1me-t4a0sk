import type { ColorTheme } from "../types";

export const NOTE_COLORS: ColorTheme[] = [
  { name: "Yellow", bg: "#fff9c4", border: "#f9e547", shadow: "rgba(249,229,71,0.35)" },
  { name: "Pink", bg: "#fce4ec", border: "#f48fb1", shadow: "rgba(244,143,177,0.35)" },
  { name: "Blue", bg: "#e1f5fe", border: "#4fc3f7", shadow: "rgba(79,195,247,0.35)" },
  { name: "Green", bg: "#e8f5e9", border: "#81c784", shadow: "rgba(129,199,132,0.35)" },
  { name: "Orange", bg: "#fff3e0", border: "#ffb74d", shadow: "rgba(255,183,77,0.35)" },
  { name: "Purple", bg: "#f3e5f5", border: "#ce93d8", shadow: "rgba(206,147,216,0.35)" },
];

export const MIN_NOTE_WIDTH = 140;
export const MIN_NOTE_HEIGHT = 100;
export const DEFAULT_NOTE_WIDTH = 220;
export const DEFAULT_NOTE_HEIGHT = 180;
export const TRASH_ZONE_HEIGHT = 80;
export const STORAGE_KEY = "sticky-notes-app-data";
