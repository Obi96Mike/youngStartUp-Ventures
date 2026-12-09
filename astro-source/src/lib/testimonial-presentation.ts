import { socialProviderLabels, type Testimonial, type TestimonialCollection } from './testimonials.ts';

/** Matches the complete testimonial supplied by the user on 9 December 2026. */
export const TESTIMONIAL_CARD_CHARACTER_LIMIT = 380;

export function testimonialCardText(body: string) {
  const text = body.trim();
  const characters = Array.from(text);
  if (characters.length <= TESTIMONIAL_CARD_CHARACTER_LIMIT) return { body: text, shortened: false };
  const excerpt = characters.slice(0, TESTIMONIAL_CARD_CHARACTER_LIMIT - 1).join('');
  const wordEnd = excerpt.lastIndexOf(' ');
  return { body: `${(wordEnd > 0 ? excerpt.slice(0, wordEnd) : excerpt).trimEnd()}…`, shortened: true };
}

/** Editorial titles stay separate from the source's actual quotation. */
export function testimonialPresentation(record: Testimonial, source: TestimonialCollection) {
  const external = record.media.external;
  const youtube = external?.kind === 'youtube' ? external : null;
  const social = external?.kind === 'social' ? external : null;
  const native = record.media.video;
  const sample = record.sampleProfile;
  const name = sample?.name ?? record.displayName;
  const company = sample?.company ?? record.organisationAsPublished;
  const role = sample?.role ?? record.roleAsPublished;
  const sourceUrl = youtube ? `https://www.youtube.com/watch?v=${youtube.videoId}` : social?.url ?? source.url;
  const provider = youtube ? 'YouTube' : social ? socialProviderLabels[social.provider] : native ? 'Video' : 'Community';
  const poster = youtube?.poster ?? social?.previewImage ?? native?.poster ?? record.media.portrait?.src;
  const hook = record.hook ?? (record.text.body.length <= 96 ? record.text.body : `${record.text.body.slice(0, 91).trimEnd()}…`);
  return { youtube, social, native, sample, name, company, role, sourceUrl, provider, poster, hook,
    cardText: testimonialCardText(record.text.body),
    hasVideo: !!(youtube || native),
    transcript: native?.transcript ?? external?.transcript,
    fit: record.media.reelFit ?? 'cover',
    initials: name.split(/\s+/).slice(0, 2).map(part => part[0]).join(''),
  };
}
