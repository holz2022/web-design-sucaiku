/**
 * Zero-Dependency WebGL2 Atmospheric Shader Canvas
 * Inspired by awesome-webgl, lusionltd/WebGL-Scroll-Sync, and react-bits Aurora/Waves.
 * Features:
 *   - 3 built-in procedural GLSL presets: "silk-mesh", "aurora-ribbon", "topo-contour"
 *   - Automatic DPR clamping (<= 2), ResizeObserver, IntersectionObserver pause when offscreen
 *   - Honors prefers-reduced-motion (renders 1 clean frame and halts RAF)
 *   - Graceful CSS radial-gradient fallback when WebGL2 is unavailable
 *
 * Usage:
 *   import { initShaderCanvas } from 'https://cdn.jsdelivr.net/gh/holz2022/web-design-sucaiku@main/snippets/shader-canvas.js';
 *   const ctrl = initShaderCanvas('#hero-canvas', { preset: 'silk-mesh', colors: ['#0a0d14', '#1d4ed8', '#38bdf8'] });
 */

const VERTEX_SRC = `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FRAGMENT_HEADER = `#version 300 es
precision highp float;
in vec2 v_uv;
uniform float u_time;
uniform vec2 u_res;
uniform vec2 u_mouse;
uniform vec3 u_c0;
uniform vec3 u_c1;
uniform vec3 u_c2;
uniform float u_grain;
out vec4 fragColor;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.02;
    a *= 0.5;
  }
  return v;
}
`;

export const SHADER_PRESETS = {
  'silk-mesh': `${FRAGMENT_HEADER}
void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float aspect = u_res.x / max(u_res.y, 1.0);
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
  vec2 m = (u_mouse - 0.5) * 0.35;
  float t = u_time * 0.14;

  vec2 q = vec2(fbm(p * 1.4 + t + m), fbm(p * 1.4 + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(p * 1.8 + 1.7 * q + t * 0.6), fbm(p * 1.6 + 1.9 * q + vec2(3.1, 2.7)));
  float f = fbm(p * 1.3 + r);

  vec3 col = mix(u_c0, u_c1, smoothstep(0.15, 0.72, f));
  col = mix(col, u_c2, smoothstep(0.45, 0.95, length(q)) * 0.75);
  col += (hash21(gl_FragCoord.xy + u_time) - 0.5) * u_grain;
  fragColor = vec4(col, 1.0);
}`,

  'aurora-ribbon': `${FRAGMENT_HEADER}
void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float t = u_time * 0.2;
  vec2 p = vec2(uv.x * 2.2, uv.y * 1.4);
  float wave = sin(p.x * 2.1 + t + fbm(p + t * 0.35) * 3.0) * 0.22;
  float band = exp(-pow((uv.y - 0.52 + wave - (u_mouse.y - 0.5) * 0.18) * 4.5, 2.0));
  float mist = fbm(p * 2.0 - vec2(t * 0.5, 0.0));

  vec3 col = mix(u_c0, u_c1, band * 0.85);
  col += u_c2 * band * mist * 0.65;
  col += (hash21(gl_FragCoord.xy + u_time) - 0.5) * u_grain;
  fragColor = vec4(col, 1.0);
}`,

  'topo-contour': `${FRAGMENT_HEADER}
