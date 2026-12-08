import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Obsidian Interference Surface
 * Fullscreen WebGL fragment shader rendering a polished black stone
 * with thin-film spectral bands (oil-on-water / soap bubble optics)
 * shifting with pointer tilt and scroll depth.
 */
export default function InterferenceSurface({ themeMode = 'dark', easterPhase = 0 }) {
  const canvasRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
      preserveDrawingBuffer: false,
    });

    if (!gl) return;

    const vsSource = `
      attribute vec2 a_position;
      varying vec2 v_uv;
      void main() {
        v_uv = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    const fsSource = `
      precision highp float;
      varying vec2 v_uv;
      uniform vec2 u_resolution;
      uniform vec2 u_pointer;
      uniform float u_scroll;
      uniform float u_time;
      uniform float u_is_dark;
      uniform float u_easter_phase;

      // Hash & Simplex-style smooth noise
      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
      }

      float fbm(vec2 p) {
        float val = 0.0;
        float amp = 0.5;
        for (int i = 0; i < 3; i++) {
          val += amp * noise(p);
          p *= 2.02;
          amp *= 0.5;
        }
        return val;
      }

      // Micro scratches on polished stone
      float scratches(vec2 uv) {
        vec2 p = uv * 350.0;
        float n = noise(vec2(p.x * 0.1, p.y * 3.0));
        return smoothstep(0.72, 0.78, n) * 0.04;
      }

      void main() {
        vec2 st = gl_FragCoord.xy / u_resolution.xy;
        float aspect = u_resolution.x / u_resolution.y;
        vec2 p = (st - 0.5);
        p.x *= aspect;

        vec2 pointer = (u_pointer - 0.5);
        pointer.x *= aspect;

        // Curved curvature wave field
        float distToPointer = length(p - pointer);
        float idleTime = u_time * 0.08;
        
        // Gentle curvature lines bending like a polished bowed slab
        float curve = sin(p.y * 2.8 - u_scroll * 3.1415 + idleTime) * 0.35 +
                      cos(p.x * 2.2 + idleTime * 0.7) * 0.25;
        
        float thickness = fbm(p * 2.5 + vec2(idleTime * 0.3, u_scroll * 0.5)) * 0.7
                        + curve * 0.5
                        - distToPointer * 0.8
                        + u_easter_phase;

        // Cosine spectral interference palette: 0.5 + 0.5 * cos(6.283 * (thickness + phase))
        vec3 spectral;
        float phase = 0.15;
        spectral.r = 0.5 + 0.5 * cos(6.28318 * (thickness + phase + 0.05));
        spectral.g = 0.5 + 0.5 * cos(6.28318 * (thickness + phase + 0.32));
        spectral.b = 0.5 + 0.5 * cos(6.28318 * (thickness + phase + 0.58));

        // Heavily desaturate and clamp to ice blue (#7FD0FF), cold cyan (#9BE7F5), faint violet (#A99BFF)
        vec3 iceBlue = vec3(0.498, 0.816, 1.0);
        vec3 coldCyan = vec3(0.608, 0.906, 0.961);
        vec3 faintViolet = vec3(0.663, 0.608, 1.0);

        float gray = dot(spectral, vec3(0.299, 0.587, 0.114));
        vec3 desat = mix(vec3(gray), spectral, 0.35);

        // Map to clamped tones
        vec3 filmColor = mix(coldCyan, iceBlue, smoothstep(0.2, 0.7, desat.b));
        // Add faint violet strictly capped at <= 25% strength
        filmColor = mix(filmColor, faintViolet, smoothstep(0.7, 1.0, desat.r) * 0.22);

        // Low-intensity soft mask (max ~18% so most of screen stays obsidian black)
        float mask = smoothstep(0.35, 0.75, sin(thickness * 3.1415 + idleTime) * 0.5 + 0.5);
        mask *= smoothstep(1.8, 0.2, distToPointer);
        mask = clamp(mask * 0.18, 0.0, 0.18);

        // Stone base material
        vec3 darkStone = vec3(0.0235, 0.0274, 0.0392); // #06070A Obsidian
        vec3 pearlStone = vec3(0.925, 0.937, 0.957);  // #ECEFF4 Pearl Ceramic
        vec3 baseColor = mix(pearlStone, darkStone, u_is_dark);

        // Micro scratches & fine specular grain on stone
        float scratch = scratches(st);
        baseColor += (u_is_dark > 0.5) ? vec3(scratch) : vec3(-scratch);

        // Film application
        vec3 finalColor;
        if (u_is_dark > 0.5) {
          finalColor = baseColor + filmColor * mask;
        } else {
          // Soft pastel interference on white ceramic
          finalColor = mix(baseColor, filmColor, mask * 0.75);
        }

        gl_FragColor = vec4(finalColor, 1.0);
      }
    `;

    const createShader = (type, source) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = createShader(gl.VERTEX_SHADER, vsSource);
    const fs = createShader(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    // Fullscreen quad
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([
        -1, -1,
         1, -1,
        -1,  1,
        -1,  1,
         1, -1,
         1,  1,
      ]),
      gl.STATIC_DRAW
    );

    const aPosition = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    const uResolution = gl.getUniformLocation(program, 'u_resolution');
    const uPointer = gl.getUniformLocation(program, 'u_pointer');
    const uScroll = gl.getUniformLocation(program, 'u_scroll');
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uIsDark = gl.getUniformLocation(program, 'u_is_dark');
    const uEasterPhase = gl.getUniformLocation(program, 'u_easter_phase');

    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    let pointerX = 0.5;
    let pointerY = 0.5;
    let targetPointerX = 0.5;
    let targetPointerY = 0.5;
    let scrollProgress = 0;

    const onPointerMove = (e) => {
      targetPointerX = e.clientX / window.innerWidth;
      targetPointerY = 1.0 - e.clientY / window.innerHeight;
    };

    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    let isVisible = true;
    const onVisibilityChange = () => {
      isVisible = document.visibilityState === 'visible';
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    let animationFrameId;
    let startTime = performance.now();

    const render = (now) => {
      if (isVisible) {
        pointerX += (targetPointerX - pointerX) * 0.05;
        pointerY += (targetPointerY - pointerY) * 0.05;

        const elapsed = (now - startTime) * 0.001;

        gl.uniform2f(uResolution, canvas.width, canvas.height);
        gl.uniform2f(uPointer, pointerX, pointerY);
        gl.uniform1f(uScroll, scrollProgress);
        gl.uniform1f(uTime, elapsed);
        gl.uniform1f(uIsDark, themeMode === 'light' ? 0.0 : 1.0);
        gl.uniform1f(uEasterPhase, easterPhase);

        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      if (!shouldReduceMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    // If reduced motion, render single still frame
    if (shouldReduceMotion) {
      render(startTime);
    } else {
      animationFrameId = requestAnimationFrame(render);
    }

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(positionBuffer);
    };
  }, [themeMode, shouldReduceMotion, easterPhase]);

  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden bg-bg-base transition-colors duration-500">
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
        style={{ width: '100vw', height: '100vh' }}
      />
      {/* Subtle fine film grain overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />
    </div>
  );
}
