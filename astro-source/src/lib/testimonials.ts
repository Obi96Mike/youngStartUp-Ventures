export const testimonialPlacements = ['home', 'event-overview', 'startups', 'investors', 'partners', 'alumni'] as const;
export type TestimonialPlacement = typeof testimonialPlacements[number];

export const audienceLabels = {
  startups: 'Startups',
  investors: 'Investors',
  partners: 'Partners',
} as const;
export type TestimonialAudience = keyof typeof audienceLabels;

export const themeLabels = {
  'investor-conversations': 'Investor conversations',
  'learning-and-networking': 'Learning and networking',
  'company-discovery': 'Discovering companies',
  'capital-connections': 'Capital connections',
  'top-innovators': 'Top Innovator programme',
  'participant-recommendation': 'Participant recommendations',
} as const;
export type TestimonialTheme = keyof typeof themeLabels;

export interface TestimonialCollection {
  id: string;
  label: string;
  url: string;
  checkedAt: string;
}

export const socialProviderLabels = {
  linkedin: 'LinkedIn',
  instagram: 'Instagram',
  facebook: 'Facebook',
  vimeo: 'Vimeo',
  tiktok: 'TikTok',
} as const;
export type TestimonialSocialProvider = keyof typeof socialProviderLabels;

/** Third-party media is loaded only after an explicit visitor action. */
export type TestimonialExternalMedia = {
  kind: 'youtube';
  videoId: string;
  /** Local poster avoids a third-party thumbnail request on page load. */
  poster: string;
  captionsAvailable: boolean;
  /** A supplied transcript, not a claim that the provider generates one. */
  transcript: string | null;
  /** Layout metadata verified from the source video, not its thumbnail. */
  format?: 'portrait' | 'landscape';
} | {
  kind: 'social';
  provider: TestimonialSocialProvider;
  /** Exact reviewed public permalink retained as the source attribution. */
  url: string;
  /** Verified original LinkedIn post embed, rather than its repost activity ID. */
  embedUrl?: string;
  previewImage: string;
  transcript?: string | null;
};

export interface Testimonial {
  id: string;
  /** Omission retains the original personal-testimonial behaviour. */
  contentType?: 'testimonial' | 'event-video';
  /** Illustrative UI content only; must remain visibly labelled as a sample. */
  sampleProfile?: { name: string; company: string; role: string };
  personId: string;
  displayName: string;
  organisationAsPublished: string;
  roleAsPublished: string | null;
  /** Editorial headline, never part of the attributed quotation. */
  hook?: string;
  text: { kind: 'excerpt' | 'summary'; body: string };
  /** The page on which the account is published; never an attendance claim. */
  sourcePageEventId: string;
  sourceLocator: string;
  sourceCheckedAt: string;
  experienceEventId: string | null;
  experienceDate: string | null;
  contextNote: string | null;
  /** Editorial relevance, not a claim about the author's role. */
  audiences: TestimonialAudience[];
  themes: TestimonialTheme[];
  allowedPlacements: TestimonialPlacement[];
  featuredPriority: number;
  status: 'draft' | 'published' | 'retired';
  reuseBasis: 'existing-ysv-publication' | 'organiser-approved-submission';
  permissionRecord: string | null;
  reviewedAt: string;
  media: {
    /** Reel preview fit; omitted values use cover. */
    reelFit?: 'cover' | 'contain';
    portrait: { src: string; alt: string; width: number; height: number } | null;
    video: {
      src: string;
      poster: string | null;
      captionsSrc: string;
      captionLanguage: string;
      captionLabel: string;
      transcript: string;
    } | null;
    /** Optional for existing schemaVersion 1 feeds; exclusive with video. */
    external?: TestimonialExternalMedia | null;
  };
}

export interface TestimonialFeed {
  schemaVersion: 1;
  editorialBasis: string;
  sourceCollections: TestimonialCollection[];
  records: Testimonial[];
}

export interface TestimonialFilters {
  query?: string;
  audience?: string;
  theme?: string;
  collection?: string;
}