void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float aspect = u_res.x / max(u_res.y, 1.0);
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5) * 2.2;
  p += (u_mouse - 0.5) * 0.3;
  float n = fbm(p + u_time * 0.06);
  float iso = abs(fract(n * 11.0) - 0.5);
  float line = 1.0 - smoothstep(0.015, 0.055, iso);

  vec3 col = mix(u_c0, u_c1, n * 0.45);
  col = mix(col, u_c2, line * 0.55);
  col += (hash21(gl_FragCoord.xy) - 0.5) * (u_grain * 0.6);
  fragColor = vec4(col, 1.0);
}`,
};

function hexToVec3(hex) {
  const clean = String(hex).replace('#', '').trim();
  const full = clean.length === 3
    ? clean.split('').map((c) => c + c).join('')
    : clean.padEnd(6, '0').slice(0, 6);
  const n = parseInt(full, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function compileShader(gl, type, src) {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

function buildProgram(gl, fragSrc) {
  const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SRC);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fragSrc);
  if (!vs || !fs) return null;
  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }
  return prog;
}

export function initShaderCanvas(target, options = {}) {
  const canvas = typeof target === 'string' ? document.querySelector(target) : target;
  if (!canvas) return null;

  let preset = options.preset && SHADER_PRESETS[options.preset] ? options.preset : 'silk-mesh';
  let colors = (options.colors || ['#090b10', '#1e3a8a', '#38bdf8']).slice(0, 3);
  const grain = typeof options.grain === 'number' ? options.grain : 0.035;
  const speed = typeof options.speed === 'number' ? options.speed : 1.0;

  const gl = canvas.getContext('webgl2', {
    alpha: false,
    antialias: false,
    powerPreference: 'low-power',
  });

  if (!gl) {
    canvas.style.background = `radial-gradient(120% 90% at 70% 25%, ${colors[2]}33, ${colors[1]}55 45%, ${colors[0]} 90%)`;
    return { destroy() {}, setPreset() {}, setColors() {} };
  }

  const quad = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
  const vbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW);

  let prog = null;
  let uniforms = {};

  const loadPreset = (name) => {
    const src = SHADER_PRESETS[name] || SHADER_PRESETS['silk-mesh'];
    const next = buildProgram(gl, src);
    if (!next) return;
    if (prog) gl.deleteProgram(prog);
    prog = next;
    preset = name;
    gl.useProgram(prog);
    const loc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    uniforms = {
      time: gl.getUniformLocation(prog, 'u_time'),
      res: gl.getUniformLocation(prog, 'u_res'),
      mouse: gl.getUniformLocation(prog, 'u_mouse'),
      c0: gl.getUniformLocation(prog, 'u_c0'),
      c1: gl.getUniformLocation(prog, 'u_c1'),
      c2: gl.getUniformLocation(prog, 'u_c2'),
      grain: gl.getUniformLocation(prog, 'u_grain'),
    };
  };

  loadPreset(preset);

  let width = 1;
  let height = 1;
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, Math.floor(rect.width * dpr));
    height = Math.max(1, Math.floor(rect.height * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
  };
  resize();

  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
  if (ro) ro.observe(canvas);
  else window.addEventListener('resize', resize);

  const mouseTarget = [0.5, 0.5];
  const mouseCurrent = [0.5, 0.5];
  const onPointerMove = (e) => {
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    mouseTarget[0] = (e.clientX - r.left) / r.width;
    mouseTarget[1] = 1.0 - (e.clientY - r.top) / r.height;
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  let isVisible = true;
  let rafId = 0;
  let start = performance.now();

  const renderFrame = (now) => {
    if (!prog) return;
    const elapsed = ((now - start) / 1000) * speed;
    mouseCurrent[0] += (mouseTarget[0] - mouseCurrent[0]) * 0.06;
    mouseCurrent[1] += (mouseTarget[1] - mouseCurrent[1]) * 0.06;

    gl.useProgram(prog);
    gl.uniform1f(uniforms.time, elapsed);
    gl.uniform2f(uniforms.res, width, height);
    gl.uniform2f(uniforms.mouse, mouseCurrent[0], mouseCurrent[1]);
    gl.uniform3fv(uniforms.c0, hexToVec3(colors[0]));
    gl.uniform3fv(uniforms.c1, hexToVec3(colors[1]));
    gl.uniform3fv(uniforms.c2, hexToVec3(colors[2]));
    gl.uniform1f(uniforms.grain, grain);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const loop = (now) => {
    if (!isVisible || document.hidden) {
      rafId = 0;
      return;
    }
    renderFrame(now);
    rafId = requestAnimationFrame(loop);
  };

  const startLoop = () => {
    if (reduced) {
      renderFrame(start);
      return;
    }
    if (!rafId && isVisible && !document.hidden) {
      rafId = requestAnimationFrame(loop);
    }
  };

  const io = typeof IntersectionObserver !== 'undefined'
    ? new IntersectionObserver((entries) => {
        isVisible = entries.some((e) => e.isIntersecting);
        if (isVisible) startLoop();
      })
    : null;
  if (io) io.observe(canvas);

  const onVisChange = () => {
    if (!document.hidden && isVisible) startLoop();
  };
  document.addEventListener('visibilitychange', onVisChange);

  startLoop();

  return {
    setPreset(nextPreset) {
      if (SHADER_PRESETS[nextPreset]) {
        loadPreset(nextPreset);
        if (reduced) renderFrame(performance.now());
      }
    },
    setColors(nextColors) {
      if (Array.isArray(nextColors) && nextColors.length >= 3) {
        colors = nextColors.slice(0, 3);
        if (reduced) renderFrame(performance.now());
      }
    },
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', resize);
      if (io) io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisChange);
      if (prog) gl.deleteProgram(prog);
      if (vbo) gl.deleteBuffer(vbo);
    },
  };
}
