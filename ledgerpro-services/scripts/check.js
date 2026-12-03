const fs = require("node:fs");
const { spawnSync } = require("node:child_process");

const required = ["index.html", "styles.css", "script.js"];
const missing = required.filter((file) => !fs.existsSync(file));
if (missing.length) {
  console.error(`Missing required files: ${missing.join(", ")}`);
  process.exit(1);
}

const html = fs.readFileSync("index.html", "utf8");
const js = fs.readFileSync("script.js", "utf8");
const cardCount = (html.match(/class="service-card(?: featured-card)?"/g) || []).length;
if (cardCount !== 9) {
  console.error(`Expected 9 service cards, found ${cardCount}.`);
  process.exit(1);
}
const requiredMarkup = ['id="services-grid"', 'data-filter="tax"', 'data-filter="audit"', 'data-filter="consulting"'];
const missingMarkup = requiredMarkup.filter((snippet) => !html.includes(snippet));
if (missingMarkup.length) {
  console.error(`Missing required page markup: ${missingMarkup.join(", ")}`);
  process.exit(1);
}

const syntax = spawnSync(process.execPath, ["--check", "script.js"], { stdio: "inherit" });
if (syntax.status !== 0) process.exit(syntax.status || 1);

if (!js.includes("addEventListener") || !js.includes("card.hidden")) {
  console.error("Expected vanilla JavaScript filtering event handling was not found.");
  process.exit(1);
}
console.log("LedgerPro checks passed.");
