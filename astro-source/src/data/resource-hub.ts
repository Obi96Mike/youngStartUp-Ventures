import article from './nyvs26-innovators.json';

// The full publisher-owned article and its original images are hosted locally.
export const featuredResource = {
  title: article.title,
  description: 'Meet the 21 innovators who earned top ratings across seven presentation tracks, and discover the founders and technologies behind them.',
  href: `/resources/${article.slug}/`,
  publisher: article.publisher,
  image: { ...article.cover, srcSet: undefined },
};
