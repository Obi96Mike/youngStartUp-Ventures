import feed from './testimonials.json' with { type: 'json' };
import excerpts from './home-testimonial-excerpts.json' with { type: 'json' };

// "startups" is an audience, not a job title. Keep this selection explicit,
// with evidence of founding the company credited in each story.
const westFounders = [
  ['wolf-shlagman', 'https://www.sec.gov/Archives/edgar/data/1679968/000166516020001430/offeringmemoformc.pdf#page=54'],
  ['scott-larson', 'https://investor.draganfly.com/wp-content/uploads/2026/03/March-2026-Investor-Deck-2025-Year-End-3.pdf#page=15'],
  ['cora-leibig', 'https://www.hertzfoundation.org/people/cora-leibig/'],
  ['mo-hamzian', 'https://www.sec.gov/Archives/edgar/data/1849679/000167025424001072/document_2.pdf#page=2'],
  ['igal-ladabaum', 'https://www.hospicorp.com/about/founders/'],
  ['isaac-bright', 'https://imagionbiosystems.com/news/imagion-announces-new-ceo/'],
  ['samantha-scott', 'https://www.junebrain.com/about'],
  ['ross-bundy', 'https://crisprqc.com/about-us/'],
] as const;

const founders = [
  ...westFounders,
  ['ruben-dua', 'https://dubb.com/blog/how-ai-driven-sales-automation-is-changing-the-way-we-sell'],
  ['margaret-seeley', 'https://www.loulou.ai/who-we-are'],
  ['ali-tehrani', 'https://ir.zymeworks.com/static-files/0d4c4f65-ae72-47be-a796-54fb93ce4be0#page=26'],
  ['bobby-nims', 'https://static1.squarespace.com/static/63efee08ef1b2319bb94138c/t/645bb16899ae085cb5b7abda/1683730799912/Lonch_Pitch%2BDeck%2B051023.pdf#page=10'],
  ['cindy-ball', 'https://fiercely.shop/about-us'],
  ['michael-hummel', 'https://hackernoon.com/go-big-or-go-home-micheal-hummel-founder-marketing-agency'],
] as const;

const legacyPortraits = 'https://youngstartup.com/assets/media/testimonials/';
const uploadedPortraits = 'https://youngstartup.io/storage/uploads/website_content/testimonials/';
const additionalStories = [
  {
    personId: 'wolf-shlagman', displayName: 'Wolf Shlagman', organisationAsPublished: 'Consult a Doctor',
    sourcePageEventId: 'ysv-stories', portrait: legacyPortraits + 'ext-e1548679954870-1-150x150.png', size: 150,
    body: 'I am impressed with the quality of folks who are real venture capitalists, managing private equity. Folks actively looking for opportunities.',
  },
  {
    personId: 'isaac-bright', displayName: 'Isaac Bright', organisationAsPublished: 'RubrYc Therapeutics',
    sourcePageEventId: 'vsw27-stories', portrait: legacyPortraits + 'Isaac%20Bright_headshot.png', size: 116,
    body: 'This is a great environment to get to know investors and really explore opportunities.',
  },
  {
    personId: 'ruben-dua', displayName: 'Ruben Dua', organisationAsPublished: 'Dubb',
    sourcePageEventId: 'ysv-stories', portrait: legacyPortraits + 'Ruben%20Dua.jpg', size: 400,
    body: 'This is a phenomenal opportunity to network with investors, partners, associates, colleagues; people in our space and beyond.',
  },
  {
    personId: 'bobby-nims', displayName: 'Bobby Nims', organisationAsPublished: 'LONCH',
    sourcePageEventId: 'ysv-stories', portrait: uploadedPortraits + 'Bobby_Nims_LONCH.png', size: 300,
    body: 'We’ve had the opportunity to engage a lot of startups, founders, investors, and technology companies.',
  },
  {
    personId: 'michael-hummel', displayName: 'Michael Hummel', organisationAsPublished: 'Establish',
    sourcePageEventId: 'ysv-stories', portrait: uploadedPortraits + 'Michael_Hummel_Establish.png', size: 300,
    theme: 'participant-recommendation',
    body: 'The energy is unlike the majority of events you’re used to. 10/10, would recommend.',
  },
].map(({ body, portrait, size, theme = 'investor-conversations', ...person }) => ({
  ...person,
  id: `ysv-t-${person.personId}-01`,
  roleAsPublished: null,
  text: { kind: 'excerpt', body },
  sourceLocator: `${person.displayName}, ${person.organisationAsPublished}. Portrait at ${portrait}`,
  sourceCheckedAt: '2026-12-16',
  experienceEventId: null, experienceDate: null, contextNote: null,
  audiences: ['startups'], themes: [theme], allowedPlacements: ['startups'],
  status: 'published', reuseBasis: 'existing-ysv-publication', permissionRecord: null, reviewedAt: '2026-12-16',
  media: { portrait: { src: `/images/testimonials/${person.personId}.${portrait.split('.').pop()}`, alt: '', width: size, height: size }, video: null },
}));

const library = [...feed.records, ...excerpts.records, ...additionalStories];
export const founderTestimonials = {
  ...feed,
  sourceCollections: [...feed.sourceCollections, ...excerpts.sourceCollections],
  records: founders.map(([personId, evidence], index) => {
    const story = library.find(record => record.personId === personId);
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

export const westFounderTestimonials = {
  ...founderTestimonials,
  records: founderTestimonials.records.slice(0, westFounders.length),
};
