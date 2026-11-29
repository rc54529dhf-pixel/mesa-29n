import type { Bi } from "./election";

/**
 * Turnout on election day. The Interior Ministry gives two readings, for voting
 * up to 14:00 and up to 18:00, each about half an hour after the hour. They are
 * added by hand, with the place each figure was read.
 */
export type TurnoutReading = {
  cut: "14:00" | "18:00";
  /** Share of the electorate that had voted by the cut, in percent. */
  pct: number;
  /** The 2023 general election figure at the same hour, as the source gave it. */
  pct2023?: number;
  /** When the source published the figure. */
  at: number;
  source: {
    /** The outlet or official page the figure was read from. */
    outlet: string;
    href: string;
    /** Where the source says the figure comes from. */
    basis: Bi;
  };
};

export const TURNOUT_2026: TurnoutReading[] = [];

/** The ministry's own note on when the readings are given. */
export const TURNOUT_TIMETABLE_HREF =
  "https://www.interior.gob.es/opencms/es/detalle/articulo/Una-web-y-una-app-facilitaran-el-seguimiento-en-tiempo-real-de-los-resultados-electorales-del-29N/";

export function turnoutAt(cut: TurnoutReading["cut"]): TurnoutReading | null {
  return TURNOUT_2026.find((reading) => reading.cut === cut) ?? null;
}
