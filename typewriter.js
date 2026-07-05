/* ============================================
   TYPEWRITER.JS — used on index.html only
   Usage in HTML:
   <span id="typewriter"></span>
   <script>
     startTypewriter("typewriter", ["Web Developer.", "UI Designer.", "Explorer."]);
   </script>
   ============================================ */

function startTypewriter(elementId, phrases, options = {}) {
  const el = document.getElementById(elementId);
  if (!el) return;

  const typeSpeed = options.typeSpeed || 80;
  const deleteSpeed = options.deleteSpeed || 40;
  const pauseAfterType = options.pauseAfterType || 1400;
  const pauseAfterDelete = options.pauseAfterDelete || 400;

  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const currentPhrase = phrases[phraseIndex];

    if (!deleting) {
      charIndex++;
      el.textContent = currentPhrase.slice(0, charIndex);

      if (charIndex === currentPhrase.length) {
        deleting = true;
        setTimeout(tick, pauseAfterType);
        return;
      }
    } else {
      charIndex--;
      el.textContent = currentPhrase.slice(0, charIndex);

      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(tick, pauseAfterDelete);
        return;
      }
    }

    setTimeout(tick, deleting ? deleteSpeed : typeSpeed);
  }

  tick();
}
