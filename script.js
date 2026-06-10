const header = document.querySelector("[data-header]");

function syncHeader() {
  if (!header) return;
  header.classList.toggle("is-solid", window.scrollY > 24);
}

syncHeader();
window.addEventListener("scroll", syncHeader, { passive: true });
