/**
 * Creative UI Graphics, Kinetic Typography, Particle Field & Interaction Blocks
 * Inspired by boringdesigners/boring-avatars, rough-stuff/rough-notation,
 * lukePeavey/SplitType, number-flow, and tsparticles.
 * Zero external dependencies; strictly honors prefers-reduced-motion.
 */

const isReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash + str.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

function getDigit(num, n) {
  return Math.floor((num / Math.pow(10, n)) % 10);
}

/**
 * 1. Deterministic Bauhaus Geometric Vector Artwork / Avatar (boring-avatars style)
 * Returns clean inline SVG markup string suitable for cards, hero covers, and avatars.
 */
export function renderBauhausArtSVG(
  seed = 'atelier',
  colors = ['#0f172a', '#e61919', '#eab308', '#f8fafc'],
  size = 160,
  square = false
) {
  const h = hashString(seed);
  const pick = (offset) => colors[(h + offset) % colors.length];
  const rx = square ? 0 : size;
  const cx = 20 + (getDigit(h, 1) * 4);
  const cy = 20 + (getDigit(h, 2) * 4);
  const rot = (getDigit(h, 3) * 36) % 360;
  const id = `bh_${h}`;

  return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${seed}">
    <mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="80" height="80">
      <rect width="80" height="80" rx="${rx}" fill="#fff"/>
    </mask>
    <g mask="url(#${id})">
      <rect width="80" height="80" fill="${pick(0)}"/>
      <rect x="${cx - 30}" y="${cy - 10}" width="80" height="${h % 2 === 0 ? 80 : 14}" fill="${pick(1)}" transform="rotate(${rot} 40 40)"/>
      <circle cx="40" cy="40" r="18" fill="${pick(2)}" transform="translate(${(getDigit(h, 0) - 5) * 3} ${(getDigit(h, 4) - 5) * 3})"/>
      <line x1="0" y1="40" x2="80" y2="40" stroke="${pick(3)}" stroke-width="2.5" transform="rotate(${(rot + 90) % 360} 40 40)"/>
    </g>
  </svg>`;
}

/**
 * 2. Deterministic Organic Blurred Gradient Artwork (boring-avatars Marble style)
 */
export function renderMarbleArtSVG(
  seed = 'marble',
  colors = ['#0f241d', '#d4af37', '#2dd4bf', '#eae6da'],
  size = 160,
  square = true
) {
  const h = hashString(seed);
  const pick = (offset) => colors[(h + offset) % colors.length];
  const rx = square ? 12 : size;
  const rot1 = (getDigit(h, 0) * 37) % 360;
  const rot2 = (getDigit(h, 1) * 53) % 360;
  const id = `mb_${h}_${Math.floor(Math.random() * 9999)}`;

  return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${seed}">
    <defs>
      <filter id="f_${id}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
        <feGaussianBlur stdDeviation="6.5"/>
      </filter>
    </defs>
    <mask id="m_${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="80" height="80">
      <rect width="80" height="80" rx="${rx}" fill="#fff"/>
    </mask>
    <g mask="url(#m_${id})">
      <rect width="80" height="80" fill="${pick(0)}"/>
      <path filter="url(#f_${id})" d="M26 10 L74 -4 L62 72 L18 58 Z" fill="${pick(1)}" transform="rotate(${rot1} 40 40) scale(1.25)"/>
      <path filter="url(#f_${id})" style="mix-blend-mode:screen" d="M10 24 L68 18 L76 76 L16 64 Z" fill="${pick(2)}" transform="rotate(${rot2} 40 40) scale(1.15)"/>
    </g>
  </svg>`;
}

/**
 * 3. Character Split-Wave Animator (SplitType inspired, zero GSAP required)
 * Markup: <h2 data-split-wave>...</h2>
 */
