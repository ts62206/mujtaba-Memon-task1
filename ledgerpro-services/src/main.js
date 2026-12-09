import "../script.js";

async function startLedgerPro() {
  await Promise.all([import("./router.js"), import("./theme.js")]);
  if (window.LedgerProGallery) window.LedgerProGallery.initGallery(document);
  if (window.LedgerProTheme) window.LedgerProTheme.initTheme(window, document);
  if (window.LedgerProRouter) window.LedgerProRouter.createRouter(window, document);
}
startLedgerPro().catch(error => console.error("LedgerPro could not initialise:", error));
