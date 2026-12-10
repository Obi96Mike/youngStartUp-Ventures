/**
 * Historical organisation content, separate from any current event lineup.
 * Primary source content was checked through the official public search index
 * on 2026-12-07. No portrait, logo, attendance metric or current role is inferred.
 */
export const historyCheckedOn = '2026-12-07';
export const keynoteSource = 'https://youngstartup.com/';

export interface HistoricalKeynote {
  id: string;
  name: string;
  sourceName: string;
  association: string;
  sourceUrl: string;
  nameVerificationUrl?: string;
  note?: string;
}

export const historicalKeynotes: HistoricalKeynote[] = [
  { id: 'peter-thiel', name: 'Peter Thiel', sourceName: 'Peter Thiel', association: 'PayPal', sourceUrl: keynoteSource },
  { id: 'uri-levine', name: 'Uri Levine', sourceName: 'Uri Levine', association: 'Waze', sourceUrl: keynoteSource },
  { id: 'bob-metcalfe', name: 'Bob Metcalfe', sourceName: 'Bob Metcalfe', association: '3Com', sourceUrl: keynoteSource, note: 'Company capitalisation normalised from the source’s “3com”.' },
  { id: 'jeff-hoffman', name: 'Jeff Hoffman', sourceName: 'Jeff Hoffman', association: 'Priceline', sourceUrl: keynoteSource },
  { id: 'ram-shriram', name: 'Ram Shriram', sourceName: 'Ram Shiram', association: 'Google', sourceUrl: keynoteSource, nameVerificationUrl: 'https://abc.xyz/investor/board-and-governance/default.aspx', note: 'YSV publishes “Ram Shiram”. Display spelling corrected against Alphabet’s official listing of K. Ram Shriram. Historical Google association comes from YSV; no current role is asserted.' },
  { id: 'eric-ly', name: 'Eric Ly', sourceName: 'Eric Ly', association: 'LinkedIn', sourceUrl: keynoteSource },
  { id: 'nick-sears', name: 'Nick Sears', sourceName: 'Nick Sears', association: 'Android', sourceUrl: keynoteSource },
];

export type LegacySummitSeries = 'Venture Summit West' | 'New York Venture Summit' | 'New England Venture Summit';
export interface LegacySummit {
  id: string;
  name: string;
  year: number;
  series: LegacySummitSeries;
  region: string;
  dates?: string;
  startDate?: string;
  endDate?: string;
  venue?: string;
  detailsCheckedOn?: string;
  originalUrl: string;
  evidenceUrl: string;
  status: 'past';
}

/** A selected, verified archive. These are external legacy pages, not local routes. */
export const legacySummits: LegacySummit[] = [
  { id: 'vsw26', name: 'Venture Summit West 2026', year: 2026, series: 'Venture Summit West', region: 'Silicon Valley, CA', dates: 'June 16–17, 2026', startDate: '2026-06-16', endDate: '2026-06-17', detailsCheckedOn: '2026-12-08', originalUrl: 'https://www.youngstartup.com/events/vsw26/', evidenceUrl: 'https://www.youngstartup.com/events/vsw26/', status: 'past' },
  { id: 'nevs25', name: 'New England Venture Summit 2025', year: 2025, series: 'New England Venture Summit', region: 'Boston / Dedham, MA', dates: 'December 9–10, 2025', startDate: '2025-12-09', endDate: '2025-12-10', venue: 'Hilton Boston/Dedham', detailsCheckedOn: '2026-12-08', originalUrl: 'https://youngstartup.com/events/nevs25/', evidenceUrl: 'https://youngstartup.com/events/nevs25/', status: 'past' },
  { id: 'nyvs25', name: 'New York Venture Summit 2025', year: 2025, series: 'New York Venture Summit', region: 'New York City', dates: 'September 9–10, 2025', startDate: '2025-09-09', endDate: '2025-09-10', detailsCheckedOn: '2026-12-10', originalUrl: 'https://youngstartup.com/events/nyvs25/', evidenceUrl: 'https://youngstartup.com/summits', status: 'past' },
  { id: 'vsw25', name: 'Venture Summit West 2025', year: 2025, series: 'Venture Summit West', region: 'Silicon Valley, CA', dates: 'April 2–3, 2025', startDate: '2025-04-02', endDate: '2025-04-03', detailsCheckedOn: '2026-12-10', originalUrl: 'https://youngstartup.com/events/vsw25/', evidenceUrl: 'https://youngstartup.com/summits', status: 'past' },
  { id: 'nevs24', name: 'New England Venture Summit 2024', year: 2024, series: 'New England Venture Summit', region: 'Boston / Dedham, MA', dates: 'December 10–11, 2024', startDate: '2024-12-10', endDate: '2024-12-11', detailsCheckedOn: '2026-12-10', originalUrl: 'https://www.youngstartup.com/events/nevs24/', evidenceUrl: 'https://youngstartup.com/summits', status: 'past' },
  { id: 'nyvs24', name: 'New York Venture Summit 2024', year: 2024, series: 'New York Venture Summit', region: 'New York City', dates: 'September 4–5, 2024', startDate: '2024-09-04', endDate: '2024-09-05', detailsCheckedOn: '2026-12-10', originalUrl: 'https://youngstartup.com/events/nyvs24/', evidenceUrl: 'https://youngstartup.com/summits', status: 'past' },
  { id: 'vsw24', name: 'Venture Summit West 2024', year: 2024, series: 'Venture Summit West', region: 'Silicon Valley, CA', dates: 'April 9–10, 2024', startDate: '2024-04-09', endDate: '2024-04-10', detailsCheckedOn: '2026-12-10', originalUrl: 'https://www.youngstartup.com/events/vsw24/', evidenceUrl: 'https://youngstartup.com/summits', status: 'past' },
  { id: 'nevs23', name: 'New England Venture Summit 2023', year: 2023, series: 'New England Venture Summit', region: 'Boston / Dedham, MA', dates: 'December 12–13, 2023', startDate: '2023-12-12', endDate: '2023-12-13', detailsCheckedOn: '2026-12-10', originalUrl: 'https://youngstartup.com/events/nevs23/', evidenceUrl: 'https://youngstartup.com/summits', status: 'past' },
  { id: 'nyvs23', name: 'New York Venture Summit 2023', year: 2023, series: 'New York Venture Summit', region: 'New York City', dates: 'September 6–7, 2023', startDate: '2023-09-06', endDate: '2023-09-07', detailsCheckedOn: '2026-12-10', originalUrl: 'https://www.youngstartup.com/events/nyvs23/', evidenceUrl: 'https://youngstartup.com/summits', status: 'past' },
];
