(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.LedgerProRouter = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const ROUTES = {
    "/": "home",
    "/services": "services",
    "/about": "approach",
    "/insights": "insights",
    "/contact": "contact"
  };
  function normalizePath(path) {
    const segments = String(path || "/").split("/").filter(Boolean);
    return segments.length ? "/" + segments.join("/") : "/";
  }
  function createRouter(windowRef, documentRef) {
    function render(path) {
      const normalized = normalizePath(path);
      const targetId = ROUTES[normalized] || "home";
      const target = documentRef.getElementById(targetId);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      documentRef.querySelectorAll("[data-route]").forEach(function (link) {
        const active = normalizePath(new URL(link.href, windowRef.location.origin).pathname) === normalized;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      });
      const nav = documentRef.getElementById("primary-nav");
      const menu = documentRef.querySelector(".menu-toggle");
      if (nav) nav.classList.remove("open");
      if (menu) {
        menu.setAttribute("aria-expanded", "false");
        menu.setAttribute("aria-label", "Open navigation");
      }
      return targetId;
    }
    function navigate(path) {
      const normalized = normalizePath(path);
      if (!ROUTES[normalized]) return render("/");
      if (windowRef.location.pathname !== normalized) windowRef.history.pushState({}, "", normalized);
      return render(normalized);
    }
    function onClick(event) {
      const link = event.target.closest("a[data-route]");
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      navigate(new URL(link.href, windowRef.location.origin).pathname);
    }
    documentRef.addEventListener("click", onClick);
    windowRef.addEventListener("popstate", function () { render(windowRef.location.pathname); });
    render(windowRef.location.pathname);
    return { navigate, render, routes: ROUTES };
  }
  return { ROUTES, normalizePath, createRouter };
});
