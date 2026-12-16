import feed from './testimonials.json' with { type: 'json' };
import excerpts from './home-testimonial-excerpts.json' with { type: 'json' };

// "startups" is an audience, not a job title. Keep this selection explicit,
// with evidence of founding the company credited in each story.
const founders = [
  ['wolf-shlagman', 'https://www.sec.gov/Archives/edgar/data/1679968/000166516020001430/offeringmemoformc.pdf#page=54'],
  ['scott-larson', 'https://investor.draganfly.com/wp-content/uploads/2026/03/March-2026-Investor-Deck-2025-Year-End-3.pdf#page=15'],
  ['cora-leibig', 'https://www.hertzfoundation.org/people/cora-leibig/'],
  ['mo-hamzian', 'https://www.sec.gov/Archives/edgar/data/1849679/000167025424001072/document_2.pdf#page=2'],
  ['igal-ladabaum', 'https://www.hospicorp.com/about/founders/'],
  ['isaac-bright', 'https://imagionbiosystems.com/news/imagion-announces-new-ceo/'],
  ['samantha-scott', 'https://www.junebrain.com/about'],
  ['ross-bundy', 'https://crisprqc.com/about-us/'],
] as const;

const additionalStories = [
  {
    personId: 'wolf-shlagman', displayName: 'Wolf Shlagman', organisationAsPublished: 'Consult a Doctor',
    sourcePageEventId: 'ysv-stories', portrait: 'ext-e1548679954870-1-150x150.png', size: 150,
    body: 'I am impressed with the quality of folks who are real venture capitalists, managing private equity. Folks actively looking for opportunities.',
  },
  {
    personId: 'isaac-bright', displayName: 'Isaac Bright', organisationAsPublished: 'RubrYc Therapeutics',
    sourcePageEventId: 'vsw27-stories', portrait: 'Isaac%20Bright_headshot.png', size: 116,
    body: 'This is a great environment to get to know investors and really explore opportunities.',
  },
].map(({ body, portrait, size, ...person }) => ({
  ...person,
  id: `ysv-t-${person.personId}-01`,
  roleAsPublished: null,
  text: { kind: 'excerpt', body },
  sourceLocator: `${person.displayName}, ${person.organisationAsPublished}. Portrait at https://youngstartup.com/assets/media/testimonials/${portrait}`,
  sourceCheckedAt: '2026-12-16',
  experienceEventId: null, experienceDate: null, contextNote: null,
  audiences: ['startups'], themes: ['investor-conversations'], allowedPlacements: ['startups'],
  status: 'published', reuseBasis: 'existing-ysv-publication', permissionRecord: null, reviewedAt: '2026-12-16',
  media: { portrait: { src: `/images/testimonials/${person.personId}.png`, alt: '', width: size, height: size }, video: null },
}));

const library = [...feed.records, ...additionalStories];
export const founderTestimonials = {
  ...feed,
  sourceCollections: [...feed.sourceCollections, ...excerpts.sourceCollections],
  records: founders.map(([personId, evidence], index) => {
    const story = library.find(record => record.id === `ysv-t-${personId}-01`);
    if (!story || story.status !== 'published' || !story.allowedPlacements.includes('startups')) {
      throw new Error(`Missing approved startup story for ${personId}`);
    }
    // Quote only the second sentence in this rotation. Leave the archive intact.
    const text = personId === 'mo-hamzian'
      ? { ...story.text, body: story.text.body.replace(/^[^.]+\. /, '') }
      : story.text;
    return { ...story, text, sourceLocator: `${story.sourceLocator} Founder verification: ${evidence}`, featuredPriority: index + 1 };
  }),
};
