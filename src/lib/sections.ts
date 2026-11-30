/** The desk's pages. "now" is the first page (Topline), served at "/". */
export type Tab = "now" | "live" | "2023" | "guide";

export type Section = Exclude<Tab, "now">;

/** Page titles for the section URLs ("/live", "/2023", "/guide"). */
export const SECTION_TITLES: Record<Section, string> = {
  live: "Result",
  "2023": "2023",
  guide: "Guide",
};

/** Addresses from the earlier seven-page layout, and where each one lives now. */
export const MOVED: Record<string, { section: Section; hash: string }> = {
  polls: { section: "live", hash: "polls" },
  blocs: { section: "live", hash: "blocs" },
  count: { section: "live", hash: "results" },
  vote: { section: "guide", hash: "vote" },
  sources: { section: "guide", hash: "sources" },
};

export function isSection(value: string): value is Section {
  return Object.prototype.hasOwnProperty.call(SECTION_TITLES, value);
}
