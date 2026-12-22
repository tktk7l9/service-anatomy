/** Opens and closes the hamburger menu (markup: src/components/mobile-nav.tsx). */
export function initMobileNav(): void {
  const toggle = document.querySelector<HTMLButtonElement>(".mobile-nav-toggle");
  const panel = document.getElementById("mobile-nav-panel");
  if (!toggle || !panel) return;

  const setOpen = (open: boolean) => {
    panel.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
  };

  toggle.addEventListener("click", () => setOpen(panel.hidden !== false));
  // Going back restores this page as it was left: do not come back to an open menu.
  panel.addEventListener("click", (event) => {
    if ((event.target as Element).closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || panel.hidden) return;
    setOpen(false);
    // The focused link just disappeared, so hand focus back to the toggle.
    toggle.focus();
  });
}
