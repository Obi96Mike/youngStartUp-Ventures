import feed from './testimonials.json' with { type: 'json' };

// Six startup experiences followed by two investors. Only the main homepage
// uses this selection, so summit pages keep their existing order and eligibility.
const featuredIds = [
  'ysv-t-dave-gwozdz-01',
  'ysv-t-cora-leibig-01',
  'ysv-t-igal-ladabaum-01',
  'ysv-t-ross-bundy-01',
  'ysv-t-samantha-scott-01',
  'ysv-t-stephen-mckay-01',
  'ysv-t-chenoa-farnsworth-01',
  'ysv-t-sonali-vijayavargiya-01',
];

export const homeTestimonials = {
  ...feed,
  records: featuredIds.map((id, index) => {
    const record = feed.records.find(item => item.id === id);
    if (!record) throw new Error(`Missing homepage testimonial: ${id}`);
    return { ...record, allowedPlacements: ['home'], featuredPriority: index + 1 };
  }),
};
