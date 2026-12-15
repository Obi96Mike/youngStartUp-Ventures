import feed from './testimonials.json' with { type: 'json' };
import excerpts from './home-testimonial-excerpts.json' with { type: 'json' };

// Eight startup experiences followed by two investors. Only the main homepage
// uses this selection, so summit pages keep their existing order and eligibility.
const featuredIds = [
  'ysv-t-dave-gwozdz-01',
  'ysv-t-cora-leibig-01',
  'ysv-t-igal-ladabaum-01',
  'ysv-t-ross-bundy-01',
  'ysv-t-samantha-scott-01',
  'ysv-t-walter-greenblatt-01',
  'ysv-t-ali-tehrani-01',
  'ysv-t-stephen-mckay-01',
  'ysv-t-chenoa-farnsworth-01',
  'ysv-t-sonali-vijayavargiya-01',
];

const library = [...feed.records, ...excerpts.records];
export const homeTestimonials = {
  ...feed,
  sourceCollections: [...feed.sourceCollections, ...excerpts.sourceCollections],
  records: featuredIds.map((id, index) => {
    const record = library.find(item => item.id === id);
    if (!record) throw new Error(`Missing homepage testimonial: ${id}`);
    return { ...record, allowedPlacements: ['home'], featuredPriority: index + 1 };
  }),
};
