# Navigation links

Updated December 10, 2026 at the user's request: links to another page open in a new browser tab.

`src/middleware.ts` applies `src/lib/navigation-links.ts` to rendered HTML. This covers the shared navigation/footer, partner logos, ticket and application destinations, and the imported blog article HTML. The built Astro export receives the same rendered link attributes, so the published review site and local application agree without depending on client-side JavaScript.

HTTP and HTTPS page links receive `target="_blank"` and `rel="noopener noreferrer"`. Existing relationship tokens, accessible names and descriptions are preserved. A shared hidden description announces the new-tab behavior without adding visual labels. Only anchor opening tags are changed; inline scripts, styles, textareas, form elements and their content are preserved.

Same-document fragment links, skip links, category tabs, form-error focus links, email links and explicit downloads retain native behavior. Both event calendar links explicitly declare `download`. Form buttons and modal controls are unaffected. Checkout links and any future testimonial anchor trigger respect their `_blank` target instead of intercepting the navigation; current testimonial player buttons retain their dialog behavior. The independent no-JavaScript receipt links also declare the new-tab attributes.

The parser and entity decoder were already installed dependencies of Astro. Their existing locked versions are now declared directly because this application imports them.

Focused verification covers internal/external destinations, relative fragment resolution, encoded query strings, existing relationship tokens, accessible descriptions, repeated rendering, raw-text preservation and form controls. Browser review confirmed the Resources navigation link opens a separate tab while the original Contact page stays open; the Skip to content link keeps the current tab and focuses the main content.
