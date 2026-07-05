OJAL'S UNIVERSE — README
=========================

WHAT'S IN HERE
--------------
index.html + style.css       Home (hero, typewriter, "Explore" CTA)
planet1.html + planet1.css   About Me
planet2.html + planet2.css   Education (timeline)
asteroids.html + asteroids.css   Skills (asteroid belt)
satellite.html + satellite.css   Experience (project cards)
spaceship.html + spaceship.css   Contact (form)

base.css       Shared across ALL pages: the scaling engine, starfield,
               dot-nav, arrows, buttons, mobile fallback. Load this
               BEFORE each page's own CSS file.
script.js      Scales the 1440x810 stage to fit any screen, builds the
               starfield, highlights the active nav dot.
typewriter.js  Reusable typewriter effect (used on index.html).
transition.js  Fades to black between screens on nav clicks.

HOW THE RATIO PROBLEM IS FIXED
-------------------------------
Every page has one <div class="stage"> sized exactly 1440x810px —
matching your Canva slide size. All images/text inside it are
positioned with plain px values, same as their position on the slide.
script.js measures the browser window on load and on resize, and
applies ONE transform: scale(...) to the whole stage so it always
fits perfectly, centered, at the correct ratio. You never resize
individual elements — the whole "photo" just scales up or down.
This is why things were misaligned before: elements were probably
positioned with mismatched units (px mixed with %, or vw) against the
raw window instead of a locked canvas.

REPLACING THE PLACEHOLDER IMAGES
----------------------------------
I generated simple placeholder shapes in /Assets so the site runs
immediately. Swap them for your real Canva exports using these EXACT
filenames (or change the <img src="..."> paths in the HTML to match
your own filenames):

  Assets/planet-home.png       — planet on the home screen
  Assets/astronaut.png         — floating astronaut, home screen
  Assets/planet-about.png      — planet on About Me screen
  Assets/astronaut-sit.png     — astronaut sitting, About Me screen
  Assets/planet-education.png  — planet on Education screen
  Assets/asteroid.png          — single asteroid (reused 6x for skills)
  Assets/satellite.png         — satellite, Experience screen
  Assets/spaceship.png         — rocket/spaceship, Contact screen

Export each from Canva as a transparent PNG (Download > PNG > check
"Transparent background") so it sits cleanly over the starfield.

CONTENT TO FILL IN
-------------------
Search each HTML file for placeholder copy (bio text, timeline
schools, skill names, project cards) and replace with your real
content from the PPT.

RUNNING IT
----------
Just open index.html in a browser, or better, use VS Code's
"Live Server" extension (right-click index.html > "Open with Live
Server") so navigation between pages works smoothly.

ADDING A NEW SKILL/PROJECT/EDUCATION ENTRY
--------------------------------------------
Copy an existing .asteroid / .exp-card / .timeline-node block in the
HTML and adjust the text and the --x/--y or `left` values so it
doesn't overlap its neighbors.