/** A small public search index; it contains no private provenance or permissions. */
export interface TestimonialSearchEntry {
  id: string;
  searchText: string;
  audiences: readonly string[];
  themes: readonly string[];
  collection: string;
}

function requireValue(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(`Invalid testimonial data: ${message}`);
}

function object(value: unknown, label: string): Record<string, unknown> {
  requireValue(value !== null && typeof value === 'object' && !Array.isArray(value), `${label} must be an object`);
  return value as Record<string, unknown>;
}

function nonblank(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function nullableText(value: unknown): boolean {
  return value === null || nonblank(value);
}

function isDate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function isHttpsUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password;
  } catch {
    return false;
  }
}

/** Root-relative public assets only; rejects external URLs and path traversal. */
export function isLocalMediaPath(value: unknown): value is string {
  if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//')) return false;
  if (/[\\?#\s]/.test(value)) return false;
  try {
    const decoded = decodeURIComponent(value);
    return !/[\\?#%\s]/.test(decoded) && !decoded.startsWith('//') &&
      !decoded.split('/').some(part => part === '.' || part === '..');
  } catch {
    return false;
  }
}

function isLocalImage(value: unknown): value is string {
  return isLocalMediaPath(value) && /\.(avif|webp|png|jpe?g)$/i.test(value);
}

export function isYouTubeVideoId(value: unknown): value is string {
  return typeof value === 'string' && /^[A-Za-z0-9_-]{11}$/.test(value);
}

/** Full original posts only: no arbitrary hosts, redirects or collapsed previews. */
export function isLinkedInEmbedUrl(value: unknown): value is string {
  return typeof value === 'string' && /^https:\/\/www\.linkedin\.com\/embed\/feed\/update\/urn:li:(?:ugcPost|share):[0-9]{10,22}$/.test(value);
}

export function canOpenTestimonial(record: Testimonial): boolean {
  const external = record.media.external;
  return Boolean(record.media.video || external?.kind === 'youtube' ||
    (external?.kind === 'social' && external.provider === 'linkedin' && isLinkedInEmbedUrl(external.embedUrl)));
}

const socialHosts: Record<TestimonialSocialProvider, readonly string[]> = {
  linkedin: ['linkedin.com', 'www.linkedin.com'],
  instagram: ['instagram.com', 'www.instagram.com'],
  facebook: ['facebook.com', 'www.facebook.com', 'm.facebook.com'],
  vimeo: ['vimeo.com', 'www.vimeo.com'],
  tiktok: ['tiktok.com', 'www.tiktok.com'],
};

/**
 * Accept provider permalinks, not profile pages, redirectors or embed URLs.
 * Validation preserves the exact reviewed URL, including legitimate share tags.
 * It checks the URL shape, not whether the post exists or permits reuse.
 */
export function isSocialPostUrl(value: unknown, provider: TestimonialSocialProvider): value is string {
  if (typeof value !== 'string' || !value.startsWith('https://') || /[\u0000-\u0020\u007f\\]/.test(value)) return false;
  if (!Object.hasOwn(socialHosts, provider)) return false;
  try {
    const url = new URL(value);
    const authority = value.slice('https://'.length).split(/[/?#]/, 1)[0];
    if (url.username || url.password || url.port || !socialHosts[provider].includes(authority)) return false;
    if (url.hostname !== authority) return false;
    const rawPath = value.slice('https://'.length + authority.length).split(/[?#]/, 1)[0];
    const path = decodeURIComponent(rawPath);
    if (/[\u0000-\u0020\u007f\\?#%]/.test(path) || path.includes('//') || /(?:^|\/)\.{1,2}(?:\/|$)/.test(path)) return false;
    // Encoded separators can make a reviewed URL resolve to a different route.
    if (/%2f|%5c/i.test(rawPath)) return false;
    switch (provider) {
      case 'linkedin':
        return /^\/posts\/[^/]+\/?$/.test(path) || /^\/feed\/update\/urn:li:(?:activity|ugcPost|share):\d+\/?$/.test(path);
      case 'instagram':
        return /^\/(?:p|reel|tv)\/[A-Za-z0-9_-]+\/?$/.test(path);
      case 'facebook':
        return /^\/reel\/\d+\/?$/.test(path) ||
          /^\/[^/]+\/(?:posts|videos)\/[A-Za-z0-9_-]+\/?$/.test(path) ||
          (/^\/watch\/?$/.test(path) && /^\d+$/.test(url.searchParams.get('v') ?? '')) ||
          (path === '/video.php' && /^\d+$/.test(url.searchParams.get('v') ?? ''));
      case 'vimeo':
        return /^\/\d+(?:\/[A-Za-z0-9]+)?\/?$/.test(path) ||
          /^\/channels\/[^/]+\/\d+\/?$/.test(path) ||
          /^\/groups\/[^/]+\/videos\/\d+\/?$/.test(path);
      case 'tiktok':
        return /^\/@[A-Za-z0-9_.]+\/video\/\d+\/?$/.test(path);
    }
  } catch {
    return false;
  }
}

function enumList(value: unknown, allowed: readonly string[], label: string): void {
  requireValue(Array.isArray(value) && value.length > 0, `${label} must be a non-empty list`);
  requireValue(value.every(item => typeof item === 'string' && allowed.includes(item)), `${label} contains an unknown value`);
  requireValue(new Set(value).size === value.length, `${label} contains duplicates`);
}

/** Fail the build on malformed attribution, ambiguous context, or unsafe media. */
export function validateTestimonialFeed(value: unknown): TestimonialFeed {
  const feed = object(value, 'feed');
  requireValue(feed.schemaVersion === 1, 'schemaVersion must be 1');
  requireValue(nonblank(feed.editorialBasis), 'editorialBasis is required');
  requireValue(Array.isArray(feed.sourceCollections) && feed.sourceCollections.length > 0, 'sourceCollections is required');
  const collectionIds = new Set<string>();
  for (const raw of feed.sourceCollections) {
    const collection = object(raw, 'source collection');
    requireValue(nonblank(collection.id) && /^[a-z0-9-]+$/.test(collection.id), 'collection id is required');
    requireValue(!collectionIds.has(collection.id), `duplicate collection ${collection.id}`);
    collectionIds.add(collection.id);
    requireValue(nonblank(collection.label), `${collection.id}: collection label is required`);
    requireValue(isHttpsUrl(collection.url), `${collection.id}: HTTPS source URL is required`);
    requireValue(isDate(collection.checkedAt), `${collection.id}: checkedAt must be a valid date`);
  }
  requireValue(Array.isArray(feed.records), 'records must be a list');
  const ids = new Set<string>();
  for (const raw of feed.records) {
    const item = object(raw, 'record');
    requireValue(nonblank(item.id) && /^[a-z0-9-]+$/.test(item.id), 'record id is required');
    const id = item.id;
    requireValue(!ids.has(id), `duplicate record ${id}`);
    ids.add(id);
    requireValue(item.contentType === undefined || item.contentType === 'testimonial' || item.contentType === 'event-video', `${id}: unsupported content type`);
    if (item.sampleProfile !== undefined) {
      requireValue(item.contentType === 'event-video', `${id}: sample profiles are allowed only on event-video previews`);
      const sampleProfile = object(item.sampleProfile, `${id}: sample profile`);
      for (const field of ['name', 'company', 'role']) {
        requireValue(nonblank(sampleProfile[field]), `${id}: sample profile ${field} must be nonblank text`);
      }
    }
    for (const field of ['personId', 'displayName', 'organisationAsPublished', 'sourceLocator']) {
      requireValue(nonblank(item[field]), `${id}: ${field} is required`);
    }
    requireValue(item.hook === undefined || (nonblank(item.hook) && item.hook.length <= 96), `${id}: hook must be nonblank text up to 96 characters`);
    for (const field of ['roleAsPublished', 'experienceEventId', 'contextNote', 'permissionRecord']) {
      requireValue(nullableText(item[field]), `${id}: ${field} must be text or null`);
    }
    requireValue(item.experienceDate === null || isDate(item.experienceDate), `${id}: experienceDate must be a date or null`);
    requireValue(item.experienceEventId !== null || item.experienceDate === null, `${id}: a dated experience requires a verified event identity`);
    requireValue(typeof item.sourcePageEventId === 'string' && collectionIds.has(item.sourcePageEventId), `${id}: unknown published collection`);
    requireValue(isDate(item.sourceCheckedAt) && isDate(item.reviewedAt), `${id}: valid source and review dates are required`);
    const text = object(item.text, `${id}: text`);
    requireValue(text.kind === 'excerpt' || text.kind === 'summary', `${id}: text kind must be excerpt or summary`);
    requireValue(nonblank(text.body), `${id}: visible text is required`);
    requireValue(item.contentType !== 'event-video' || text.kind === 'summary', `${id}: an event video requires a summary, not a personal quotation`);
    enumList(item.audiences, Object.keys(audienceLabels), `${id}: audiences`);
    enumList(item.themes, Object.keys(themeLabels), `${id}: themes`);
    enumList(item.allowedPlacements, testimonialPlacements, `${id}: placements`);
    requireValue(typeof item.featuredPriority === 'number' && Number.isFinite(item.featuredPriority), `${id}: featuredPriority must be finite`);
    requireValue(['draft', 'published', 'retired'].includes(String(item.status)), `${id}: invalid status`);
    requireValue(['existing-ysv-publication', 'organiser-approved-submission'].includes(String(item.reuseBasis)), `${id}: reuse basis is required`);
    if (item.reuseBasis === 'organiser-approved-submission' && item.status === 'published') {
      requireValue(nonblank(item.permissionRecord), `${id}: approved submission needs an internal permission reference`);
    }
    const media = object(item.media, `${id}: media`);
    requireValue(media.reelFit === undefined || media.reelFit === 'cover' || media.reelFit === 'contain', `${id}: reelFit must be cover or contain when supplied`);
    if (media.portrait !== null) {
      const portrait = object(media.portrait, `${id}: portrait`);
      requireValue(isLocalMediaPath(portrait.src) && /\.(avif|webp|png|jpe?g|gif)$/i.test(portrait.src), `${id}: portrait requires a local image`);
      requireValue(typeof portrait.alt === 'string', `${id}: portrait alt must be explicit (empty is allowed)`);
      requireValue(Number.isInteger(portrait.width) && Number(portrait.width) > 0 && Number.isInteger(portrait.height) && Number(portrait.height) > 0, `${id}: portrait dimensions are required`);
    }
    if (media.video !== null) {
      const video = object(media.video, `${id}: video`);
      requireValue(isLocalMediaPath(video.src) && /\.(mp4|webm)$/i.test(video.src), `${id}: video requires a local MP4 or WebM`);
      requireValue(video.poster === null || (isLocalMediaPath(video.poster) && /\.(avif|webp|png|jpe?g)$/i.test(video.poster)), `${id}: poster must be a local image or null`);
      requireValue(isLocalMediaPath(video.captionsSrc) && /\.vtt$/i.test(video.captionsSrc), `${id}: video captions are required`);
      requireValue(nonblank(video.captionLanguage) && nonblank(video.captionLabel), `${id}: caption language and label are required`);
      requireValue(nonblank(video.transcript), `${id}: video transcript is required`);
    }
    if (media.external !== undefined && media.external !== null) {
      requireValue(media.video === null, `${id}: choose local video or external media, not both`);
      const external = object(media.external, `${id}: external media`);
      requireValue(external.kind === 'youtube' || external.kind === 'social', `${id}: unsupported external media kind`);
      if (external.kind === 'youtube') {
        requireValue(isYouTubeVideoId(external.videoId), `${id}: YouTube videoId must contain exactly 11 URL-safe characters`);
        requireValue(isLocalImage(external.poster), `${id}: YouTube poster requires a local image`);
        requireValue(typeof external.captionsAvailable === 'boolean', `${id}: YouTube captionsAvailable must be explicit`);
        requireValue(nullableText(external.transcript), `${id}: YouTube transcript must be text or null`);
        requireValue(external.format === undefined || external.format === 'portrait' || external.format === 'landscape', `${id}: YouTube format must be portrait or landscape when supplied`);
        if (item.status === 'published') {
          requireValue(external.captionsAvailable === true || nonblank(external.transcript), `${id}: published YouTube media requires captions or a transcript`);
        }
      } else {
        requireValue(typeof external.provider === 'string' && Object.hasOwn(socialProviderLabels, external.provider), `${id}: unsupported social provider`);
        requireValue(isSocialPostUrl(external.url, external.provider as TestimonialSocialProvider), `${id}: social media requires an HTTPS post or video URL on the selected provider`);
        requireValue(external.embedUrl === undefined || (external.provider === 'linkedin' && isLinkedInEmbedUrl(external.embedUrl)), `${id}: embedded social media requires a verified full LinkedIn post URL`);
        requireValue(isLocalImage(external.previewImage), `${id}: social preview requires a local image`);
        requireValue(external.transcript === undefined || nullableText(external.transcript), `${id}: social transcript must be text or null when supplied`);
      }
    }
  }
  return value as TestimonialFeed;
}

export function publishedTestimonials(feed: TestimonialFeed): Testimonial[] {
  return feed.records.filter(item => item.status === 'published')
    .sort((a, b) => a.featuredPriority - b.featuredPriority || a.displayName.localeCompare(b.displayName));
}

// Audience and placement tags describe where a story fits. Verify the speaker's
// own investment role separately before adding them to "What Our Investors Say".
const investorSources = {
  'dave-kirkpatrick': 'https://sjfventures.com/sjf/',
  'chenoa-farnsworth': 'https://www.bluestartups.com/about/',
  'mary-lincoln-campbell': 'https://zli.umich.edu/people/mary-lincoln-campbell/',
  'peter-longo': 'https://ctinnovations.com/member/peter-longo/',
  'dan-burstein': 'https://mtvlp.com/2024/12/31/daniel-burstein/',
  'nicole-shimer': 'https://www.insightpartners.com/team/nicole-shimer/',
  'daniel-ellis': 'https://wellfound.com/p/danclayellis',
};

export function selectTestimonials(
  feed: TestimonialFeed,
  options: { placement: TestimonialPlacement; collection?: string; limit?: number },
): Testimonial[] {
  const items = publishedTestimonials(feed).filter(item =>
    item.allowedPlacements.includes(options.placement) &&
    (options.placement !== 'investors' || (
      Object.hasOwn(investorSources, item.personId) && !item.sampleProfile && item.contentType !== 'event-video'
    )) &&
    (!options.collection || item.sourcePageEventId === options.collection));
  return options.limit === undefined ? items : items.slice(0, Math.max(0, Math.floor(options.limit)));
}

export function normaliseSearch(value: string): string {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('en').trim();
}

export function testimonialSearchEntry(item: Testimonial, collections: TestimonialCollection[]): TestimonialSearchEntry {
  const collection = collections.find(source => source.id === item.sourcePageEventId);
  return {
    id: item.id,
    searchText: normaliseSearch([
      item.displayName, item.organisationAsPublished, item.text.body,
      ...item.themes.map(theme => themeLabels[theme]), collection?.label ?? '',
    ].join(' ')),
    audiences: item.audiences,
    themes: item.themes,
    collection: item.sourcePageEventId,
  };
}

/** Every selected dimension must match; search terms can occur in any order. */
export function matchesTestimonial(entry: TestimonialSearchEntry, filters: TestimonialFilters = {}): boolean {
  const terms = normaliseSearch(filters.query ?? '').split(/\s+/).filter(Boolean);
  return terms.every(term => entry.searchText.includes(term)) &&
    (!filters.audience || entry.audiences.includes(filters.audience)) &&
    (!filters.theme || entry.themes.includes(filters.theme)) &&
    (!filters.collection || entry.collection === filters.collection);
}
