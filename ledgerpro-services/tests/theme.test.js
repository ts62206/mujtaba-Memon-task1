/** @jest-environment jsdom */
const { getPreferredTheme, applyTheme, STORAGE_KEY } = require("../src/theme");

describe("LedgerPro theme utility", () => {
  beforeEach(() => {
    document.documentElement.innerHTML = "";
    localStorage.clear();
  });
  test("uses the saved theme when available", () => {
    localStorage.setItem(STORAGE_KEY, "dark");
    expect(getPreferredTheme(localStorage, { matches: false })).toBe("dark");
  });
  test("falls back to the system preference", () => {
    expect(getPreferredTheme(localStorage, { matches: true })).toBe("dark");
    expect(getPreferredTheme(localStorage, { matches: false })).toBe("light");
  });
  test("applies theme and updates the accessible toggle", () => {
    document.body.innerHTML = '<button data-theme-toggle></button>';
    expect(applyTheme("dark", document)).toBe("dark");
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(document.querySelector("[data-theme-toggle]").getAttribute("aria-pressed")).toBe("true");
  });
});
