import { conferenceGalleryPhotos } from './conference-gallery';
import { resources, resourceReadingMinutes } from './resources';

function getPhoto(id: string) {
  const photograph = conferenceGalleryPhotos.find(photo => photo.id === id);
  if (!photograph) throw new Error(`Resource photograph not found: ${id}`);
  return photograph;
}

// The title and summary are verified against youngStartup's official post.
// The article's publication date, reading time and original cover are unverified.
export const featuredResource = {
  title: '200+ Startups Presented: Meet The 21 Top-Rated Innovators From The New York Venture Summit 2026',
  description: 'Meet the 21 innovators who earned top ratings across seven presentation tracks, and discover the founders and technologies behind them.',
  href: 'https://www.linkedin.com/pulse/200-startups-presented-meet-21-top-rated-innovators-ujutf/',
  publisher: 'youngStartup Ventures',
  image: getPhoto('nyvs26-0555'),
};

export const resourceTopics = [
  { id: 'all', label: 'All Guides' },
  { id: 'pitching', label: 'Pitch Preparation' },
  { id: 'planning', label: 'Summit Planning' },
  { id: 'networking', label: 'Networking' },
] as const;

const guidePresentation: Record<string, { category: string; categoryLabel: string; imageId: string }> = {
  'company-introduction': { category: 'pitching', categoryLabel: 'Pitch Preparation', imageId: 'presentation' },
  'summit-preparation': { category: 'planning', categoryLabel: 'Summit Planning', imageId: 'nyvs26-0537' },
  'follow-up': { category: 'networking', categoryLabel: 'Networking', imageId: 'nyvs26-0176' },
};

export const resourceHubGuides = resources.map(resource => {
  const presentation = guidePresentation[resource.slug];
  if (!presentation) throw new Error(`Resource presentation not found: ${resource.slug}`);
  return {
    ...resource,
    ...presentation,
    href: `/resources/${resource.slug}/`,
    image: getPhoto(presentation.imageId),
    readingMinutes: resourceReadingMinutes(resource),
    searchText: [resource.title, resource.description, presentation.categoryLabel,
      ...resource.sections.flatMap(section => [section.title, ...section.paragraphs, ...(section.items ?? [])]),
    ].join(' '),
  };
});
