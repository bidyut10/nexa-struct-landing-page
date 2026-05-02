/**
 * Smooth-scroll to a section by id (with optional offset for fixed UI).
 */
export function scrollToSection(hashOrId, offsetPx = 0) {
  const id = String(hashOrId).replace(/^#/, "");
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - offsetPx;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
}
