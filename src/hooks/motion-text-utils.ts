export interface SplitRecord {
  el: HTMLElement;
  originalHtml: string;
  words: HTMLSpanElement[];
}

/**
 * Clean, reversible word splitter for scroll-lit paragraphs and word reveals.
 * Preserves whitespace and restores exact original markup on cleanup so React
 * StrictMode double-mounts and HMR never duplicate spans.
 */
export function splitElementWords(
  el: HTMLElement,
  willChange = "opacity, transform"
): SplitRecord {
  const originalHtml = el.innerHTML;
  const text = el.textContent ?? "";
  const tokens = text.split(/(\s+)/);
  const frag = document.createDocumentFragment();
  const words: HTMLSpanElement[] = [];

  for (const token of tokens) {
    if (!token) continue;
    if (/^\s+$/.test(token)) {
      frag.appendChild(document.createTextNode(token));
    } else {
      const span = document.createElement("span");
      span.textContent = token;
      span.style.display = "inline-block";
      span.style.willChange = willChange;
      span.setAttribute("data-tf-word", "true");
      frag.appendChild(span);
      words.push(span);
    }
  }

  el.textContent = "";
  el.appendChild(frag);
  return { el, originalHtml, words };
}

export function restoreSplits(records: SplitRecord[]) {
  for (const rec of records) {
    rec.el.innerHTML = rec.originalHtml;
  }
  records.length = 0;
}
