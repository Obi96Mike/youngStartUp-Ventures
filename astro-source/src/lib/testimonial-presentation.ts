import { socialProviderLabels, type Testimonial, type TestimonialCollection } from './testimonials.ts';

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
    hasVideo: !!(youtube || native),
    transcript: native?.transcript ?? external?.transcript,
    fit: record.media.reelFit ?? 'cover',
    initials: name.split(/\s+/).slice(0, 2).map(part => part[0]).join(''),
  };
}
