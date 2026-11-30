import { bi, type Bi, type PartyId } from "./election";

/**
 * Official items pinned above the media headlines on the Live page. Added by
 * hand, and only from an official source: the ministry, the electoral board,
 * the BOE. Every fact here is already stated elsewhere on the desk.
 */
export type PinnedItem = {
  id: string;
  title: Bi;
  text: Bi;
  link: { label: Bi; href: string };
};

export const LIVE_PINNED: PinnedItem[] = [
  {
    id: "results",
    title: bi("Official results", "Resultados oficiales"),
    text: bi(
      "The ministry published the provisional count on election night. It is not the proclamation: the electoral boards hold the general scrutiny from 4 to 7 December.",
      "El ministerio publicó el escrutinio provisional la noche electoral. No es la proclamación: las juntas electorales celebran el escrutinio general del 4 al 7 de diciembre.",
    ),
    link: {
      label: bi("Interior Ministry results site", "Web de resultados del Ministerio del Interior"),
      href: "https://resultados.29neleccionesgenerales.es/",
    },
  },
  {
    id: "next",
    title: bi("What comes next", "Qué viene ahora"),
    text: bi(
      "The new Congress and Senate meet on 23 December at 10:00. The first investiture vote needs 176 yeses; if it fails, a second vote 48 hours later needs more yeses than noes.",
      "El Congreso y el Senado nuevos se constituyen el 23 de diciembre a las 10:00. La primera votación de investidura necesita 176 síes; si falla, una segunda 48 horas después necesita más síes que noes.",
    ),
    link: {
      label: bi("Official election site", "Web oficial de las elecciones"),
      href: "https://29neleccionesgenerales.es",
    },
  },
];

/**
 * Exit polls and estimates that outlets publish on election night. Added by
 * hand from the outlet's own report, never before mainland polls close at 20:00.
 * An exit poll comes from interviews outside polling stations; an estimate is
 * the outlet's own projection. Neither is a count.
 */
export type MediaEstimate = {
  id: string;
  type: "exit-poll" | "estimate";
  /** The outlet that published it. Named first on the desk. */
  outlet: string;
  /** The survey agency that produced it. */
  agency: string;
  /** When the outlet published it. */
  at: number;
  seats: { party: PartyId; low: number; high: number }[];
  shares: { party: PartyId; pct: number }[];
  /** Anything the outlet said about how it was made. */
  note?: Bi;
  href: string;
};

