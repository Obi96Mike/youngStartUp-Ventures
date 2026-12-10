interface BenefitPanel {
  details: HTMLDetailsElement;
  summary: HTMLElement;
  panel: HTMLElement;
  content: HTMLElement;
  arrow: HTMLElement | null;
  expanded: boolean;
  animation: Animation | null;
  arrowAnimation: Animation | null;
}

const benefitAccordionCleanups = new Map<HTMLElement, () => void>();

function initialiseBenefitAccordions(): void {
  document.querySelectorAll<HTMLElement>('[data-benefit-accordion]').forEach(root => {
    if (benefitAccordionCleanups.has(root)) return;
    const entries: BenefitPanel[] = [];
    root.querySelectorAll<HTMLDetailsElement>('[data-benefit-item]').forEach(details => {
      const summary = details.querySelector<HTMLElement>('summary');
      const panel = details.querySelector<HTMLElement>('[data-benefit-panel]');
      const content = details.querySelector<HTMLElement>('[data-benefit-content]');
      if (!summary || !panel || !content) return;
      entries.push({ details, summary, panel, content,
        arrow: details.querySelector<HTMLElement>('[data-benefit-arrow]'),
        expanded: details.open, animation: null, arrowAnimation: null });
    });
    if (!entries.length) return;

    const listeners = new AbortController();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active)');

    const finish = (entry: BenefitPanel): void => {
      entry.animation?.cancel();
      entry.arrowAnimation?.cancel();
      entry.animation = null;
      entry.arrowAnimation = null;
      entry.details.open = entry.expanded;
      entry.details.dataset.valueOpen = String(entry.expanded);
      entry.panel.style.removeProperty('height');
    };

    const setExpanded = (entry: BenefitPanel, expanded: boolean): void => {
      const wasOpen = entry.details.open;
      const startHeight = wasOpen ? entry.panel.getBoundingClientRect().height : 0;
      const arrowStyle = entry.arrow && wasOpen ? getComputedStyle(entry.arrow) : null;
      const arrowOpacity = arrowStyle?.opacity ?? '0';
      const arrowTransform = arrowStyle?.transform ?? 'translate(-6px, 6px)';
      entry.animation?.cancel();
      entry.arrowAnimation?.cancel();
      entry.animation = null;
      entry.arrowAnimation = null;
      entry.expanded = expanded;
      entry.details.dataset.valueOpen = String(expanded);

      // Keep focus outside content that is being hidden, including native toggles.
      if (!expanded && entry.panel.contains(document.activeElement)) entry.summary.focus({ preventScroll: true });
      if (!wasOpen && !expanded) { finish(entry); return; }
      entry.details.open = true;
      const endHeight = expanded ? entry.content.getBoundingClientRect().height : 0;
      if (reducedMotion.matches || typeof entry.panel.animate !== 'function' || Math.abs(startHeight - endHeight) < 1) {
        finish(entry);
        return;
      }

      // Only the inner content is clipped. The floating summary control stays visible.
      entry.panel.style.height = `${startHeight}px`;
      const animation = entry.panel.animate([
        { height: `${startHeight}px` }, { height: `${endHeight}px` },
      ], { duration: 350, easing: 'cubic-bezier(.22, .68, .2, 1)', fill: 'both' });
      entry.animation = animation;
      animation.onfinish = () => { if (entry.animation === animation) finish(entry); };

      if (entry.arrow) {
        const arrowAnimation = entry.arrow.animate([
          { opacity: arrowOpacity, transform: arrowTransform },
          { opacity: expanded ? '1' : '0', transform: expanded ? 'translate(0, 0)' : 'translate(-6px, 6px)' },
        ], { duration: expanded ? 240 : 150, delay: expanded ? 70 : 0, easing: 'ease-out', fill: 'both' });
        entry.arrowAnimation = arrowAnimation;
      }
    };

    const openOnly = (entry: BenefitPanel): void => {
      entries.forEach(other => { if (other !== entry && (other.expanded || other.details.open)) setExpanded(other, false); });
      setExpanded(entry, true);
    };

    let initialOpen: BenefitPanel | undefined;
    entries.forEach(entry => {
      if (entry.expanded && !initialOpen) initialOpen = entry;
      else if (entry.expanded) { entry.expanded = false; finish(entry); }
      entry.details.dataset.valueOpen = String(entry.expanded);
      entry.summary.addEventListener('click', event => {
        event.preventDefault();
        entry.summary.focus({ preventScroll: true });
        if (entry.expanded) setExpanded(entry, false);
        else openOnly(entry);
      }, { signal: listeners.signal });
      // Preserve native/assistive toggles that do not arrive through a click event.
      entry.details.addEventListener('toggle', () => {
        if (entry.animation || entry.details.open === entry.expanded) return;
        if (entry.details.open) openOnly(entry);
        else { entry.expanded = false; finish(entry); }
      }, { signal: listeners.signal });
    });

    const resizeObserver = typeof ResizeObserver === 'function' ? new ResizeObserver(() => {
      entries.forEach(entry => { if (entry.animation && entry.expanded) setExpanded(entry, true); });
    }) : null;
    entries.forEach(entry => resizeObserver?.observe(entry.content));
    const onMotionChange = (): void => { if (reducedMotion.matches) entries.forEach(finish); };
    reducedMotion.addEventListener('change', onMotionChange, { signal: listeners.signal });
    root.dataset.benefitAccordionReady = '';

    benefitAccordionCleanups.set(root, () => {
      listeners.abort();
      resizeObserver?.disconnect();
      entries.forEach(entry => { finish(entry); delete entry.details.dataset.valueOpen; });
      delete root.dataset.benefitAccordionReady;
    });
  });
}

initialiseBenefitAccordions();
document.addEventListener('astro:page-load', initialiseBenefitAccordions);
document.addEventListener('astro:before-swap', () => {
  benefitAccordionCleanups.forEach(cleanup => cleanup());
  benefitAccordionCleanups.clear();
});
