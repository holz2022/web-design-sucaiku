/**
 * Vanilla JS Micro-Interaction & Scroll Motion Utilities
 * Inspired by motion-primitives, react-bits, and nolimits4web/atropos.
 * Zero dependencies; honors prefers-reduced-motion.
 */

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * 1. Cursor Spotlight Card Tracker
 * Markup: <div class="spotlight-card" data-spotlight> ... </div>
 * CSS reads --spot-x and --spot-y (px) + --spot-opacity (0|1).
 */
export function initSpotlightCards(selector = '[data-spotlight]') {
  document.querySelectorAll(selector).forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
      card.style.setProperty('--spot-opacity', '1');
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--spot-opacity', '0');
    });
  });
}

/**
 * 2. 3D Parallax Tilt Card (Atropos / Motion-Primitives style)
 * Markup: <div data-tilt data-tilt-max="10"> ... </div>
 */
export function initTiltCards(selector = '[data-tilt]') {
  if (prefersReducedMotion()) return;
  document.querySelectorAll(selector).forEach((el) => {
    const max = Number(el.dataset.tiltMax || 10);
    el.style.transformStyle = 'preserve-3d';
    el.style.willChange = 'transform';

    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      const rx = (-py * max * 2).toFixed(2);
      const ry = (px * max * 2).toFixed(2);
      el.style.transition = 'transform 80ms linear';
      el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(4px)`;
    });

    el.addEventListener('pointerleave', () => {
      el.style.transition = 'transform 450ms cubic-bezier(0.23, 1, 0.32, 1)';
      el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    });
  });
}

/**
 * 3. Magnetic Button / CTA Pull
 * Markup: <a data-magnetic data-magnetic-strength="0.35"> ... </a>
 */
export function initMagneticElements(selector = '[data-magnetic]') {
  if (prefersReducedMotion()) return;
  document.querySelectorAll(selector).forEach((el) => {
    const strength = Number(el.dataset.magneticStrength || 0.35);
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * strength;
      const dy = (e.clientY - (r.top + r.height / 2)) * strength;
      el.style.transition = 'transform 120ms cubic-bezier(0.25, 0.46, 0.45, 0.94)';
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transition = 'transform 500ms cubic-bezier(0.23, 1, 0.32, 1)';
      el.style.transform = 'translate3d(0, 0, 0)';
    });
  });
}

/**
 * 4. Scroll Reveal Observer (InView)
 * Markup: <section data-reveal> ... </section>
 * Adds .is-visible once intersecting.
 */
export function initScrollReveal(selector = '[data-reveal]', threshold = 0.12) {
  const nodes = document.querySelectorAll(selector);
  if (!nodes.length) return;
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    nodes.forEach((n) => n.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold, rootMargin: '0px 0px -40px 0px' }
  );
  nodes.forEach((n) => io.observe(n));
}

/**
 * 5. Scroll Progress Bar (--scroll-progress 0..1 on target element)
 * Markup: <div class="progress-bar" data-scroll-progress></div>
 */
export function initScrollProgress(selector = '[data-scroll-progress]') {
  const bar = document.querySelector(selector);
  if (!bar) return;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.transform = `scaleX(${p.toFixed(4)})`;
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}