export const LIVE_ESTIMATES: MediaEstimate[] = [
  {
    id: "rtve-sigma-dos-2000",
    type: "estimate",
    outlet: "RTVE",
    agency: "Sigma Dos",
    at: Date.parse("2026-11-29T20:00:00+01:00"),
    seats: [
      { party: "pp", low: 129, high: 134 },
      { party: "psoe", low: 119, high: 124 },
      { party: "vox", low: 44, high: 48 },
      { party: "fa", low: 10, high: 11 },
      { party: "erc", low: 9, high: 10 },
      { party: "bildu", low: 7, high: 8 },
      { party: "junts", low: 4, high: 5 },
      { party: "aa", low: 4, high: 5 },
      { party: "fv", low: 4, high: 4 },
      { party: "pnv", low: 2, high: 3 },
      { party: "bng", low: 2, high: 2 },
      { party: "upn", low: 2, high: 2 },
      { party: "cc", low: 1, high: 1 },
    ],
    shares: [
      { party: "pp", pct: 32.2 },
      { party: "psoe", pct: 28.8 },
      { party: "vox", pct: 16.2 },
      { party: "fa", pct: 5.7 },
    ],
    note: {
      en: "Sigma Dos for RTVE: 19,500 phone interviews between 13 and 28 November, published as polls closed. It is not an exit poll. The PP range leaves out the two seats of its coalition with UPN in Navarre; with them RTVE gives 131\u2013136.",
      es: "Sigma Dos para RTVE: 19.500 entrevistas telef\u00f3nicas entre el 13 y el 28 de noviembre, publicado al cierre de los colegios. No es un sondeo a pie de urna. La horquilla del PP no incluye los dos esca\u00f1os de su coalici\u00f3n con UPN en Navarra; con ellos RTVE da 131-136.",
    },
    href: "https://www.rtve.es/noticias/20261129/elecciones-2026-sondeo-posibles-resultados/17319702.shtml",
  },
  {
    id: "elespanol-sociometrica-2000",
    type: "estimate",
    outlet: "El Espa\u00f1ol",
    agency: "SocioM\u00e9trica",
    at: Date.parse("2026-11-29T20:00:00+01:00"),
    seats: [
      { party: "pp", low: 131, high: 141 },
      { party: "psoe", low: 111, high: 120 },
      { party: "vox", low: 48, high: 57 },
      { party: "fa", low: 4, high: 8 },
      { party: "bildu", low: 7, high: 8 },
      { party: "junts", low: 3, high: 5 },
      { party: "aa", low: 3, high: 5 },
      { party: "pnv", low: 3, high: 4 },
    ],
    shares: [
      { party: "pp", pct: 33.1 },
      { party: "psoe", pct: 28.8 },
      { party: "vox", pct: 16.9 },
      { party: "fa", pct: 4.7 },
    ],
    note: {
      en: "SocioM\u00e9trica tracking for El Espa\u00f1ol: an online panel, 10,000 interviews accumulated since 1 September, published as polls closed. It is not an exit poll. Most likely result in the article: PP 137, PSOE 115, Vox 53. Smaller lists are in the article.",
      es: "Tracking de SocioM\u00e9trica para El Espa\u00f1ol: panel online, 10.000 entrevistas acumuladas desde el 1 de septiembre, publicado al cierre de los colegios. No es un sondeo a pie de urna. Escenario m\u00e1s probable seg\u00fan el art\u00edculo: PP 137, PSOE 115, Vox 53. El resto de listas est\u00e1 en el art\u00edculo.",
    },
    href: "https://www.elespanol.com/espana/politica/20261129/derecha-clara-mayoria-pp-votado-pese-incertidumbre-participacion-record/1003744476886_0.html",
  },  {
    id: "elperiodico-gesop-2000",
    type: "estimate",
    outlet: "El Peri\u00f3dico",
    agency: "GESOP",
    at: Date.parse("2026-11-29T20:00:00+01:00"),
    seats: [
      { party: "pp", low: 130, high: 138 },
      { party: "psoe", low: 113, high: 125 },
      { party: "vox", low: 47, high: 57 },
      { party: "fa", low: 16, high: 20 },
      { party: "erc", low: 9, high: 12 },
      { party: "bildu", low: 9, high: 11 },
      { party: "aa", low: 3, high: 6 },
      { party: "junts", low: 3, high: 4 },
      { party: "pnv", low: 1, high: 2 },
      { party: "bng", low: 2, high: 2 },
    ],
    shares: [
      { party: "pp", pct: 33 },
      { party: "psoe", pct: 29.6 },
      { party: "vox", pct: 15.7 },
      { party: "fa", pct: 9 },
    ],
    note: {
      en: "GESOP for El Peri\u00f3dico: 2,982 interviews between 18 and 28 November, margin of error \u00b11.8 points, published as polls closed. The article does not present it as an exit poll, and does not say whether the PP range includes UPN.",
      es: "GESOP para El Peri\u00f3dico: 2.982 entrevistas entre el 18 y el 28 de noviembre, margen de error de \u00b11,8 puntos, publicado al cierre de los colegios. El art\u00edculo no lo presenta como sondeo a pie de urna ni aclara si la horquilla del PP incluye a UPN.",
    },
    href: "https://www.elperiodico.com/es/politica/20261129/sondeos-elecciones-generales-noviembre-2026-encuestas-136960752",
  },
];
