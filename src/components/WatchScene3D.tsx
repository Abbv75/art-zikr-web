"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface WatchScene3DProps {
  activeCount?: number;
  prayerName?: string;
  prayerTime?: string;
  pauseLabel?: string;
}

export function WatchScene3D({
  activeCount = 24,
  prayerName = "Dhuhr",
  prayerTime = "12:47",
  pauseLabel = "Pause 3D",
}: WatchScene3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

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

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0.3, 6.2);

    // Studio lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x1f2de6, 4.5, 18);
    rimLight.position.set(-3.5, 2.2, 3.2);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0x38d399, 2.8, 16);
    fillLight.position.set(3.5, -2.5, 2.5);
    scene.add(fillLight);

    // Watch root group
    const watchGroup = new THREE.Group();
    scene.add(watchGroup);

    // Watch case (dark anodized titanium)
    const caseMat = new THREE.MeshStandardMaterial({
      color: 0x161920,
      metalness: 0.82,
      roughness: 0.24,
    });
    const caseGeo = new THREE.CylinderGeometry(1.42, 1.48, 0.42, 64);
    caseGeo.rotateX(Math.PI / 2);
    const caseMesh = new THREE.Mesh(caseGeo, caseMat);
    watchGroup.add(caseMesh);

    // Bezel ring
    const bezelGeo = new THREE.TorusGeometry(1.4, 0.09, 24, 72);
    const bezelMat = new THREE.MeshStandardMaterial({
      color: 0x2a2f3a,
      metalness: 0.9,
      roughness: 0.18,
    });
    const bezelMesh = new THREE.Mesh(bezelGeo, bezelMat);
    bezelMesh.position.z = 0.21;
    watchGroup.add(bezelMesh);

    // Watch straps (top & bottom)
    const strapMat = new THREE.MeshStandardMaterial({
      color: 0x101216,
      metalness: 0.1,
      roughness: 0.78,
    });
    const strapGeo = new THREE.BoxGeometry(1.18, 1.4, 0.16);
    const topStrap = new THREE.Mesh(strapGeo, strapMat);
    topStrap.position.set(0, 1.95, -0.04);
    watchGroup.add(topStrap);

    const bottomStrap = new THREE.Mesh(strapGeo, strapMat);
    bottomStrap.position.set(0, -1.95, -0.04);
    watchGroup.add(bottomStrap);

    // Dynamic canvas texture for the watch dial
    const dialCanvas = document.createElement("canvas");
    dialCanvas.width = 512;
    dialCanvas.height = 512;
    const ctx = dialCanvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#080a09";
      ctx.fillRect(0, 0, 512, 512);

      // Subtle cobalt/emerald ring
      ctx.strokeStyle = "#1f2de6";
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(256, 256, 224, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * activeCount) / 33);
      ctx.stroke();

      ctx.strokeStyle = "rgba(255,255,255,0.1)";
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(256, 256, 224, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "#38d399";
      ctx.font = "600 28px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(prayerName.toUpperCase(), 256, 150);

      ctx.fillStyle = "#ffffff";
      ctx.font = "700 84px monospace";
      ctx.fillText(prayerTime, 256, 252);

      ctx.fillStyle = "#8eb2ff";
      ctx.font = "500 32px monospace";
      ctx.fillText(`${activeCount} / 33 ZIKR`, 256, 336);

      ctx.fillStyle = "#8e96a4";
      ctx.font = "500 22px sans-serif";
      ctx.fillText("ART ZIKR · SYNC", 256, 396);
    }

    const dialTexture = new THREE.CanvasTexture(dialCanvas);
    dialTexture.colorSpace = THREE.SRGBColorSpace;
    const dialGeo = new THREE.CircleGeometry(1.32, 64);
    const dialMat = new THREE.MeshStandardMaterial({
      map: dialTexture,
      roughness: 0.25,
      metalness: 0.1,
    });
    const dialMesh = new THREE.Mesh(dialGeo, dialMat);
    dialMesh.position.z = 0.225;
    watchGroup.add(dialMesh);

    // 33 orbital Zikr beads around the watch
    const beadsGroup = new THREE.Group();
    scene.add(beadsGroup);

    const beadGeo = new THREE.SphereGeometry(0.055, 16, 16);
    const beadActiveMat = new THREE.MeshStandardMaterial({
      color: 0x38d399,
      emissive: 0x15803d,
      emissiveIntensity: 0.9,
      roughness: 0.2,
    });
    const beadIdleMat = new THREE.MeshStandardMaterial({
      color: 0x4b5563,
      metalness: 0.6,
      roughness: 0.35,
    });

    const beads: THREE.Mesh[] = [];
    const radius = 2.15;
    for (let i = 0; i < 33; i++) {
      const angle = (i / 33) * Math.PI * 2;
      const bead = new THREE.Mesh(
        beadGeo,
        i < activeCount ? beadActiveMat : beadIdleMat
      );
      bead.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius * 0.42,
        Math.sin(angle) * radius * 0.9
      );
      beadsGroup.add(bead);
      beads.push(bead);
    }
    beadsGroup.rotation.z = -0.22;

    // Pointer interaction
    let targetRotX = 0.12;
    let targetRotY = -0.28;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetRotY = nx * 0.55;
      targetRotX = ny * 0.32;
    };
    container.addEventListener("pointermove", onPointerMove);

    // Resize handling
    const ro = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!pausedRef.current) {
        watchGroup.rotation.y += (targetRotY + Math.sin(t * 0.6) * 0.14 - watchGroup.rotation.y) * 0.06;
        watchGroup.rotation.x += (targetRotX + Math.cos(t * 0.5) * 0.08 - watchGroup.rotation.x) * 0.06;
        beadsGroup.rotation.y = t * 0.25;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      caseGeo.dispose();
      caseMat.dispose();
      bezelGeo.dispose();
      bezelMat.dispose();
      strapGeo.dispose();
      strapMat.dispose();
      dialGeo.dispose();
      dialMat.dispose();
      dialTexture.dispose();
      beadGeo.dispose();
      beadActiveMat.dispose();
      beadIdleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [activeCount, prayerName, prayerTime]);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        minHeight: "380px",
        background: "radial-gradient(circle at 50% 45%, #161b26 0%, #0b0c0e 75%)",
        borderRadius: "var(--r-lg)",
        overflow: "hidden",
      }}
    >
      <div
        ref={containerRef}
        style={{ width: "100%", height: "100%", minHeight: "380px" }}
        aria-label="Art Zikr 3D Smartwatch"
      />
      <button
        type="button"
        className="ly-pause"
        aria-label={pauseLabel}
        aria-pressed={paused}
        onClick={() => setPaused((p) => !p)}
        style={{
          position: "absolute",
          right: "14px",
          bottom: "14px",
          background: "rgba(255,255,255,0.14)",
          color: "#ffffff",
          border: "1px solid rgba(255,255,255,0.22)",
          borderRadius: "999px",
          width: "34px",
          height: "34px",
          display: "grid",
          placeItems: "center",
          cursor: "pointer",
        }}
      >
        {paused ? (
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
            <polygon points="2,1.5 8.5,5 2,8.5" fill="currentColor" />
          </svg>
        ) : (
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
            <rect x="2" y="1.5" width="2" height="7" fill="currentColor" />
            <rect x="6" y="1.5" width="2" height="7" fill="currentColor" />
          </svg>
        )}
      </button>
    </div>
  );
}
