import { TIMES, type Bi, type PartyId } from "./election";

/**
 * The 2026 count as outlets report it on election night. Added by hand, each
 * snapshot with the outlet it was read from. Nothing here is shown before the
 * Canary Islands close at 21:00, when the first figures can be published.
 */
export type CountRow = {
  /** A party the desk already knows, or null with a label for any other list. */
  party: PartyId | null;
  label?: string;
  seats: number;
  /** Share of the vote, in percent, if the source gave it. */
  pct?: number;
};

export type CountSnapshot = {
  /** The time the source gave for these figures. */
  at: number;
  /** Share of the vote counted, in percent. */
  counted: number;
  /** Turnout in percent, if the source gave it. */
  turnout?: number;
  rows: CountRow[];
  source: {
    /** The outlet the figures were read from. */
    outlet: string;
    href: string;
    /** Where the outlet says its figures come from. */
    basis: Bi;
  };
};

/** Newest first. */
export const COUNT_2026: CountSnapshot[] = [];

/** The newest snapshot, once results may be published. */
export function latestCount(now: number): CountSnapshot | null {
  if (now < TIMES.canariesClose) return null;
  let newest: CountSnapshot | null = null;
  for (const snapshot of COUNT_2026) {
    if (!newest || snapshot.at > newest.at) newest = snapshot;
  }
  return newest;
}

/** Seats two parties hold together in a snapshot, or null if either is missing. */
export function pairSeats(snapshot: CountSnapshot, a: PartyId, b: PartyId): number | null {
  const first = snapshot.rows.find((row) => row.party === a);
  const second = snapshot.rows.find((row) => row.party === b);
  return first && second ? first.seats + second.seats : null;
}
