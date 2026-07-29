'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform vec3 uColor3;
  varying vec2 vUv;

  // Simplex 2D noise helper
  vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
  float snoise(vec2 v){
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                             -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy) );
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
    + i.x + vec3(0.0, i1.x, 1.0 ) );
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m ;
    m = m*m ;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 st = gl_FragCoord.xy / uResolution.xy;
    st.x *= uResolution.x / uResolution.y;

    // Mouse influence
    vec2 mouse = uMouse;
    mouse.x *= uResolution.x / uResolution.y;
    float dist = distance(st, mouse);
    float mouseWave = smoothstep(0.4, 0.0, dist) * 0.4;

    // Fluid liquid noise layers
    float n1 = snoise(st * 1.5 + vec2(uTime * 0.1, uTime * 0.15)) + mouseWave;
    float n2 = snoise(st * 2.5 - vec2(uTime * 0.12, uTime * 0.08) + n1 * 0.5);
    float n3 = snoise(st * 4.0 + vec2(n2 * 0.8, uTime * 0.05));

    // Color interpolation
    vec3 color = mix(uColor1, uColor2, n1 * 0.5 + 0.5);
    color = mix(color, uColor3, n2 * 0.5 + 0.5);
    color += vec3(pow(n3 * 0.5 + 0.5, 3.0) * 0.25);

    // Deep Vignette & Dark Obsidian Contrast
    float alpha = smoothstep(0.8, 0.2, length(vUv - 0.5)) * 0.85;

    // Subtle dither pattern
    float dither = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898,78.233))) * 43758.5453) * 0.03;

    gl_FragColor = vec4(color + dither, alpha);
  }
`;

interface KineticShaderCanvasProps {
  colorScheme?: 'orange' | 'cyan' | 'emerald' | 'rose' | 'purple';
}

export default function KineticShaderCanvas({ colorScheme = 'purple' }: KineticShaderCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 1;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Color Palettes (RGB Normalized)
    const palettes = {
      orange: {
        c1: new THREE.Color('#ea580c'),
        c2: new THREE.Color('#f97316'),
        c3: new THREE.Color('#7c2d12'),
      },
      cyan: {
        c1: new THREE.Color('#0284c7'),
        c2: new THREE.Color('#06b6d4'),
        c3: new THREE.Color('#0f172a'),
      },
      emerald: {
        c1: new THREE.Color('#059669'),
        c2: new THREE.Color('#10b981'),
        c3: new THREE.Color('#064e3b'),
      },
      rose: {
        c1: new THREE.Color('#e11d48'),
        c2: new THREE.Color('#f43f5e'),
        c3: new THREE.Color('#4c0519'),
      },
      purple: {
        c1: new THREE.Color('#7e22ce'),
        c2: new THREE.Color('#a855f7'),
        c3: new THREE.Color('#3b0764'),
      },
    };

    const curPalette = palettes[colorScheme] || palettes.purple;

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: { value: new THREE.Vector2(container.clientWidth, container.clientHeight) },
      uColor1: { value: curPalette.c1 },
      uColor2: { value: curPalette.c2 },
      uColor3: { value: curPalette.c3 },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      transparent: true,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    let animationFrameId: number;
    const startTime = performance.now();

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = 1.0 - (e.clientY - rect.top) / rect.height;
      uniforms.uMouse.value.set(x, y);
    };

    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      renderer.setSize(width, height);
      uniforms.uResolution.value.set(width, height);
    };

    window.addEventListener('resize', handleResize);

    const animate = () => {
      const elapsedTime = (performance.now() - startTime) * 0.001;
      uniforms.uTime.value = elapsedTime;
      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, [colorScheme]);

  return <div ref={containerRef} className="absolute inset-0 pointer-events-none rounded-[28px] overflow-hidden" />;
}
