import React, { useEffect, useRef } from 'react';

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// Smooth silky Aurora / Silk LightRays shader on deep obsidian background
const FRAGMENT_SHADER = `
  precision mediump float;
  uniform vec2 u_resolution;
  uniform float u_time;

  float wave(vec2 uv, float speed, float freq, float amp, float phase) {
    return sin(uv.x * freq + u_time * speed + phase) * amp
         + cos(uv.x * (freq * 0.6) - u_time * (speed * 0.7) + phase * 1.3) * (amp * 0.5);
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    vec2 p = uv * 2.0 - 1.0;
    p.x *= u_resolution.x / max(u_resolution.y, 1.0);

    // Base deep obsidian
    vec3 col = vec3(0.023, 0.027, 0.039);

    // Silk ribbon 1 (cool sapphire-cyan)
    float w1 = wave(p, 0.28, 1.8, 0.24, 0.4);
    float d1 = abs(p.y - 0.12 - w1);
    float glow1 = exp(-d1 * 4.2) * 0.42;

    // Silk ribbon 2 (warm crimson-rose accent)
    float w2 = wave(p + vec2(0.5, -0.2), 0.22, 1.3, 0.28, 2.1);
    float d2 = abs(p.y + 0.06 - w2);
    float glow2 = exp(-d2 * 3.8) * 0.34;

    // Silk ribbon 3 (soft amber-gold sheen)
    float w3 = wave(p - vec2(0.4, 0.1), 0.18, 2.2, 0.18, 4.2);
    float d3 = abs(p.y - 0.28 - w3);
    float glow3 = exp(-d3 * 5.2) * 0.22;

    // Vertical light rays shimmer
    float rays = 0.5 + 0.5 * sin(p.x * 4.5 + u_time * 0.35 + p.y * 1.4);
    rays = pow(rays, 2.0) * 0.18 + 0.82;

    vec3 c1 = vec3(0.22, 0.44, 0.88);
    vec3 c2 = vec3(0.76, 0.14, 0.38);
    vec3 c3 = vec3(0.86, 0.52, 0.18);

    col += c1 * glow1 * rays;
    col += c2 * glow2 * rays;
    col += c3 * glow3;

    // Gentle vignette towards edges & bottom fade into #06070A
    float vig = smoothstep(1.65, 0.15, length(p * vec2(0.75, 0.9)));
    col = mix(vec3(0.023, 0.027, 0.039), col, vig);
    col = mix(vec3(0.023, 0.027, 0.039), col, smoothstep(0.0, 0.28, uv.y));

    gl_FragColor = vec4(col, 1.0);
  }
`;

export const AuroraCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      powerPreference: 'low-power',
    });
    if (!gl) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    const resLoc = gl.getUniformLocation(program, 'u_resolution');
    const timeLoc = gl.getUniformLocation(program, 'u_time');

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.floor(canvas.clientWidth * dpr);
      const height = Math.floor(canvas.clientHeight * dpr);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      resize();
      gl.useProgram(program);
      gl.enableVertexAttribArray(posLoc);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, (now - start) * 0.001);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buffer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
};
