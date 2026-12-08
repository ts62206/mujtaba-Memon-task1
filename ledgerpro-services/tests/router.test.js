/** @jest-environment jsdom */
const { createRouter, normalizePath } = require("../src/router");

describe("LedgerPro client-side router", () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <nav id="primary-nav"><a data-route href="/">Home</a><a data-route href="/services">Services</a></nav>
      <button class="menu-toggle" aria-expanded="true" aria-label="Close navigation"></button>
      <main><section id="home"></section><section id="services"></section><section id="approach"></section><section id="insights"></section><section id="contact"></section></main>`;
    window.history.replaceState({}, "", "/");
    document.querySelectorAll("section").forEach(section => { section.scrollIntoView = jest.fn(); });
  });
  test("normalizes trailing slashes", () => {
    expect(normalizePath("/services/")).toBe("/services");
  });
  test("navigates with History API and scrolls to the matching section", () => {
    const router = createRouter(window, document);
    router.navigate("/services");
    expect(window.location.pathname).toBe("/services");
    expect(document.getElementById("services").scrollIntoView).toHaveBeenCalled();
    expect(document.querySelector('a[href="/services"]').getAttribute("aria-current")).toBe("page");
  });
  test("unknown routes safely return home", () => {
    const router = createRouter(window, document);
    expect(router.navigate("/not-a-page")).toBe("home");
  });
});
