import assets from './verified-assets.json';
import additionalImages from './conference-gallery-additions.json';

function videoStill(id: string) {
  const image = additionalImages.find(item => item.id === id);
  if (!image) throw new Error(`Missing conference gallery image: ${id}`);
  return image;
}

// These are general youngStartup event scenes. The source does not establish
// the pictured edition or year, so the gallery makes no event-specific claim.
export const conferenceGalleryPhotos = [
  { id: 'networking-hall', ...assets.photos.hero, position: '54% 50%', alt: 'Attendees talking in a busy networking hall at a youngStartup event.' },
  videoStill('attendee-conversation'),
  { id: 'presentation', ...assets.photos.presenting, position: '25% 50%', alt: 'A speaker presenting to a seated audience at a youngStartup event.' },
  videoStill('audience-session'),
  { id: 'window-conversation', ...assets.photos.networking, position: '50% 50%', alt: 'Two attendees in conversation beside large windows at a youngStartup event.' },
  { id: 'small-group', ...assets.photos.conversation, position: '50% 50%', alt: 'A small group of attendees looking at a handheld device during a youngStartup event.' },
  { id: 'investor-panel', ...assets.photos.panel, position: '20% 50%', alt: 'Panelists speaking into microphones at a youngStartup event.' },
  videoStill('panel-discussion'),
  videoStill('networking-floor'),
];
