import published from './summit-archive.json' with { type: 'json' };
import regionalImages from './summit-location-images.json' with { type: 'json' };
import archiveImages from './summit-archive-images.json' with { type: 'json' };
import assets from './verified-assets.json' with { type: 'json' };
import { legacySummits } from './organisation-history.ts';
import { isUpcoming, summits } from './site.ts';

import startupShowcases from './archive-startup-showcases.json' with { type: 'json' };

const publishedShowcases: Record<string, { href: string; companies: string[] }> = startupShowcases;
export const getArchiveStartupShowcase = (eventId: string) => publishedShowcases[eventId];
export interface ArchivePhoto {
  src: string;
  width: number;
  height: number;
  position: string;
}

export interface ArchiveEdition {
  id: string;
  name: string;
  year: number;
  location: string;
  dates: string;
  startDate?: string;
  href: string;
  photo: ArchivePhoto;
}

export function archiveLocation(location: string): string {
  if (location.startsWith('Boston')) return 'Boston';
  if (location.startsWith('Silicon Valley') || location.startsWith('Mountain View')) return 'Silicon Valley';
  if (location.startsWith('New York')) return 'New York City';
  return location;
}

/** The three established regional photographs are shared with the homepage. */
export function archivePhoto(location: string, originalImageUrl?: string): ArchivePhoto {
  const original = archiveImages.items.find(image => image.sourceUrl === originalImageUrl);
  if (original) return { ...original, position: '50% 50%' };
  const seriesByLocation: Record<string, string> = {
    'Silicon Valley': 'Venture Summit West',
    'New York City': 'New York Venture Summit',
    'Boston': 'New England Venture Summit',
  };
  return regionalImages.items.find(image => image.series === seriesByLocation[archiveLocation(location)])
    ?? { ...assets.photos.hero, position: '50% 50%' };
}

/** Retain the official archive order while preferring local event detail routes. */
export function getPastSummitEditions(now = new Date()): ArchiveEdition[] {
  const registeredById = new Map(summits.map(event => [event.id, event]));
  const legacyById = new Map(legacySummits.map(event => [event.id, event]));
  const publishedIds = new Set(published.items.map(event => event.id));
  const archived: ArchiveEdition[] = published.items.flatMap(item => {
    const registered = registeredById.get(item.id);
    if (registered && isUpcoming(registered, now)) return [];
    const legacy = legacyById.get(item.id);
    const location = archiveLocation(item.location);
    return [{
      id: item.id,
      name: registered?.name ?? legacy?.name ?? `${location} · ${item.year}`,
      year: item.year,
      location,
      dates: registered?.dates ?? legacy?.dates ?? item.dates,
      startDate: registered?.startDate ?? legacy?.startDate,
      href: registered ? `/events/${registered.id}/` : item.originalUrl,
      photo: archivePhoto(location, item.sourceImageUrl),
    }];
  });

  // An announced edition moves into this directory once its final local day ends.
  const newlyArchived: ArchiveEdition[] = summits
    .filter(event => !publishedIds.has(event.id) && (event.status === 'past' || (event.status === 'upcoming' && !isUpcoming(event, now))))
    .sort((a, b) => b.startDate.localeCompare(a.startDate))
    .map(event => ({
      id: event.id, name: event.name, year: event.year,
      location: archiveLocation(event.navigationLocation ?? event.city),
      dates: event.dates, startDate: event.startDate, href: `/events/${event.id}/`,
      photo: archivePhoto(event.navigationLocation ?? event.city),
    }));
  return [...newlyArchived, ...archived];
}
