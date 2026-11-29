import { bi, type Bi } from "./election";

/**
 * Polls from the 2023 general election, kept as history: the last release each
 * outlet could publish before the five-day ban, and the two published when
 * polls closed on election night. Seat figures are ranges as printed; a single
 * figure has the same low and high.
 */
export type PastPoll = {
  id: string;
  /** The outlet that published it. Named first on the desk. */
  outlet: string;
  /** The survey agency that ran it. */
  agency: string;
  fieldwork: Bi;
  /** Published at 20:00 on election night, not before the ban. */
  night: boolean;
  seats: {
    pp: [number, number];
    psoe: [number, number];
    vox: [number, number];
    sumar: [number, number];
  };
  shares: { pp: number; psoe: number; vox: number; sumar: number };
};

export const POLLS_2023: PastPoll[] = [
  {
    id: "sigmados-elmundo",
    outlet: "El Mundo",
    agency: "Sigma Dos",
    fieldwork: bi("10–17 Jul 2023", "10–17 jul 2023"),
    night: false,
    seats: { pp: [145, 150], psoe: [105, 110], vox: [26, 29], sumar: [33, 36] },
    shares: { pp: 35.4, psoe: 28.0, vox: 11.2, sumar: 13.6 },
  },
  {
    id: "gad3-abc",
    outlet: "ABC",
    agency: "GAD3",
    fieldwork: bi("29 Jun–17 Jul 2023", "29 jun–17 jul 2023"),
    night: false,
    seats: { pp: [152, 152], psoe: [115, 115], vox: [28, 28], sumar: [24, 24] },
    shares: { pp: 36.9, psoe: 28.6, vox: 11.7, sumar: 11.5 },
  },
  {
    id: "40db-prisa",
    outlet: "EL PAÍS · Cadena SER",
    agency: "40dB",
    fieldwork: bi("12–16 Jul 2023", "12–16 jul 2023"),
    night: false,
    seats: { pp: [131, 139], psoe: [106, 113], vox: [37, 40], sumar: [35, 39] },
    shares: { pp: 32.9, psoe: 28.7, vox: 13.5, sumar: 13.7 },
  },
  {
    id: "ncreport-larazon",
    outlet: "La Razón",
    agency: "NC Report",
    fieldwork: bi("15–16 Jul 2023", "15–16 jul 2023"),
    night: false,
    seats: { pp: [153, 156], psoe: [106, 109], vox: [26, 28], sumar: [25, 27] },
    shares: { pp: 37.2, psoe: 28.3, vox: 11.1, sumar: 11.3 },
  },
  {
    id: "sociometrica-elespanol",
    outlet: "El Español",
    agency: "SocioMétrica",
    fieldwork: bi("11–16 Jul 2023", "11–16 jul 2023"),
    night: false,
    seats: { pp: [143, 143], psoe: [107, 107], vox: [37, 37], sumar: [33, 33] },
    shares: { pp: 33.5, psoe: 28.3, vox: 13.7, sumar: 13.2 },
  },
  {
    id: "imop-elconfidencial",
    outlet: "El Confidencial",
    agency: "IMOP",
    fieldwork: bi("11–14 Jul 2023", "11–14 jul 2023"),
    night: false,
    seats: { pp: [134, 142], psoe: [98, 108], vox: [38, 42], sumar: [31, 34] },
    shares: { pp: 32.9, psoe: 28.2, vox: 14.5, sumar: 12.8 },
  },
  {
    id: "sigmados-rtve",
    outlet: "RTVE · FORTA",
    agency: "Sigma Dos",
    fieldwork: bi("6–22 Jul 2023", "6–22 jul 2023"),
    night: true,
    seats: { pp: [145, 150], psoe: [113, 118], vox: [24, 27], sumar: [28, 31] },
    shares: { pp: 34.2, psoe: 28.9, vox: 11.2, sumar: 13.3 },
  },
  {
    id: "gad3-mediaset",
    outlet: "Mediaset",
    agency: "GAD3",
    fieldwork: bi("10–22 Jul 2023", "10–22 jul 2023"),
    night: true,
    seats: { pp: [147, 153], psoe: [109, 115], vox: [29, 33], sumar: [25, 29] },
    shares: { pp: 35.5, psoe: 28.6, vox: 12.7, sumar: 11.9 },
  },
];

/** Where the 2023 poll figures were compiled from. */
export const POLLS_2023_SOURCE = {
  label: "Wikipedia · Opinion polling for the 2023 Spanish general election",
  href: "https://en.wikipedia.org/wiki/Opinion_polling_for_the_2023_Spanish_general_election",
};
