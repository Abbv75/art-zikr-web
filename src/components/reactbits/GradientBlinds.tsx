"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface GradientBlindsProps {
  colors?: [string, string, string];
  angle?: number;
  blindCount?: number;
  spotlightRadius?: number;
  noise?: number;
  distortAmount?: number;
}

export function GradientBlinds({
  colors = ["#f4f2ea", "#e6dec6", "#d8e4dc"],
  angle = 0.14,
  blindCount = 20,
  spotlightRadius = 0.55,
  noise = 0.045,
  distortAmount = 0.25,
}: GradientBlindsProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(
      Math.max(1, container.clientWidth),
      Math.max(1, container.clientHeight)
    );
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uResolution: {
        value: new THREE.Vector2(
          Math.max(1, container.clientWidth),
          Math.max(1, container.clientHeight)
        ),
      },
      uMouse: { value: new THREE.Vector2(0.68, 0.48) },
      uColorA: { value: new THREE.Color(colors[0]) },
      uColorB: { value: new THREE.Color(colors[1]) },
      uColorC: { value: new THREE.Color(colors[2]) },
      uGold: { value: new THREE.Color("#c49732") },
      uAngle: { value: angle },
      uBlinds: { value: blindCount },
      uSpotRadius: { value: spotlightRadius },
      uNoise: { value: noise },
      uDistort: { value: distortAmount },
    };

    const vertexShader = /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `;

    const fragmentShader = /* glsl */ `
      precision highp float;
      varying vec2 vUv;

      uniform float uTime;
      uniform vec2 uResolution;
      uniform vec2 uMouse;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      uniform vec3 uColorC;
      uniform vec3 uGold;
      uniform float uAngle;
      uniform float uBlinds;
      uniform float uSpotRadius;
      uniform float uNoise;
      uniform float uDistort;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      void main() {
        vec2 uv = vUv;
        float aspect = uResolution.x / max(uResolution.y, 1.0);

        // Rotate coordinates by blind angle
        vec2 centered = uv - 0.5;
        float c = cos(uAngle);
        float s = sin(uAngle);
        vec2 rot = mat2(c, -s, s, c) * vec2(centered.x * aspect, centered.y);

        // Fluted vertical blinds coordinate
        float blindCoord = rot.x * (uBlinds / max(aspect, 1.0));
        float blindIdx = floor(blindCoord);
        float blindLocal = fract(blindCoord);

        // Soft fluted louver profile (0..1 across each blind)
        float flute = smoothstep(0.0, 0.14, blindLocal) * (1.0 - smoothstep(0.86, 1.0, blindLocal));
        float louverShade = sin(blindLocal * 3.14159265) * 0.5 + 0.5;
        float blindEdge = smoothstep(0.0, 0.04, blindLocal) * (1.0 - smoothstep(0.96, 1.0, blindLocal));

        // Subtle animated refraction offset per blind
        float wave = sin(uTime * 0.35 + blindIdx * 0.42 + uv.y * 1.8) * 0.5 + 0.5;
        vec2 refractedUv = uv + vec2((blindLocal - 0.5) * uDistort * 0.04, 0.0);

        // Base multi-stop sunlit sand & sage gradient
        float gradT = clamp(refractedUv.x * 0.65 + (1.0 - refractedUv.y) * 0.35 + wave * 0.08, 0.0, 1.0);
        vec3 baseCol = mix(uColorA, uColorB, smoothstep(0.0, 0.62, gradT));
        baseCol = mix(baseCol, uColorC, smoothstep(0.45, 1.0, gradT));

        // Interactive mouse-tracked golden spotlight refracted through the blinds
        vec2 delta = (uv - uMouse) * vec2(aspect, 1.0);
        float dist = length(delta);
        float spot = exp(- (dist * dist) / max(uSpotRadius * uSpotRadius * 0.45, 0.01));

        // Blend subtle blind highlight + warm sunlit gold refraction inside spotlight
        vec3 blindHighlight = mix(baseCol * 0.982, baseCol * 1.012, louverShade);
        vec3 col = mix(blindHighlight, mix(baseCol, uGold, 0.15), spot * (0.4 + 0.6 * flute));

        // Subtle crisp blind seam hairline
        col = mix(col * 0.965, col, blindEdge);

        // Fine sunlit sand/gold micro-grain
        float grain = (hash(gl_FragCoord.xy + fract(uTime * 0.05)) - 0.5) * uNoise;
        col += grain;

        gl_FragColor = vec4(col, 1.0);
      }
    `;

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      depthWrite: false,
      depthTest: false,
    });
    const quad = new THREE.Mesh(geometry, material);
    scene.add(quad);

    const targetMouse = new THREE.Vector2(0.68, 0.48);
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(rect.width, 1);
      const ny = 1.0 - (e.clientY - rect.top) / Math.max(rect.height, 1);
      targetMouse.set(
        Math.min(1, Math.max(0, nx)),
        Math.min(1, Math.max(0, ny))
      );
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const ro = new ResizeObserver(() => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w, h);
    });
    ro.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();
    const render = () => {
      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
        uniforms.uTime.value = clock.getElapsedTime();
        uniforms.uMouse.value.lerp(targetMouse, 0.07);
      }
      renderer.render(scene, camera);
    };
    render();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [colors, angle, blindCount, spotlightRadius, noise, distortAmount]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}
