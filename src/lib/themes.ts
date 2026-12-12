export type ThemePresetId =
  | "tangerine"
  | "soft-blue"
  | "cyber-yellow"
  | "deep-ink"
  | "soft-pink"
  | "crimson-red";

export interface ThemePresetMeta {
  id: ThemePresetId;
  label: string;
  primary: string;
  secondary: string;
  background: string;
}

export const DEFAULT_THEME: ThemePresetId = "tangerine";

export const THEME_PRESETS: ThemePresetMeta[] = [
  {
    id: "tangerine",
    label: "Tangerine Punch",
    primary: "#ff8a00",
    secondary: "#ffe566",
    background: "#fffbf5",
  },
  {
    id: "soft-blue",
    label: "Soft Blue",
    primary: "#3b82f6",
    secondary: "#bfdbfe",
    background: "#e2eaf2",
  },
  {
    id: "cyber-yellow",
    label: "Cyber Yellow",
    primary: "#facc15",
    secondary: "#fef08a",
    background: "#fefdf5",
  },
  {
    id: "deep-ink",
    label: "Deep Ink",
    primary: "#141923",
    secondary: "#a5b4fc",
    background: "#eef2f6",
  },
  {
    id: "soft-pink",
    label: "Soft Pink",
    primary: "#f46b86",
    secondary: "#fbcfe8",
    background: "#fdf2f4",
  },
  {
    id: "crimson-red",
    label: "Crimson Red",
    primary: "#dc2626",
    secondary: "#fed7aa",
    background: "#fdf2ef",
  },
];
