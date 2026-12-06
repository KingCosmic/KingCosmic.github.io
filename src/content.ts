// Keep all creator links and featured content here.
// YouTube is intentionally unset until the channel is confirmed.
export const creator = {
  name: "KingCosmic",
  twitch: "kingcosmicdev",
  youtube: "" as string,
  portfolio: "https://austynstuddard.com",
  discord: "" as string,
};
export type Video = { id: string; title: string; description: string };
export const videos: Video[] = [];
export const interests = [
  { index: "01", title: "Survive the unknown", label: "Survival / exploration", text: "Hostile worlds, impossible odds, and the stories that happen in between.", icon: "compass" },
  { index: "02", title: "One more run", label: "Roguelikes / strategy", text: "Risky builds, tactical decisions, and runs that never quite go to plan.", icon: "dice" },
  { index: "03", title: "Better together", label: "Co-op / multiplayer", text: "Good company, questionable decisions, and unforgettable moments.", icon: "users" },
];