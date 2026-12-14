export const navItems = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "art", label: "Art" },
  { id: "contact", label: "Contact" },
] as const;

export const OPEN_PALETTE_EVENT = "lh:open-palette";

export function openCommandPalette() {
  window.dispatchEvent(new Event(OPEN_PALETTE_EVENT));
}