export function initSplitWave(selector = '[data-split-wave]') {
  const targets = document.querySelectorAll(selector);
  if (!targets.length) return;

  targets.forEach((el) => {
    const text = el.textContent || '';
    const frag = document.createDocumentFragment();
    [...text].forEach((ch, idx) => {
      if (ch === ' ') {
        frag.appendChild(document.createTextNode(' '));
        return;
      }
      const span = document.createElement('span');
      span.className = 'fx-split-char';
      span.style.setProperty('--char-i', String(idx));
      span.textContent = ch;
      frag.appendChild(span);
    });
    el.textContent = '';
    el.appendChild(frag);
  });

  const reveal = (node) => node.classList.add('is-split-visible');
  if (isReducedMotion() || !('IntersectionObserver' in window)) {
    targets.forEach(reveal);
    return;
  }

  const io = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          reveal(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  targets.forEach((t) => io.observe(t));

  return {
    replay(el) {
      el.classList.remove('is-split-visible');
      void el.offsetWidth;
      el.classList.add('is-split-visible');
    },
  };
}

/**
 * 4. Kinetic Matrix / Telemetry Scramble Text Decode on Hover or Call
 * Markup: <span data-scramble>TEXT</span>
 */
export function initScrambleText(selector = '[data-scramble]') {
  const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/%*';
  const play = (el) => {
    if (isReducedMotion()) return;
    const target = el.dataset.scrambleOriginal || el.textContent;
    el.dataset.scrambleOriginal = target;
    let iter = 0;
    clearInterval(Number(el.dataset.scrambleTimer));
    const id = window.setInterval(() => {
      el.textContent = [...target]
        .map((ch, i) => {
          if (ch === ' ') return ' ';
          if (i < iter) return target[i];
          return glyphs[Math.floor(Math.random() * glyphs.length)];
        })
        .join('');
      iter += 0.45;
      if (iter >= target.length) {
        clearInterval(id);
        el.textContent = target;
      }
    }, 28);
    el.dataset.scrambleTimer = String(id);
  };

  document.querySelectorAll(selector).forEach((el) => {
    el.addEventListener('pointerenter', () => play(el));
    el.addEventListener('click', () => play(el));
  });
  return { play };
}

/**
 * 5. Smooth Animated KPI Counter (NumberFlow spirit)
 * Markup: <span data-count-to="99.8" data-count-suffix="%" data-count-decimals="1">0</span>
 */
export function initCountUp(selector = '[data-count-to]') {
  const els = document.querySelectorAll(selector);
  if (!els.length) return;

  const animateNode = (el) => {
    const end = parseFloat(el.dataset.countTo || '0');
    const dec = Number(el.dataset.countDecimals || '0');
    const suffix = el.dataset.countSuffix || '';
    const prefix = el.dataset.countPrefix || '';
    if (isReducedMotion()) {
      el.textContent = `${prefix}${end.toFixed(dec)}${suffix}`;
      return;
    }
    const dur = 1150;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = `${prefix}${(end * eased).toFixed(dec)}${suffix}`;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if (!('IntersectionObserver' in window)) {
    els.forEach(animateNode);
    return;
  }
  const io = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateNode(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  els.forEach((el) => io.observe(el));

  return { replayAll: () => els.forEach(animateNode) };
}

/**
 * 6. Hand-Drawn SVG Marker / Underline / Circle (rough-notation inspired)
 * Markup: <span data-rough="underline" data-rough-color="#e61919">Keyword</span>
 */
export function initHandDrawnHighlight(selector = '[data-rough]') {
  const targets = document.querySelectorAll(selector);
  const draw = (el) => {
    el.classList.add('ui-rough-wrap');
    el.querySelector('.ui-rough-svg')?.remove();
    const type = el.dataset.rough || 'underline';
    const color = el.dataset.roughColor || 'currentColor';
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'ui-rough-svg');
    svg.setAttribute('viewBox', '0 0 200 60');
    svg.setAttribute('preserveAspectRatio', 'none');

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    if (type === 'circle') {
      path.setAttribute('d', 'M 14,32 C 8,10 185,4 192,28 C 197,50 18,57 10,33 C 6,21 48,8 110,8');
    } else if (type === 'box') {
      path.setAttribute('d', 'M 4,8 L 196,6 L 194,54 L 6,52 Z');
    } else {
      path.setAttribute('d', 'M 3,52 Q 95,46 196,51 M 8,56 Q 110,53 190,54');
    }
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', color);
    path.setAttribute('stroke-width', '3');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('pathLength', '100');
    path.style.strokeDasharray = '100';
    path.style.strokeDashoffset = isReducedMotion() ? '0' : '100';
    path.style.transition = 'stroke-dashoffset 700ms cubic-bezier(0.22, 1, 0.36, 1)';
    svg.appendChild(path);
    el.appendChild(svg);

    if (!isReducedMotion()) {
      requestAnimationFrame(() => {
        path.style.strokeDashoffset = '0';
      });
    }
  };

  targets.forEach((el) => draw(el));
  return { redrawAll: () => targets.forEach(draw) };
}

/**
 * 7. Before / After Drag Comparison Slider
 */
export function initCompareSlider(selector = '[data-compare]') {
  document.querySelectorAll(selector).forEach((box) => {
    const update = (clientX) => {
      const r = box.getBoundingClientRect();
      if (!r.width) return;
      const pct = Math.min(96, Math.max(4, ((clientX - r.left) / r.width) * 100));
      box.style.setProperty('--compare-pos', `${pct.toFixed(2)}%`);
    };

    let active = false;
    box.addEventListener('pointerdown', (e) => {
      active = true;
      box.setPointerCapture?.(e.pointerId);
      update(e.clientX);
    });
    box.addEventListener('pointermove', (e) => {
      if (active) update(e.clientX);
    });
    box.addEventListener('pointerup', () => { active = false; });
    box.addEventListener('pointercancel', () => { active = false; });
  });
}

/**
 * 8. Interactive 2D Particle Constellation Field (tsparticles spirit)
 * Renders luminous drifting nodes with proximity edges and gentle pointer repulsion.
 */
export function initParticleConstellation(target, options = {}) {
  const canvas = typeof target === 'string' ? document.querySelector(target) : target;
  if (!canvas) return null;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const count = options.count || 56;
  let color = options.color || '#60a5fa';
  const maxDist = options.linkDistance || 125;
  const pointer = { x: -9999, y: -9999 };
  let width = 1, height = 1, raf = 0, visible = true;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();

  const nodes = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.65,
    vy: (Math.random() - 0.5) * 0.65,
    r: 1.4 + Math.random() * 1.6,
  }));

  const drawFrame = () => {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < nodes.length; i++) {
      const p = nodes[i];
      if (!isReducedMotion()) {
        const dxm = p.x - pointer.x;
        const dym = p.y - pointer.y;
        const distM = Math.hypot(dxm, dym);
        if (distM > 0 && distM < 110) {
          p.x += (dxm / distM) * 1.1;
          p.y += (dym / distM) * 1.1;
        }
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.globalAlpha = 0.75;
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const q = nodes[j];
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < maxDist) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = color;
          ctx.globalAlpha = (1 - d / maxDist) * 0.28;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;
  };

  const loop = () => {
    if (!visible || document.hidden || isReducedMotion()) { raf = 0; return; }
    drawFrame();
    raf = requestAnimationFrame(loop);
  };

  const onMove = (e) => {
    const r = canvas.getBoundingClientRect();
    pointer.x = e.clientX - r.left;
    pointer.y = e.clientY - r.top;
  };
  const onLeave = () => { pointer.x = -9999; pointer.y = -9999; };

  canvas.addEventListener('pointermove', onMove, { passive: true });
  canvas.addEventListener('pointerleave', onLeave);
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  const io = new IntersectionObserver((entries) => {
    visible = entries.some((e) => e.isIntersecting);
    if (visible && !raf && !isReducedMotion()) loop();
  });
  io.observe(canvas);

  drawFrame();
  if (!isReducedMotion()) raf = requestAnimationFrame(loop);

  return {
    setColor(c) { color = c; drawFrame(); },
    destroy() {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
    },
  };
}
