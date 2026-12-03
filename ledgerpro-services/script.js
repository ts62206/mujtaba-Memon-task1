// Service category filtering and responsive navigation.
"use strict";

const filterButtons = document.querySelectorAll(".filter-button");
const serviceCards = document.querySelectorAll(".service-card");
const filterStatus = document.getElementById("filter-status");
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.getElementById("primary-nav");

function filterServices(category) {
  let visibleCount = 0;

  serviceCards.forEach((card) => {
    const matches = category === "all" || card.dataset.category === category;
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  });

  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === category;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  const categoryName = category === "all"
    ? "all"
    : category.charAt(0).toUpperCase() + category.slice(1);
  filterStatus.textContent = `Showing ${category === "all" ? "all" : categoryName} ${visibleCount} ${visibleCount === 1 ? "service" : "services"}`;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => filterServices(button.dataset.filter));
});

menuToggle.addEventListener("click", () => {
  const isOpen = primaryNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    primaryNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});
