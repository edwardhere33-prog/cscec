const topbar = document.querySelector(".topbar");

function syncTopbar() {
  topbar.classList.toggle("scrolled", window.scrollY > 24);
}

syncTopbar();
window.addEventListener("scroll", syncTopbar, { passive: true });
