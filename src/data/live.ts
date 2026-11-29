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
    title: bi("Results on election night", "Resultados en la noche electoral"),
    text: bi(
      "From 21:00 on Sunday, once the Canary Islands have closed, the ministry publishes the provisional count. It is not the proclamation.",
      "A partir de las 21:00 del domingo, con Canarias ya cerrada, el ministerio publica el escrutinio provisional. No es la proclamación.",
    ),
    link: {
      label: bi("Infoelectoral", "Infoelectoral"),
      href: "https://infoelectoral.interior.gob.es",
    },
  },
  {
    id: "how-to-vote",
    title: bi("How to vote", "Cómo votar"),
    text: bi(
      "Stations open 09:00–20:00 on Sunday 29 November. Bring photo ID.",
      "Colegios de 09:00 a 20:00 el domingo 29 de noviembre. Lleva un documento con foto.",
    ),
    link: {
      label: bi("Official how-to-vote site", "Web oficial para votar"),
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

export const LIVE_ESTIMATES: MediaEstimate[] = [];
