import * as React from "react";
import { usePreventScroll } from "react-aria";
import { OverlayTriggerStateContext } from "react-aria-components";
import { isTopLayer, pushLayer, tabbables, TOP_LAYER } from "./_layers.js";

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
function useFirstId() {
  const [ids, setIds] = React.useState<readonly string[]>([]);
  const register = React.useCallback((id: string) => {
    setIds((current) => [...current, id]);
    return () => setIds((current) => current.filter((other) => other !== id));
  }, []);
  return [ids[0], register] as const;
}

export interface ModalDialogState {
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerRef: React.RefObject<HTMLElement | null>;
  /** Ids of the rendered Title and Description, for aria-labelledby/-describedby. */
  titleId: string | undefined;
  descriptionId: string | undefined;
  registerTitleId: (id: string) => () => void;
  registerDescriptionId: (id: string) => () => void;
}

export interface ModalDialogRootProps {
  open?: boolean | undefined;
  defaultOpen?: boolean | undefined;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
}

/** Open state, trigger ref and Title/Description ids for a Dialog or Drawer root. */
export function useModalDialogState({
  open,
  defaultOpen = false,
  onOpenChange,
}: ModalDialogRootProps): ModalDialogState {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
  const triggerRef = React.useRef<HTMLElement | null>(null);
  const [titleId, registerTitleId] = useFirstId();
  const [descriptionId, registerDescriptionId] = useFirstId();
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (open === undefined) setInternalOpen(next);
      onOpenChange?.(next);
    },
    [open, onOpenChange],
  );
  return {
    open: open ?? internalOpen,
    setOpen,
    triggerRef,
    titleId,
    descriptionId,
    registerTitleId,
    registerDescriptionId,
  };
}

export function createModalDialogContext(name: string) {
  const Ctx = React.createContext<ModalDialogState | null>(null);
  function useCtx() {
    const ctx = React.useContext(Ctx);
    if (!ctx) throw new Error(`${name} parts must be used within ${name}`);
    return ctx;
  }
  /** Registers a Title/Description id with the dialog while it is mounted. */
  function useRegisteredId(
    ownId: string | undefined,
    kind: "title" | "description",
  ) {
    const ctx = React.useContext(Ctx);
    const generated = React.useId();
    const id = ownId ?? generated;
    const register =
      kind === "title" ? ctx?.registerTitleId : ctx?.registerDescriptionId;
    React.useEffect(() => register?.(id), [id, register]);
    return id;
  }
  return [Ctx, useCtx, useRegisteredId] as const;
}

function focusInitial(content: HTMLElement) {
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

/**
 * Mounting, the enter/exit state, scroll lock, Escape, the Tab trap and focus
 * handling for Dialog and Drawer content.
 */
export function useModalDialog({
  isOpen,
  contentRef,
  triggerRef,
  onEscape,
  reducedMotion,
  resolveExitMs,
}: {
  isOpen: boolean;
  contentRef: React.RefObject<HTMLElement | null>;
  triggerRef: React.RefObject<HTMLElement | null>;
  onEscape: () => void;
  reducedMotion: boolean;
  /** How long closed content stays mounted for its exit animation. */
  resolveExitMs: (reducedMotion: boolean) => number;
}): { isMounted: boolean; isVisible: boolean } {
  // Starts false so that nothing is portalled on the server.
  const [isMounted, setIsMounted] = React.useState(false);
  const [isVisible, setIsVisible] = React.useState(false);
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

  React.useEffect(() => {
    if (isOpen) {
      setIsMounted(true);
      let raf2: number | null = null;
      const raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => setIsVisible(true));
      });
      return () => {
        window.cancelAnimationFrame(raf1);
        if (raf2 !== null) window.cancelAnimationFrame(raf2);
      };
    }
    setIsVisible(false);
    if (!isMounted) return;
    const timeout = window.setTimeout(
      () => setIsMounted(false),
      resolveExitMs(reducedMotion),
    );
    return () => window.clearTimeout(timeout);
  }, [isOpen, isMounted, reducedMotion, resolveExitMs]);

  React.useEffect(() => {
    const content = contentRef.current;
    // Keep focus the user already moved inside, e.g. a field tapped before the
    // open animation settled.
    if (!isVisible || !content || content.contains(document.activeElement))
      return;
    focusInitial(content);
  }, [isVisible, contentRef]);

  return { isMounted, isVisible };
}
