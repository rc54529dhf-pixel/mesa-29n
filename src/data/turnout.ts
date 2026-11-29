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

export const TURNOUT_2026: TurnoutReading[] = [
  {
    cut: "14:00",
    pct: 45.74,
    pct2023: 40.48,
    at: Date.parse("2026-11-29T18:21:00+01:00"),
    source: {
      outlet: "Newtral",
      href: "https://www.newtral.es/directo-participacion-elecciones-generales-29n/20261129/",
      basis: {
        en: "from the first turnout advance (votes cast in person; postal votes are added at the end)",
        es: "con el primer avance de participaci\u00f3n (voto presencial; el voto por correo se suma al final)",
      },
    },
  },
  {
    cut: "18:00",
    pct: 68.15,
    pct2023: 53.13,
    at: Date.parse("2026-11-29T18:21:00+01:00"),
    source: {
      outlet: "Newtral",
      href: "https://www.newtral.es/directo-participacion-elecciones-generales-29n/20261129/",
      basis: {
        en: "from the second turnout advance (votes cast in person; postal votes are added at the end)",
        es: "con el segundo avance de participaci\u00f3n (voto presencial; el voto por correo se suma al final)",
      },
    },
  },
];

/** The ministry's own note on when the readings are given. */
export const TURNOUT_TIMETABLE_HREF =
  "https://www.interior.gob.es/opencms/es/detalle/articulo/Una-web-y-una-app-facilitaran-el-seguimiento-en-tiempo-real-de-los-resultados-electorales-del-29N/";

export function turnoutAt(cut: TurnoutReading["cut"]): TurnoutReading | null {
  return TURNOUT_2026.find((reading) => reading.cut === cut) ?? null;
}
