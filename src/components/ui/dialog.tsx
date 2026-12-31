import * as React from "react";
import { watchBack } from "./popup-back";

type DialogContextValue = { open: boolean; onOpenChange?: (open: boolean) => void; titleId?: string; opener?: React.RefObject<HTMLElement | null> };
const DialogContext = React.createContext<DialogContextValue>({ open: false });

export function Dialog({
  open,
  onOpenChange,
  onBack,
  children,
}: {
  open: boolean;
  onOpenChange?: (open: boolean) => void;
  // Called when the phone's Back button is pressed. Return true if it was used, for example to go back a step.
  onBack?: () => boolean;
  children: React.ReactNode;
}) {
  const titleId = React.useId();
  // What was pressed to open the pop-up, noted before anything inside takes the keyboard.
  const opener = React.useRef<HTMLElement | null>(null);
  const wasOpen = React.useRef(false);
  if (open && !wasOpen.current && typeof document !== "undefined") opener.current = document.activeElement as HTMLElement | null;
  wasOpen.current = open;
  // The latest handler, so typing in a form inside the pop-up doesn't restart the effect below.
  const change = React.useRef(onOpenChange);
  const goBack = React.useRef(onBack);
  React.useEffect(() => {
    change.current = onOpenChange;
    goBack.current = onBack;
  });
  React.useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") change.current?.(false);
    };
    window.addEventListener("keydown", onKey);
    const stopWatching = watchBack({ back: () => goBack.current?.() ?? false, close: () => change.current?.(false) });
    return () => {
      stopWatching();
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return <DialogContext.Provider value={{ open, onOpenChange, titleId, opener }}>{children}</DialogContext.Provider>;
}

export function DialogContent({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { open, onOpenChange, titleId, opener } = React.useContext(DialogContext);
  const box = React.useRef<HTMLDivElement>(null);
  // Move the keyboard into the pop-up when it opens, and back to where it was when it closes.
  React.useEffect(() => {
    if (!open) return;
    if (!box.current?.contains(document.activeElement)) box.current?.focus({ preventScroll: true });
    return () => {
      if (opener?.current?.isConnected) opener.current.focus({ preventScroll: true });
    };
  }, [open, opener]);
  // Tab goes round inside the pop-up instead of into the page behind it.
  const keepInside = (event: React.KeyboardEvent) => {
    if (event.key !== "Tab" || !box.current) return;
    const items = [...box.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])")].filter((el) => el.offsetParent !== null);
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    const at = document.activeElement;
    if (event.shiftKey && (at === first || at === box.current)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && at === last) {
      event.preventDefault();
      first.focus();
    }
  };
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
      role="presentation"
    >
      {/* A tap outside does not close it: people lost a half-filled booking that way. */}
      <div
        ref={box}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onKeyDown={keepInside}
        className={`relative w-full overflow-hidden rounded-xl border border-border bg-background p-6 text-foreground shadow-2xl outline-none ${className}`}
      >
        <button
          type="button"
          aria-label="Close dialog"
          onClick={() => onOpenChange?.(false)}
          className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-border bg-background/80 text-lg text-muted-foreground hover:bg-muted"
        >
          ×
        </button>
        {children}
      </div>
    </div>
  );
}

export function DialogHeader({ children }: { children: React.ReactNode }) {
  return <div className="text-left">{children}</div>;
}

export function DialogTitle({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { titleId } = React.useContext(DialogContext);
  return <h2 id={titleId} className={className}>{children}</h2>;
}

export function DialogDescription({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <p className={className}>{children}</p>;
}
