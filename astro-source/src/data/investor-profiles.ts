import assets from './verified-assets.json' with { type: 'json' };
import west from './vsw27-published-people.json' with { type: 'json' };
import details from './investor-profile-details.json' with { type: 'json' };
import { assertPersonProfiles, personId, type PersonProfile, type ProfileDetails } from '../lib/person-profiles.ts';

const overrides = details.profiles as Record<string, ProfileDetails>;
const empty: ProfileDetails = { image: null, companyLogo: null, biography: null, companyWebsite: null };

/** Keep the verified original portrait and published role; never promote this into a current roster. */
export const historicalInvestorProfiles: PersonProfile[] = assertPersonProfiles(assets.historicalParticipants.map(person => {
  const extra = overrides[person.id] ?? empty;
  return {
    id: person.id,
    name: person.name,
    firm: person.firm,
    role: person.role,
    image: extra.image ?? person.imageMeta,
    companyLogo: extra.companyLogo,
    companyLogoBackground: extra.companyLogoBackground,
    biography: extra.biography,
    companyWebsite: extra.companyWebsite,
    linkedIn: extra.linkedIn ?? null,
    publication: {
      kind: 'historical-listing' as const,
      eventId: person.eventId,
      sourcePageEventId: person.eventId,
      label: person.participationLabel,
      note: 'Role and company are shown as published for New York Venture Summit 2026. This is a historical listing, not a record of attendance or a confirmation for a future summit.',
    },
    source: { url: person.source, checkedOn: person.evidence.verifiedAt.slice(0, 10) },
  };
}));

/** The 2027 page labels these as recent-summit investors, without an exact experience edition. */
export const recentWestInvestorProfiles: PersonProfile[] = assertPersonProfiles(west.people.map(person => {
  const id = personId(person.name);
  const extra = overrides[id] ?? empty;
  return {
    id,
    name: person.name,
    firm: person.firm,
    role: extra.role ?? null,
    image: extra.image,
    companyLogo: extra.companyLogo,
    companyLogoBackground: extra.companyLogoBackground,
    biography: extra.biography,
    companyWebsite: extra.companyWebsite,
    linkedIn: extra.linkedIn ?? null,
    publication: {
      kind: 'recent-summit-listing' as const,
      eventId: null,
      sourcePageEventId: 'vsw27',
      label: 'Featured at a recent summit',
      note: 'The official West page publishes this recent-summit selection. The original edition is unspecified, and this listing does not confirm participation in Venture Summit West 2027.',
    },
    source: { url: west.source, checkedOn: west.checkedOn },
  };
}));
