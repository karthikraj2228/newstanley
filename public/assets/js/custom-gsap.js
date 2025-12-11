// public/assets/js/custom-gsap.js
// Wrap existing logic in a function so React can call it after mount (optional).
window.initCustomGSAP = function initCustomGSAP() {
  try {
    // Example of selectors your script may use
    const sideOverlay = document.querySelector('.side-overlay');
    const mobileMenu = document.querySelector('.mobile-menu');
    const closeBtn = document.querySelector('.close-button');
    const toggleBtn = document.querySelector('.toggle-mobileMenu');

    // Only run GSAP tweens where targets exist
    if (mobileMenu) {
      // Example: initial GSAP setup (guard each target use)
      if (typeof gsap !== 'undefined') {
        // Wrap each gsap call with existence checks
        // e.g. gsap.to(mobileMenu, { x: 0, duration: 0.4 }) -- only if mobileMenu exists
      }
    }

    // Safe event listeners
    if (toggleBtn && mobileMenu) {
      toggleBtn.addEventListener('click', function () {
        // show mobileMenu — guard inside handler too if necessary
        mobileMenu.classList.remove('tw--translate-x-full');
        if (sideOverlay) sideOverlay.style.display = 'block';
      });
    }

    if (closeBtn && mobileMenu) {
      closeBtn.addEventListener('click', function () {
        mobileMenu.classList.add('tw--translate-x-full');
        if (sideOverlay) sideOverlay.style.display = 'none';
      });
    }

    if (sideOverlay) {
      sideOverlay.addEventListener('click', function () {
        if (mobileMenu) mobileMenu.classList.add('tw--translate-x-full');
        sideOverlay.style.display = 'none';
      });
    }

    // Any other DOM-dependent code must be guarded similarly
  } catch (e) {
    // Prevent script crash — log for debugging
    // eslint-disable-next-line no-console
    console.warn('initCustomGSAP error:', e);
  }
};

// Optionally auto-run on load (but prefer calling from React)
window.addEventListener('load', function () {
  if (window.initCustomGSAP) {
    window.initCustomGSAP();
  }
});
