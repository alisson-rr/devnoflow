export function homeGo(id, card) {
  const section = document.getElementById("dnf-" + id);
  const reduced = document.getElementById("dnf-home").dataset.reducedMotion === "true";
  const focus = card || section.querySelector("button:not(dialog button), a[href]");
  focus?.focus({ preventScroll: true });
  (card || section).scrollIntoView({
    block: card ? "center" : "start",
    behavior: card || reduced ? "instant" : "smooth",
  });
}
