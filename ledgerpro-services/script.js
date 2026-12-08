"use strict";
document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll(".filter-button");
  const cards = document.querySelectorAll(".service-card");
  const status = document.getElementById("filter-status");
  const menu = document.querySelector(".menu-toggle");
  const nav = document.getElementById("primary-nav");
  function filterServices(category) {
    let count = 0;
    cards.forEach(card => { const match = category === "all" || card.dataset.category === category; card.hidden = !match; if (match) count++; });
    buttons.forEach(button => { const active = button.dataset.filter === category; button.classList.toggle("active", active); button.setAttribute("aria-pressed", String(active)); });
    const name = category === "all" ? "all" : category.charAt(0).toUpperCase() + category.slice(1);
    status.textContent = "Showing " + (category === "all" ? "all" : name) + " " + count + " " + (count === 1 ? "service" : "services");
  }
  buttons.forEach(button => button.addEventListener("click", () => filterServices(button.dataset.filter)));
  if (menu && nav) menu.addEventListener("click", () => { const open = nav.classList.toggle("open"); menu.setAttribute("aria-expanded", String(open)); menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation"); });
  if (window.LedgerProTheme) window.LedgerProTheme.initTheme(window, document);
  if (window.LedgerProRouter) window.LedgerProRouter.createRouter(window, document);
});
