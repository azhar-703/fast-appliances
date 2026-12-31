// The phone's Back button closes a pop-up (or goes back one step in it) instead of leaving the page.
// While any pop-up is open there is one extra entry in the browser history for Back to use up.
type Popup = { back: () => boolean; close: () => void };
const open: Popup[] = [];
let extraEntry = false;
let ownBack = false;

// The browser's own pushState: the router must not treat this as a new page.
const push = () => {
  History.prototype.pushState.call(window.history, window.history.state, "");
  extraEntry = true;
};
const onPop = () => {
  if (ownBack) {
    ownBack = false;
    return;
  }
  if (!extraEntry) return;
  extraEntry = false;
  const top = open[open.length - 1];
  if (!top) return;
  if (top.back()) push();
  else top.close();
};

export function watchBack(popup: Popup) {
  if (open.length === 0) window.addEventListener("popstate", onPop);
  open.push(popup);
  if (!extraEntry) push();
  return () => {
    open.splice(open.indexOf(popup), 1);
    // Wait a moment: one pop-up may be closing because the next one is opening.
    setTimeout(() => {
      if (open.length > 0) return;
      if (extraEntry) {
        extraEntry = false;
        ownBack = true;
        window.history.back();
        setTimeout(() => {
          ownBack = false;
          if (open.length === 0) window.removeEventListener("popstate", onPop);
        }, 400);
      } else window.removeEventListener("popstate", onPop);
    }, 0);
  };
}
