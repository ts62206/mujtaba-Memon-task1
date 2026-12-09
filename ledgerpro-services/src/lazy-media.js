// Observer for future off-screen media using data-src/data-srcset.
// No raster media currently exists in the page, so no elements are observed yet.
export function initLazyMedia(root = document) {
  const media = root.querySelectorAll("[data-src], [data-srcset]");
  if (!("IntersectionObserver" in window)) { media.forEach(loadMedia); return; }
  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      loadMedia(entry.target);
      activeObserver.unobserve(entry.target);
    });
  }, { rootMargin: "160px 0px" });
  media.forEach(element => observer.observe(element));
}
function loadMedia(element) {
  if (element.dataset.src) element.src = element.dataset.src;
  if (element.dataset.srcset) element.srcset = element.dataset.srcset;
  element.removeAttribute("data-src");
  element.removeAttribute("data-srcset");
}
