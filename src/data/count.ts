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
export const COUNT_2026: CountSnapshot[] = [
  {
    at: Date.parse("2026-11-30T08:55:00+01:00"),
    counted: 99.99,
    turnout: 79.52,
    rows: [
      { party: "pp", seats: 132, pct: 32.53 },
      { party: "psoe", seats: 116, pct: 28.87 },
      { party: "vox", seats: 52, pct: 16.1 },
      { party: "erc", seats: 11, pct: 3 },
      { party: "fa", seats: 10, pct: 5.07 },
      { party: "bildu", seats: 7, pct: 1.81 },
      { party: "junts", seats: 5, pct: 1.51 },
      { party: "aa", seats: 4 },
      { party: null, label: "Comprom\u00eds", seats: 3 },
      { party: "bng", seats: 3 },
      { party: "pnv", seats: 3 },
      { party: "cc", seats: 2 },
      { party: "upn", seats: 2 },
    ],
    source: {
      outlet: "EL PA\u00cdS",
      href: "https://elpais.com/espana/elecciones-generales/2026-11-30/resultados-y-reacciones-tras-las-elecciones-generales-29n-en-directo.html",
      basis: {
        en: "on its post-election live page on Monday 30 November; the Interior Ministry\u2019s results site showed the same seats, with its data timed at 03:12, and the groups below Junts and the turnout are read from it",
        es: "en su directo postelectoral del lunes 30 de noviembre; la web de resultados del Ministerio del Interior mostraba los mismos esca\u00f1os, con datos de las 03:12, y de ella se toman los grupos por debajo de Junts y la participaci\u00f3n",
      },
    },
  },
  {
    at: Date.parse("2026-11-30T00:20:00+01:00"),
    counted: 99.56,
    turnout: 79.53,
    rows: [
      { party: "pp", seats: 132, pct: 32.53 },
      { party: "psoe", seats: 116, pct: 28.87 },
      { party: "vox", seats: 52, pct: 16.09 },
      { party: "erc", seats: 11, pct: 3 },
      { party: "fa", seats: 10, pct: 5.07 },
      { party: "bildu", seats: 7, pct: 1.82 },
      { party: "junts", seats: 5, pct: 1.51 },
      { party: "aa", seats: 4 },
      { party: null, label: "Comprom\u00eds", seats: 3 },
      { party: "bng", seats: 3 },
      { party: "pnv", seats: 3 },
      { party: "cc", seats: 2 },
      { party: "upn", seats: 2 },
    ],
    source: {
      outlet: "EL PA\u00cdS",
      href: "https://elpais.com/espana/elecciones-generales/2026-11-29/directo-jornada-electoral-29-n-votaciones-participacion-sondeos-recuento-y-resultados.html",
      basis: {
        en: "on its election-night live page; the Interior Ministry\u2019s results site showed the same seats at the same point of the count, and the groups below Junts and the turnout are read from it",
        es: "en su directo de la noche electoral; la web de resultados del Ministerio del Interior mostraba los mismos esca\u00f1os en el mismo punto del escrutinio, y de ella se toman los grupos por debajo de Junts y la participaci\u00f3n",
      },
    },
  },
  {
    at: Date.parse("2026-11-29T23:47:00+01:00"),
    counted: 98.61,
    turnout: 79.55,
    rows: [
      { party: "pp", seats: 133, pct: 32.54 },
      { party: "psoe", seats: 115, pct: 28.87 },
      { party: "vox", seats: 52, pct: 16.08 },
      { party: "erc", seats: 11, pct: 3.01 },
      { party: "fa", seats: 10, pct: 5.09 },
      { party: "bildu", seats: 7, pct: 1.83 },
      { party: "junts", seats: 5, pct: 1.52 },
      { party: "aa", seats: 4 },
      { party: null, label: "Comprom\u00eds", seats: 3 },
      { party: "bng", seats: 3 },
      { party: "pnv", seats: 3 },
      { party: "cc", seats: 2 },
      { party: "upn", seats: 2 },
    ],
    source: {
      outlet: "EL PA\u00cdS",
      href: "https://elpais.com/espana/elecciones-generales/2026-11-29/directo-jornada-electoral-29-n-votaciones-participacion-sondeos-recuento-y-resultados.html",
      basis: {
        en: "on its election-night live page; the Interior Ministry\u2019s results site showed the same seats at the same point of the count, and the groups below Junts and the turnout are read from it",
        es: "en su directo de la noche electoral; la web de resultados del Ministerio del Interior mostraba los mismos esca\u00f1os en el mismo punto del escrutinio, y de ella se toman los grupos por debajo de Junts y la participaci\u00f3n",
      },
    },
  },
  {
    at: Date.parse("2026-11-29T23:26:00+01:00"),
    counted: 97.12,
    rows: [
      { party: "pp", seats: 133, pct: 32.54 },
      { party: "psoe", seats: 115, pct: 28.87 },
      { party: "vox", seats: 52, pct: 16.06 },
      { party: "erc", seats: 11, pct: 3.02 },
      { party: "fa", seats: 10, pct: 5.09 },
      { party: "bildu", seats: 7, pct: 1.86 },
      { party: "junts", seats: 5, pct: 1.53 },
      { party: "aa", seats: 4 },
      { party: null, label: "Comprom\u00eds", seats: 3 },
      { party: "bng", seats: 3 },
      { party: "pnv", seats: 3 },
      { party: "cc", seats: 2 },
      { party: "upn", seats: 2 },
    ],
    source: {
      outlet: "EL PA\u00cdS",
      href: "https://elpais.com/espana/elecciones-generales/2026-11-29/directo-jornada-electoral-29-n-votaciones-participacion-sondeos-recuento-y-resultados.html",
      basis: {
        en: "on its election-night live page; the Interior Ministry\u2019s results site showed the same seats at the same point of the count, and the groups below Junts are read from it",
        es: "en su directo de la noche electoral; la web de resultados del Ministerio del Interior mostraba los mismos esca\u00f1os en el mismo punto del escrutinio, y de ella se toman los grupos por debajo de Junts",
      },
    },
  },
  {
    at: Date.parse("2026-11-29T23:08:00+01:00"),
    counted: 94.51,
    rows: [
      { party: "pp", seats: 133, pct: 32.53 },
      { party: "psoe", seats: 115, pct: 28.89 },
      { party: "vox", seats: 52, pct: 16.04 },
      { party: "erc", seats: 11, pct: 3.04 },
      { party: "fa", seats: 10, pct: 5.09 },
      { party: "bildu", seats: 7, pct: 1.89 },
      { party: "junts", seats: 5, pct: 1.54 },
      { party: "aa", seats: 4 },
      { party: null, label: "Comprom\u00eds", seats: 3 },
      { party: "bng", seats: 3 },
      { party: "pnv", seats: 3 },
      { party: "cc", seats: 2 },
      { party: "upn", seats: 2 },
    ],
    source: {
      outlet: "EL PA\u00cdS",
      href: "https://elpais.com/espana/elecciones-generales/2026-11-29/directo-jornada-electoral-29-n-votaciones-participacion-sondeos-recuento-y-resultados.html",
      basis: {
        en: "on its election-night live page; the Interior Ministry\u2019s results site showed the same seats at the same point of the count, and the groups below Junts are read from it",
        es: "en su directo de la noche electoral; la web de resultados del Ministerio del Interior mostraba los mismos esca\u00f1os en el mismo punto del escrutinio, y de ella se toman los grupos por debajo de Junts",
      },
    },
  },
  {
    at: Date.parse("2026-11-29T22:51:00+01:00"),
    counted: 90,
    rows: [
      { party: "pp", seats: 132, pct: 32.4 },
      { party: "psoe", seats: 116, pct: 29 },
      { party: "vox", seats: 52 },
      { party: "fa", seats: 11 },
      { party: "erc", seats: 11 },
      { party: "bildu", seats: 7 },
      { party: "junts", seats: 5 },
      { party: "aa", seats: 4 },
      { party: null, label: "Comprom\u00eds", seats: 3 },
      { party: "pnv", seats: 3 },
      { party: "bng", seats: 2 },
      { party: "cc", seats: 2 },
      { party: "upn", seats: 2 },
    ],
    source: {
      outlet: "EL PA\u00cdS",
      href: "https://elpais.com/espana/elecciones-generales/2026-11-29/directo-jornada-electoral-29-n-votaciones-participacion-sondeos-recuento-y-resultados.html",
      basis: {
        en: "on its election-night live page, which rounds the count to 90%; the Interior Ministry\u2019s results site showed the same seats at 89.97% counted, and the smaller groups are read from it",
        es: "en su directo de la noche electoral, que redondea el escrutinio al 90%; la web de resultados del Ministerio del Interior mostraba los mismos esca\u00f1os con el 89,97% escrutado, y de ella se toman los grupos menores",
      },
    },
  },
  {
    at: Date.parse("2026-11-29T22:32:00+01:00"),
    counted: 80,
    rows: [
      { party: "pp", seats: 133, pct: 32.2 },
      { party: "psoe", seats: 117, pct: 29 },
      { party: "vox", seats: 51 },
      { party: "erc", seats: 11 },
      { party: "fa", seats: 10 },
      { party: "bildu", seats: 7 },
      { party: "junts", seats: 5 },
      { party: "aa", seats: 4 },
      { party: null, label: "Comprom\u00eds", seats: 3 },
      { party: "pnv", seats: 3 },
      { party: "bng", seats: 2 },
      { party: "cc", seats: 2 },
      { party: "upn", seats: 2 },
    ],
    source: {
      outlet: "EL PA\u00cdS",
      href: "https://elpais.com/espana/elecciones-generales/2026-11-29/directo-jornada-electoral-29-n-votaciones-participacion-sondeos-recuento-y-resultados.html",
      basis: {
        en: "on its election-night live page, which rounds the count to 80%; the Interior Ministry\u2019s results site showed the same seats at 84.05% counted, and the smaller groups are read from it",
        es: "en su directo de la noche electoral, que redondea el escrutinio al 80%; la web de resultados del Ministerio del Interior mostraba los mismos esca\u00f1os con el 84,05% escrutado, y de ella se toman los grupos menores",
      },
    },
  },
  {
    at: Date.parse("2026-11-29T22:16:00+01:00"),
    counted: 74.92,
    rows: [
      { party: "pp", seats: 134, pct: 32.16 },
      { party: "psoe", seats: 117, pct: 29.23 },
      { party: "vox", seats: 50, pct: 15.81 },
      { party: "erc", seats: 11, pct: 3.2 },
      { party: "fa", seats: 10, pct: 4.87 },
      { party: "bildu", seats: 7, pct: 2.24 },
      { party: "junts", seats: 5, pct: 1.63 },
      { party: "aa", seats: 4 },
      { party: null, label: "Comprom\u00eds", seats: 3 },
      { party: "pnv", seats: 3 },
      { party: "bng", seats: 2 },
      { party: "cc", seats: 2 },
      { party: "upn", seats: 2 },
    ],
    source: {
      outlet: "EL PA\u00cdS",
      href: "https://elpais.com/espana/elecciones-generales/2026-11-29/directo-jornada-electoral-29-n-votaciones-participacion-sondeos-recuento-y-resultados.html",
      basis: {
        en: "on its election-night live page; the Interior Ministry\u2019s results site showed the same seats at 76.93% counted, and the groups below Junts are read from it",
        es: "en su directo de la noche electoral; la web de resultados del Ministerio del Interior mostraba los mismos esca\u00f1os con el 76,93% escrutado, y de ella se toman los grupos por debajo de Junts",
      },
    },
  },
  {
    at: Date.parse("2026-11-29T22:05:00+01:00"),
    counted: 65.12,
    rows: [
      { party: "pp", seats: 134, pct: 31.94 },
      { party: "psoe", seats: 117, pct: 29.43 },
      { party: "vox", seats: 50, pct: 15.68 },
      { party: "erc", seats: 11, pct: 3.21 },
      { party: "fa", seats: 10, pct: 4.72 },
      { party: "bildu", seats: 7, pct: 2.48 },
      { party: "junts", seats: 5, pct: 1.63 },
      { party: "aa", seats: 4 },
      { party: null, label: "Comprom\u00eds", seats: 3 },
      { party: "pnv", seats: 3 },
      { party: "bng", seats: 2 },
      { party: "cc", seats: 2 },
      { party: "upn", seats: 2 },
    ],
    source: {
      outlet: "EL PA\u00cdS",
      href: "https://elpais.com/espana/elecciones-generales/2026-11-29/directo-jornada-electoral-29-n-votaciones-participacion-sondeos-recuento-y-resultados.html",
      basis: {
        en: "on its election-night live page; the Interior Ministry\u2019s results site showed the same seats at the same point of the count, and the groups below Junts are read from it",
        es: "en su directo de la noche electoral; la web de resultados del Ministerio del Interior mostraba los mismos esca\u00f1os en el mismo punto del escrutinio, y de ella se toman los grupos por debajo de Junts",
      },
    },
  },
  {
    at: Date.parse("2026-11-29T21:54:00+01:00"),
    counted: 53.23,
    rows: [
      { party: "pp", seats: 133, pct: 31.72 },
      { party: "psoe", seats: 118, pct: 29.62 },
      { party: "vox", seats: 50, pct: 15.55 },
      { party: "erc", seats: 11, pct: 3.14 },
      { party: "fa", seats: 10, pct: 4.52 },
      { party: "bildu", seats: 7, pct: 2.87 },
      { party: "junts", seats: 5, pct: 1.59 },
      { party: "aa", seats: 4 },
      { party: null, label: "Comprom\u00eds", seats: 3 },
      { party: "pnv", seats: 3 },
      { party: "bng", seats: 2 },
      { party: "cc", seats: 2 },
      { party: "upn", seats: 2 },
    ],
    source: {
      outlet: "EL PA\u00cdS",
      href: "https://elpais.com/espana/elecciones-generales/2026-11-29/directo-jornada-electoral-29-n-votaciones-participacion-sondeos-recuento-y-resultados.html",
      basis: {
        en: "on its election-night live page; the Interior Ministry\u2019s results site showed the same seats at the same point of the count",
        es: "en su directo de la noche electoral; la web de resultados del Ministerio del Interior mostraba los mismos esca\u00f1os en el mismo punto del escrutinio",
      },
    },
  },
  {
    at: Date.parse("2026-11-29T21:39:00+01:00"),
    counted: 36.15,
    rows: [
      { party: "pp", seats: 133, pct: 31.26 },
      { party: "psoe", seats: 119, pct: 29.95 },
      { party: "vox", seats: 49, pct: 15.2 },
      { party: "erc", seats: 11, pct: 2.99 },
      { party: "fa", seats: 10, pct: 4.2 },
      { party: "bildu", seats: 7, pct: 3.69 },
      { party: "junts", seats: 5, pct: 1.54 },
      { party: "aa", seats: 4 },
      { party: null, label: "Comprom\u00eds", seats: 3 },
      { party: "pnv", seats: 3 },
      { party: "bng", seats: 2 },
      { party: "cc", seats: 2 },
      { party: "upn", seats: 2 },
    ],
    source: {
      outlet: "EL PA\u00cdS",
      href: "https://elpais.com/espana/elecciones-generales/2026-11-29/directo-jornada-electoral-29-n-votaciones-participacion-sondeos-recuento-y-resultados.html",
      basis: {
        en: "on its election-night live page; the Interior Ministry\u2019s results site showed the same seats at 39.62% counted",
        es: "en su directo de la noche electoral; la web de resultados del Ministerio del Interior mostraba los mismos esca\u00f1os con el 39,62% escrutado",
      },
    },
  },
  {
    at: Date.parse("2026-11-29T21:30:00+01:00"),
    counted: 20.26,
    rows: [
      { party: "pp", seats: 128 },
      { party: "psoe", seats: 114 },
      { party: "vox", seats: 46 },
      { party: "fa", seats: 11 },
      { party: "erc", seats: 10 },
      { party: "bildu", seats: 7 },
      { party: "junts", seats: 5 },
      { party: "aa", seats: 4 },
      { party: "pnv", seats: 3 },
      { party: null, label: "Comprom\u00eds", seats: 3 },
      { party: "bng", seats: 2 },
      { party: "upn", seats: 2 },
    ],
    source: {
      outlet: "EL PA\u00cdS",
      href: "https://elpais.com/espana/elecciones-generales/2026-11-29/directo-jornada-electoral-29-n-votaciones-participacion-sondeos-recuento-y-resultados.html",
      basis: {
        en: "on its election-night live page; the Interior Ministry\u2019s results site showed the same seats at 23.19% counted",
        es: "en su directo de la noche electoral; la web de resultados del Ministerio del Interior mostraba los mismos esca\u00f1os con el 23,19% escrutado",
      },
    },
  },
  {
    at: Date.parse("2026-11-29T21:14:00+01:00"),
    counted: 10,
    rows: [
      { party: "pp", seats: 127 },
      { party: "psoe", seats: 113 },
      { party: "vox", seats: 47 },
      { party: "erc", seats: 11 },
      { party: "fa", seats: 10 },
      { party: "bildu", seats: 8 },
      { party: "junts", seats: 5 },
      { party: "aa", seats: 4 },
      { party: "pnv", seats: 3 },
      { party: "upn", seats: 1 },
    ],
    source: {
      outlet: "EL PA\u00cdS",
      href: "https://elpais.com/espana/elecciones-generales/2026-11-29/directo-jornada-electoral-29-n-votaciones-participacion-sondeos-recuento-y-resultados.html",
      basis: {
        en: "on its election-night live page, which lists the larger groups; the Interior Ministry\u2019s results site had PP 129, PSOE 113 and Vox 47 at 12.57% counted",
        es: "en su directo de la noche electoral, que recoge los grupos mayores; la web de resultados del Ministerio del Interior daba PP 129, PSOE 113 y Vox 47 con el 12,57% escrutado",
      },
    },
  },
  {
    at: Date.parse("2026-11-29T21:03:00+01:00"),
    counted: 4.21,
    rows: [
      { party: "pp", seats: 118 },
      { party: "psoe", seats: 116 },
      { party: "vox", seats: 49 },
      { party: "fa", seats: 11 },
      { party: "erc", seats: 11 },
      { party: "bildu", seats: 8 },
      { party: "junts", seats: 6 },
      { party: "aa", seats: 4 },
      { party: "pnv", seats: 4 },
      { party: null, label: "Comprom\u00eds", seats: 3 },
      { party: "bng", seats: 2 },
      { party: "upn", seats: 1 },
      { party: "cc", seats: 1 },
    ],
    source: {
      outlet: "EL PA\u00cdS",
      href: "https://elpais.com/espana/elecciones-generales/2026-11-29/directo-jornada-electoral-29-n-votaciones-participacion-sondeos-recuento-y-resultados.html",
      basis: {
        en: "on its election-night live page; the Interior Ministry\u2019s results site showed the same order at 5.41% counted",
        es: "en su directo de la noche electoral; la web de resultados del Ministerio del Interior mostraba el mismo orden con el 5,41% escrutado",
      },
    },
  },
];

/** The newest snapshot, once results may be published. */
/** The ministry's results site for this election: the official provisional count. */
export const OFFICIAL_RESULTS_HREF = "https://resultados.29neleccionesgenerales.es/";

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
