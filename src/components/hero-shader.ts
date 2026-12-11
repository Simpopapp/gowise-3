/**
 * Shader oceânico da Hero em WebGL2 cru (PRD D-04).
 * Sem three.js: um triângulo fullscreen + fragment shader de ondas topográficas.
 * Nenhum throw escapa para a React tree — sem WebGL2 o fallback CSS aparece.
 */

const VERT = `#version 300 es
precision highp float;
out vec2 vUv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;

uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uMouse;
uniform float uProgress;
uniform vec3 uAbyss;
uniform vec3 uAmber;
uniform vec3 uPacific;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = m * p;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = vUv;
  vec2 asp = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
  vec2 p = (uv - 0.5) * asp;

  float t = uTime * 0.055;
  vec2 drift = vec2(t, -t * 0.42);
  float m = length(uMouse - 0.5);
  float ripple = (1.0 - smoothstep(0.0, 0.62, m)) * 0.34;

  float f = fbm(p * 2.35 + drift);
  float f2 = fbm(p * 4.9 - drift * 1.45 + f * 0.65);

  // Isotérmicas: linhas finas sobre o campo de ruído.
  float iso = smoothstep(0.018, 0.0, abs(fract(f * 7.0 + ripple * 2.2) - 0.5) - 0.028);
  float iso2 = smoothstep(0.022, 0.0, abs(fract(f2 * 5.0 - ripple) - 0.5) - 0.03);

  float depth = smoothstep(0.02, 0.96, uv.y + (f - 0.5) * 0.32);
  vec3 col = mix(uAbyss, uAbyss * 1.55 + uPacific * 0.085, depth);

  col += uPacific * pow(1.0 - abs(uv.y - 0.62), 6.0) * 0.11;
  col += uAmber * iso * (0.30 + ripple * 0.7);
  col += uAmber * iso2 * 0.085;

  // Horizonte quente no rodapé da dobra.
  float horizon = smoothstep(0.30, 0.0, uv.y);
  col += uAmber * horizon * 0.075 * (0.55 + 0.45 * sin(uProgress * 3.14159));

  // Vinheta suave.
  float vig = 1.0 - smoothstep(0.42, 1.25, length(p * 0.82));
  col *= 0.55 + vig * 0.62;

  outColor = vec4(col, 1.0);
}`;

const ABYSS = [0.027, 0.075, 0.094];
const AMBER = [0.969, 0.58, 0.114];
const PACIFIC = [0.0, 0.659, 0.776];

export interface OceanShader {
  destroy: () => void;
  setMouse: (x: number, y: number) => void;
  setProgress: (p: number) => void;
}

const NOOP: OceanShader = {
  destroy: () => {},
  setMouse: () => {},
  setProgress: () => {},
};

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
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

export function createOceanShader(
  canvas: HTMLCanvasElement,
  opts: { reduced?: boolean } = {},
): OceanShader {
  const gl = canvas.getContext('webgl2', {
    antialias: false,
    alpha: false,
    powerPreference: 'low-power',
  });
  if (!gl) return NOOP;

  const vs = compile(gl, gl.VERTEX_SHADER, VERT);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return NOOP;

  const program = gl.createProgram();
  if (!program) return NOOP;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return NOOP;
  gl.useProgram(program);

  // Triângulo fullscreen gerado no vertex shader: nenhum buffer necessário.
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  gl.drawArrays(gl.TRIANGLES, 0, 3);

  const uResolution = gl.getUniformLocation(program, 'uResolution');
  const uTime = gl.getUniformLocation(program, 'uTime');
  const uMouse = gl.getUniformLocation(program, 'uMouse');
  const uProgress = gl.getUniformLocation(program, 'uProgress');

  const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
  const mouse = { x: 0.5, y: 0.5 };
  let progress = 0;
  let visible = true;
  let raf = 0;
  let start = performance.now();

  const resize = () => {
    const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    gl.uniform2f(uResolution, w, h);
  };

  const draw = () => {
    resize();
    gl.uniform1f(uTime, (performance.now() - start) / 1000);
    gl.uniform2f(uMouse, mouse.x, 1 - mouse.y);
    gl.uniform1f(uProgress, progress);
    gl.uniform3fv(gl.getUniformLocation(program, 'uAbyss'), ABYSS);
    gl.uniform3fv(gl.getUniformLocation(program, 'uAmber'), AMBER);
    gl.uniform3fv(gl.getUniformLocation(program, 'uPacific'), PACIFIC);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const loop = () => {
    if (visible) draw();
    raf = requestAnimationFrame(loop);
  };

  resize();
  draw();

  if (!opts.reduced) raf = requestAnimationFrame(loop);

  const io = new IntersectionObserver(
    (entries) => {
      visible = entries.some((e) => e.isIntersecting);
    },
    { threshold: 0.01 },
  );
  io.observe(canvas);

  const onResize = () => resize();
  window.addEventListener('resize', onResize, { passive: true });

  return {
    destroy: () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', onResize);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteVertexArray(vao);
    },
    setMouse: (x, y) => {
      mouse.x = x;
      mouse.y = y;
    },
    setProgress: (p) => {
      progress = p;
    },
  };
}
