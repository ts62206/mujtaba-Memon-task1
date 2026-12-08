(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.LedgerProTheme = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const STORAGE_KEY = "ledgerpro-theme";
  function getPreferredTheme(storage, media) {
    const saved = storage && storage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
    return media && media.matches ? "dark" : "light";
  }
  function applyTheme(theme, documentRef) {
    const safeTheme = theme === "dark" ? "dark" : "light";
    documentRef.documentElement.dataset.theme = safeTheme;
    documentRef.documentElement.style.colorScheme = safeTheme;
    const toggle = documentRef.querySelector("[data-theme-toggle]");
    if (toggle) {
      toggle.setAttribute("aria-pressed", String(safeTheme === "dark"));
      toggle.setAttribute("aria-label", safeTheme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    }
    return safeTheme;
  }
  function initTheme(windowRef, documentRef) {
    const theme = getPreferredTheme(windowRef.localStorage, windowRef.matchMedia("(prefers-color-scheme: dark)"));
    applyTheme(theme, documentRef);
    const toggle = documentRef.querySelector("[data-theme-toggle]");
    if (toggle) toggle.addEventListener("click", function () {
      const next = documentRef.documentElement.dataset.theme === "dark" ? "light" : "dark";
      windowRef.localStorage.setItem(STORAGE_KEY, next);
      applyTheme(next, documentRef);
    });
    return theme;
  }
  return { STORAGE_KEY, getPreferredTheme, applyTheme, initTheme };
});
