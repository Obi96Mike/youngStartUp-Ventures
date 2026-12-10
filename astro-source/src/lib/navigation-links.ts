import { decodeHTMLAttribute } from 'entities';
import { ELEMENT_NODE, parse, walkSync, type ElementNode, type Node as HTMLNode } from 'ultrahtml';

const rawTextElements = new Set(['script', 'style', 'textarea', 'title', 'xmp', 'iframe', 'noembed', 'plaintext']);
const newTabHintId = 'new-tab-description';

/** Page navigation opens separately; document controls and downloads stay native. */
export function opensNewTab(href: string, pageUrl: URL, download = false): boolean {
  const value = decodeHTMLAttribute(href).trim();
  if (download || !value || value.startsWith('#')) return false;
  let destination: URL;
  try { destination = new URL(value, pageUrl); }
  catch { return false; }
  if (!['http:', 'https:'].includes(destination.protocol)) return false;
  const sameDocument = destination.origin === pageUrl.origin
    && destination.pathname === pageUrl.pathname
    && destination.search === pageUrl.search;
  return !(sameDocument && destination.hash);
}

const escapeAttribute = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Change only real anchor opening tags, retaining all other HTML byte for byte.
 * This also covers imported article HTML without changing inline script hashes.
 */
export function setNavigationLinkTargets(html: string, pageUrl: URL): string {
  const edits: Array<{ start: number; end: number; value: string }> = [];
  const hasSharedHint = html.includes(`id="${newTabHintId}"`);
  walkSync(parse(html), node => {
    if (node.type !== ELEMENT_NODE || node.name.toLowerCase() !== 'a') return;
    for (let parent: HTMLNode | undefined = node.parent; parent; parent = parent.parent) {
      if (parent.type === ELEMENT_NODE && rawTextElements.has(parent.name.toLowerCase())) return;
    }
    const anchor = node as ElementNode;
    const rawAttributes = Object.fromEntries(Object.entries(anchor.attributes).map(([name, value]) => [name.toLowerCase(), value]));
    if (!opensNewTab(rawAttributes.href ?? '', pageUrl, Object.hasOwn(rawAttributes, 'download'))) return;
    const attributes = Object.fromEntries(Object.entries(rawAttributes).map(([name, value]) => [name, decodeHTMLAttribute(value)]));

    attributes.target = '_blank';
    const rel = new Set((attributes.rel ?? '').split(/\s+/).filter(value => value && value.toLowerCase() !== 'opener').map(value => value.toLowerCase()));
    rel.add('noopener');
    rel.add('noreferrer');
    attributes.rel = [...rel].join(' ');
    const alreadyAnnounced = /opens? in (?:a )?new (?:tab|window)/i.test(attributes['aria-label'] ?? '');
    if (!alreadyAnnounced && hasSharedHint) {
      const describedBy = new Set((attributes['aria-describedby'] ?? '').split(/\s+/).filter(Boolean));
      describedBy.add(newTabHintId);
      attributes['aria-describedby'] = [...describedBy].join(' ');
    } else if (!alreadyAnnounced && !hasSharedHint && !attributes.title) {
      attributes.title = 'Opens in a new tab';
    }
    const value = `<${anchor.name}${Object.entries(attributes).map(([name, attribute]) => ` ${name}="${escapeAttribute(attribute)}"`).join('')}>`;
    edits.push({ start: anchor.loc[0].start, end: anchor.loc[0].end, value });
  });
  let out = html;
  for (const edit of edits.sort((a, b) => b.start - a.start)) out = out.slice(0, edit.start) + edit.value + out.slice(edit.end);
  return out;
}
