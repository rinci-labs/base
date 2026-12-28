import * as React from "react";
import { usePreventScroll } from "react-aria";
import { OverlayTriggerStateContext } from "react-aria-components";
import { isTopLayer, pushLayer, tabbables, TOP_LAYER } from "./_layers.js";

/** False on the server and while hydrating, so both render the same markup. */
export function useIsHydrated(): boolean {
  return React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

let openSheets = 0;
const sheetListeners = new Set<() => void>();

function subscribeToSheets(listener: () => void) {
  sheetListeners.add(listener);
  return () => {
    sheetListeners.delete(listener);
  };
}

function changeOpenSheets(by: 1 | -1) {
  openSheets += by;
  for (const listener of sheetListeners) listener();
}

/** Tells dialogs that a React Aria modal, which makes the rest inert, is open. */
export function useReactAriaSheet(isOpen: boolean) {
  React.useEffect(() => {
    if (!isOpen) return;
    changeOpenSheets(1);
    return () => changeOpenSheets(-1);
  }, [isOpen]);
}

/**
 * The top layer attribute, only while a React Aria overlay is open below. With
 * the attribute always set, a press in the dialog would no longer count as
 * outside the menus and popovers opened from it, and they would stay open.
 */
export function useTopLayerProps(): typeof TOP_LAYER | undefined {
  const parentOverlay = React.useContext(OverlayTriggerStateContext);
  const isAboveSheet = React.useSyncExternalStore(
    subscribeToSheets,
    () => openSheets > 0,
    () => false,
  );
  return isAboveSheet || parentOverlay?.isOpen ? TOP_LAYER : undefined;
}

/** The first registered id, for a dialog that is named by one of its parts. */
export function useFirstId() {
  const [ids, setIds] = React.useState<readonly string[]>([]);
  const register = React.useCallback((id: string) => {
    setIds((current) => [...current, id]);
    return () => setIds((current) => current.filter((other) => other !== id));
  }, []);
  return [ids[0], register] as const;
}

export function focusInitial(content: HTMLElement) {
  const stops = tabbables(content);
  const target =
    stops.find((element) => element.matches("[autofocus]")) ?? stops[0];
  (target ?? content).focus();
}

function trapTab(event: KeyboardEvent, content: HTMLElement) {
  const active = document.activeElement ?? document.body;
  const isInside = content.contains(active);
  // Overlays opened from the dialog come after it in the body and handle Tab themselves.
  if (
    !isInside &&
    content.compareDocumentPosition(active) & Node.DOCUMENT_POSITION_FOLLOWING
  )
    return;

  const stops = tabbables(content);
  const first = stops[0];
  const last = stops.at(-1);
  const edge = event.shiftKey ? first : last;
  const ahead = event.shiftKey
    ? Node.DOCUMENT_POSITION_PRECEDING
    : Node.DOCUMENT_POSITION_FOLLOWING;
  if (isInside && edge && active.compareDocumentPosition(edge) & ahead) return;

  event.preventDefault();
  ((event.shiftKey ? last : first) ?? content).focus();
}

/** Scroll lock, Escape, the Tab trap and focus restore for Dialog and Drawer. */
export function useModalDialog({
  isOpen,
  isMounted,
  contentRef,
  triggerRef,
  onEscape,
}: {
  isOpen: boolean;
  /** True until the exit animation is over. */
  isMounted: boolean;
  contentRef: React.RefObject<HTMLElement | null>;
  triggerRef: React.RefObject<HTMLElement | null>;
  onEscape: () => void;
}) {
  usePreventScroll({ isDisabled: !isMounted });

  const onEscapeRef = React.useRef(onEscape);
  React.useEffect(() => {
    onEscapeRef.current = onEscape;
  }, [onEscape]);

  React.useEffect(() => {
    if (!isOpen) return;
    const removeLayer = pushLayer(contentRef);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.isComposing) return;
      if (!isTopLayer(contentRef)) return;
      if (event.key === "Escape") onEscapeRef.current();
      if (event.key === "Tab" && contentRef.current)
        trapTab(event, contentRef.current);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      removeLayer();
    };
  }, [isOpen, contentRef]);

  // Read before the content mounts, because an autoFocus field takes focus then.
  const openerRef = React.useRef<Element | null>(null);
  React.useEffect(() => {
    if (isOpen && !isMounted) openerRef.current = document.activeElement;
  }, [isOpen, isMounted]);

  React.useEffect(() => {
    if (!isMounted) return;
    return () => {
      const active = document.activeElement;
      if (active && active !== document.body) return;
      const target = [triggerRef.current, openerRef.current].find(
        (element) => element?.isConnected,
      );
      if (target instanceof HTMLElement) target.focus();
    };
  }, [isMounted, triggerRef]);
}
