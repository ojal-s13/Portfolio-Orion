/* ============================================
   TRANSITION.JS — loaded on every page
   Intercepts clicks on internal nav links (dot-nav, arrows, buttons
   with class "btn-nav") and fades to black before navigating,
   so screen-to-screen feels like one continuous journey.
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {
  const overlay = document.createElement("div");
  overlay.className = "fade-overlay";
  document.body.appendChild(overlay);

  // fade IN on arrival
  requestAnimationFrame(() => {
    overlay.classList.add("active");
    requestAnimationFrame(() => overlay.classList.remove("active"));
  });

  const navLinks = document.querySelectorAll(
    ".dot-nav a, .screen-arrow, .btn-nav"
  );

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#")) return;

      e.preventDefault();
      overlay.classList.add("active");
      setTimeout(() => {
        window.location.href = href;
      }, 380);
    });
  });
});
