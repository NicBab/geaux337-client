const storageKey = "geaux337-accent";
const eventName = "geaux337-accent-change";
export const accents = ["geaux", "red", "gold", "teal"] as const;
export type Accent = (typeof accents)[number];
function validAccent(value: string | null): Accent {
  return accents.find((accent) => accent === value) ?? "geaux";
}
export function readAccent(): Accent {
  if (typeof window === "undefined") return "geaux";
  try {
    return validAccent(window.localStorage.getItem(storageKey));
  } catch {
    return validAccent(document.documentElement.dataset.accent ?? null);
  }
}
export function applyAccent(accent: Accent) {
  document.documentElement.dataset.accent = accent;
}
export function setAccent(accent: Accent) {
  applyAccent(accent);
  try {
    window.localStorage.setItem(storageKey, accent);
  } catch {
    /* device storage may be blocked */
  }
  window.dispatchEvent(new Event(eventName));
}
export function subscribeAccent(listener: () => void) {
  window.addEventListener(eventName, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(eventName, listener);
    window.removeEventListener("storage", listener);
  };
}
