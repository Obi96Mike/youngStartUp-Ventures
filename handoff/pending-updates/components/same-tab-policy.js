// Defensive runtime enhancement, to be used only after deleting the version-107
// build transform / global script that forced target="_blank".
// Also remove those targets in source markup, so the policy holds without JS.
export function enforceSameTab(root = document) {
  const normalize = element => {
    if (!(element instanceof Element)) return;
    const candidates = element.matches('a[href],area[href],base[target]')
      ? [element,...element.querySelectorAll('a[href],area[href],base[target]')]
      : [...element.querySelectorAll('a[href],area[href],base[target]')];
    for (const link of candidates) {
      if (link.matches('base')) {if (link.target !== '_self') link.target = '_self';}
      else if (link.hasAttribute('target') && link.target !== '_self') link.removeAttribute('target');
    }
  };
  normalize(root.documentElement ?? root);
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'attributes') normalize(record.target);
      else for (const node of record.addedNodes) normalize(node);
    }
  });
  observer.observe(root.documentElement ?? root, {subtree:true,childList:true,attributes:true,attributeFilter:['target','href']});
  return () => observer.disconnect();
}
