import { matchesTestimonial, type TestimonialSearchEntry } from '../lib/testimonials';

function initialiseTestimonials(): void {
  document.querySelectorAll<HTMLElement>('[data-testimonials-directory]').forEach(directory => {
    if (directory.dataset.testimonialsReady === 'true') return;
    const form = directory.querySelector<HTMLFormElement>('[data-testimonials-controls]');
    const query = directory.querySelector<HTMLInputElement>('[data-testimonials-search]');
    const audience = directory.querySelector<HTMLSelectElement>('[data-testimonials-audience]');
    const theme = directory.querySelector<HTMLSelectElement>('[data-testimonials-theme]');
    const collection = directory.querySelector<HTMLSelectElement>('[data-testimonials-collection]');
    const count = directory.querySelector<HTMLElement>('[data-testimonials-count]');
    const empty = directory.querySelector<HTMLElement>('[data-testimonials-empty]');
    if (!form || !query || !audience || !theme || !collection || !count || !empty) return;

    const entries = Array.from(directory.querySelectorAll<HTMLElement>('[data-testimonials-item]')).map(element => ({
      element,
      entry: {
        id: element.dataset.testimonialsItem ?? '',
        searchText: element.dataset.testimonialsSearchText ?? '',
        audiences: (element.dataset.testimonialsAudiences ?? '').split(' ').filter(Boolean),
        themes: (element.dataset.testimonialsThemes ?? '').split(' ').filter(Boolean),
        collection: element.dataset.testimonialsSource ?? '',
      } satisfies TestimonialSearchEntry,
    }));

    const update = () => {
      const filters = { query: query.value, audience: audience.value, theme: theme.value, collection: collection.value };
      let visible = 0;
      entries.forEach(({ element, entry }) => {
        const match = matchesTestimonial(entry, filters);
        element.hidden = !match;
        if (!match) element.dispatchEvent(new CustomEvent('testimonial:visibilitychange', { bubbles: true, detail: { visible: false } }));
        if (match) visible += 1;
      });
      count.textContent = `Showing ${visible} of ${entries.length} ${entries.length === 1 ? 'story' : 'stories'}`;
      empty.hidden = visible !== 0;
    };

    // Only recognised publication collections can preselect the directory.
    const requestedCollection = new URLSearchParams(window.location.search).get('collection');
    if (requestedCollection && Array.from(collection.options).some(option => option.value === requestedCollection)) {
      collection.value = requestedCollection;
    }
    const syncCollectionToUrl = () => {
      const url = new URL(window.location.href);
      if (collection.value) url.searchParams.set('collection', collection.value);
      else url.searchParams.delete('collection');
      window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`);
    };
    form.addEventListener('submit', event => event.preventDefault());
    form.addEventListener('input', update);
    form.addEventListener('change', update);
    collection.addEventListener('change', syncCollectionToUrl);
    form.addEventListener('reset', event => {
      event.preventDefault();
      query.value = '';
      audience.value = '';
      theme.value = '';
      collection.value = '';
      syncCollectionToUrl();
      update();
    });
    directory.dataset.testimonialsReady = 'true';
    form.hidden = false;
    update();
  });
}

initialiseTestimonials();
document.addEventListener('astro:page-load', initialiseTestimonials);
