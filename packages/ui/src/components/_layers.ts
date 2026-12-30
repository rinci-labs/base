/**
 * React Aria leaves elements inside this attribute alone: its modals neither
 * hide them nor pull focus out of them, and pressing them is not "outside".
 * For overlays that are rendered into `body` without React Aria.
 */
export const TOP_LAYER = { "data-react-aria-top-layer": "true" } as const;

export const isInTopLayer = (target: EventTarget | null): boolean =>
  target instanceof Element &&
  target.closest("[data-react-aria-top-layer]") !== null;

const TABBABLE =
  'a[href], area[href], button, input, select, textarea, iframe, summary, audio[controls], video[controls], [contenteditable]:not([contenteditable="false"]), [tabindex]';

function isRendered(element: HTMLElement, root: Element): boolean {
  if (element.closest("[hidden], [inert]")) return false;
  if (getComputedStyle(element).visibility === "hidden") return false;
  for (
    let node: Element | null = element;
    node && node !== root;
    node = node.parentElement
  ) {
    if (getComputedStyle(node).display === "none") return false;
  }
  return true;
}

/** Tab visits only the checked radio of a group. */
const isSkippedRadio = (element: HTMLElement, root: Element): boolean =>
  element instanceof HTMLInputElement &&
  element.type === "radio" &&
  !element.checked &&
  element.name !== "" &&
  [...root.querySelectorAll<HTMLInputElement>("input[type=radio]")].some(
    (other) =>
      other.checked &&
      other.name === element.name &&
      other.form === element.form,
  );

/** What Tab stops at inside `root`, in document order. */
export function tabbables(root: Element): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>(TABBABLE)].filter(
    (element) =>
      element.tabIndex >= 0 &&
      !element.matches(':disabled, input[type="hidden"]') &&
      !isSkippedRadio(element, root) &&
      isRendered(element, root),
  );
}

/**
 * The first tab stop in `root` after `anchor`, outside `skip`. Popups are
 * portalled to the end of the document, so Tab continues from their trigger.
 */
export function tabbableAfter(
  anchor: Element,
  skip: Element | null,
  root: Element = document.body,
): HTMLElement | undefined {
  return tabbables(root).find(
    (node) =>
      !skip?.contains(node) &&
      anchor.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING,
  );
}

const openLayers: object[] = [];

/** Registers an open dialog or drawer; the returned function removes it. */
export function pushLayer(layer: object): () => void {
  openLayers.push(layer);
  return () => {
    const index = openLayers.indexOf(layer);
    if (index !== -1) openLayers.splice(index, 1);
  };
}

/** Escape and Tab belong to the layer that was opened last. */
export const isTopLayer = (layer: object): boolean =>
  openLayers.at(-1) === layer;
