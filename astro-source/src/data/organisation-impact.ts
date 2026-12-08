/** Published organisation claims, not a confirmed roster for a particular summit. */
export const organisationImpactEvidence = {
  checkedOn: '2026-12-08',
  sourceUrl: 'https://youngstartup.com/about-us',
  historySourceUrl: 'https://www.linkedin.com/company/youngstartup-ventures',
  foundedYear: 1999,
  historyLabel: '25+',
  reportingPeriod: null,
  uniqueCountMethod: null,
  status: 'published-organisation-claims',
} as const;

/** Preserve the source labels; meetings are not a measure of funding outcomes. */
export const organisationImpactStats = [
  { id: 'investors', value: '2,300', suffix: '+', label: 'Investors' },
  { id: 'meetings', value: '9,000', suffix: '+', label: '1:1 Meetings' },
  { id: 'startups', value: '5,000', suffix: '+', label: 'Startups' },
  { id: 'attendees', value: '60,000', suffix: '+', label: 'Attendees' },
] as const;
