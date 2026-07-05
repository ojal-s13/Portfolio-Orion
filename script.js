/* ============================================
   SCRIPT.JS — loaded on every page
   1) scaleStage()   -> keeps the 1440x810 canvas ratio-perfect
   2) buildStars()   -> generates the twinkling starfield
   3) markActiveDot()-> highlights current page in the dot nav
   ============================================ */

function scaleStage() {
  const stage = document.querySelector(".stage");
  if (!stage) return;

  const stageW = 1440;
  const stageH = 810;

  const scale = Math.min(
    window.innerWidth / stageW,
    window.innerHeight / stageH
  );

  stage.style.transform = `scale(${scale})`;
}

function buildStars(count = 120) {
  const field = document.querySelector(".starfield");
  if (!field) return;

  // don't rebuild if already populated (e.g. called twice)
  if (field.dataset.built === "true") return;
  field.dataset.built = "true";

  for (let i = 0; i < count; i++) {
    const star = document.createElement("div");
    star.className = "star";

    const size = Math.random() * 2.5 + 1; // 1px - 3.5px
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 3}s`;

    field.appendChild(star);
  }
}

function markActiveDot() {
  const current = document.body.dataset.page;
  document.querySelectorAll(".dot-nav a").forEach((dot) => {
    if (dot.dataset.page === current) {
      dot.classList.add("active");
    }
  });
}

window.addEventListener("resize", scaleStage);

document.addEventListener("DOMContentLoaded", () => {
  scaleStage();
  markActiveDot();
});
