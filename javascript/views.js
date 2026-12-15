/* ==========================================================================
   Student Forward — OSAP 2026
   Sticky hero behaviour:
     - Keep the top block (header + hero + buttons) fixed at the top.
     - "Explore the data"  -> scroll to Application Volume; button becomes
                              "Explore the Analysis".
     - "Explore the Analysis" -> scroll back to the top (initial view);
                              button becomes "Explore the data".
     - Scroll position also keeps the button label in sync.
   ========================================================================== */

(function () {
  'use strict';

  var root = document.documentElement;
  var sticky = document.getElementById('stickyTop');
  var toggle = document.getElementById('toggleView');
  var label = document.getElementById('toggleLabel');
  var icon = document.getElementById('toggleIcon');
  var volume = document.getElementById('application-volume');
  if (!sticky || !toggle || !label || !icon || !volume) return;

  var ICON_DOWN = '<path d="M8 3v10M4 9l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>';
  var ICON_UP = '<path d="M8 13V3M4 7l4-4 4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>';

  var mode = 'analysis';
  var spyLocked = false;
  var lockTimer = null;

  function setStickyHeight() {
    root.style.setProperty('--sticky-h', sticky.offsetHeight + 'px');
  }

  function setMode(next) {
    if (next === mode) return;
    mode = next;
    if (mode === 'data') {
      label.textContent = 'Explore the Analysis';
      icon.innerHTML = ICON_UP;
      toggle.setAttribute('href', '#top');
      toggle.setAttribute('aria-label', 'Explore the Analysis — back to top');
    } else {
      label.textContent = 'Explore the data';
      icon.innerHTML = ICON_DOWN;
      toggle.setAttribute('href', '#application-volume');
      toggle.setAttribute('aria-label', 'Explore the data — jump to Application Volume');
    }
  }

  function updateSpy() {
    var h = sticky.offsetHeight;
    var rect = volume.getBoundingClientRect();
    // The data section counts as "current" once the Volume card reaches the
    // area just below the sticky top block.
    if (rect.top <= h + 120) {
      setMode('data');
    } else {
      setMode('analysis');
    }
  }

  function lockSpy(ms) {
    spyLocked = true;
    clearTimeout(lockTimer);
    lockTimer = setTimeout(function () {
      spyLocked = false;
      updateSpy();
    }, ms);
  }

  function onScroll() {
    sticky.classList.toggle('is-stuck', window.scrollY > 4);
    if (!spyLocked) updateSpy();
  }

  toggle.addEventListener('click', function (e) {
    e.preventDefault();
    if (mode === 'data') {
      setMode('analysis');
      lockSpy(750);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setMode('data');
      lockSpy(750);
      var y = volume.getBoundingClientRect().top + window.scrollY - sticky.offsetHeight - 18;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  });

  window.addEventListener('scroll', onScroll, { passive: true });

  function refresh() {
    setStickyHeight();
    onScroll();
    if (!spyLocked) updateSpy();
  }

  window.addEventListener('resize', refresh);
  window.addEventListener('load', refresh);
  if (window.ResizeObserver) {
    new ResizeObserver(setStickyHeight).observe(sticky);
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(refresh);
  }

  setStickyHeight();
  onScroll();
})();











// Back to top button
// Select the single "back to top" button on the page
var backToTopButton = document.querySelector(".back-top");
// window.scrollY returns how many pixels the page has scrolled down from the top
// Show the button (display: flex keeps flex centering working) after scrolling past 300px
// Hide the button when close to the top of the page
window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    backToTopButton.style.display = "flex";
  } else {
    backToTopButton.style.display = "none";
  }
});


// Scroll smoothly to the very top of the page when the button is clicked
// behavior: "smooth" creates gradual animated scrolling instead of an instant jump
backToTopButton.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


//hamburger menu
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");


if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("active");
    const isOpen = navMenu.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });


  /* Close Menu After Clicking a Link */
  const navLinks = navMenu.querySelectorAll("a");
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      navMenu.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");


    });
   });
}

