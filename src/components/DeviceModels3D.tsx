"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  buildAppleWatchModel,
  buildGalaxyS24UltraModel,
  buildGalaxyWatchModel,
  buildIPhoneProModel,
} from "@/components/three/hardwareBuilders";
import { useIsMobile } from "@/hooks/useIsMobile";

function disposeObject3D(obj: THREE.Object3D) {
  obj.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      const mesh = child as THREE.Mesh;
      mesh.geometry?.dispose();
      const mats = Array.isArray(mesh.material)
        ? mesh.material
        : [mesh.material];
      mats.forEach((m) => {
        if (!m) return;
        const std = m as THREE.MeshStandardMaterial;
        std.map?.dispose();
        m.dispose();
      });
    }
  });
}

function setupStudioRenderer(container: HTMLDivElement) {
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(container.clientWidth, Math.max(container.clientHeight, 1));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
  keyLight.position.set(4.5, 6.5, 6);
  scene.add(keyLight);

  const goldRim = new THREE.PointLight(0xd4af37, 4.0, 22);
  goldRim.position.set(-4.5, 2.8, 3.5);
  scene.add(goldRim);

  const sageFill = new THREE.PointLight(0x88b89b, 2.0, 20);
  sageFill.position.set(4.5, -3, 3);
  scene.add(sageFill);

  return { renderer, scene, pmrem, envTex };
}

function createLiveWatchCanvasTexture(
  activeCount: number,
  prayerName: string,
  prayerTime: string
): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#06100b";
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = "rgba(255,255,255,0.1)";
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(256, 256, 218, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "#e0b854";
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(
      256,
      256,
      218,
      -Math.PI / 2,
      -Math.PI / 2 + (Math.PI * 2 * Math.max(activeCount, 1)) / 33
    );
    ctx.stroke();

    ctx.fillStyle = "#e0b854";
    ctx.font = "600 28px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(prayerName.toUpperCase(), 256, 152);

    ctx.fillStyle = "#f4f8f5";
    ctx.font = "700 88px monospace";
    ctx.fillText(prayerTime, 256, 258);

    ctx.fillStyle = "#38d399";
    ctx.font = "600 32px monospace";
    ctx.fillText(`${activeCount} / 33 ZIKR`, 256, 344);

    ctx.fillStyle = "#9eb9aa";
    ctx.font = "500 20px sans-serif";
    ctx.fillText("ART ZIKR · SYNC", 256, 400);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

interface WatchModel3DProps {
  mode?: "screenshot" | "live";
  activeCount?: number;
  prayerName?: string;
  prayerTime?: string;
  pauseLabel?: string;
  shape?: "galaxy" | "apple";
  allowSwitch?: boolean;
  darkControls?: boolean;
}

export function WatchModel3D({
  mode = "screenshot",
  activeCount = 24,
  prayerName = "Dhuhr",
  prayerTime = "12:47",
  pauseLabel = "Pause 3D",
  shape = "apple",
  allowSwitch = false,
  darkControls = false,
}: WatchModel3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [activeShape, setActiveShape] = useState<"apple" | "galaxy">(shape);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    setActiveShape(shape);
  }, [shape]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let setup: ReturnType<typeof setupStudioRenderer>;
    try {
      setup = setupStudioRenderer(container);
    } catch {
      return;
    }

    const { renderer, scene, pmrem, envTex } = setup;
    const initAspect = container.clientWidth / Math.max(container.clientHeight, 1);
    const camera = new THREE.PerspectiveCamera(33, initAspect, 0.1, 100);
    const watchTargetZ = (asp: number) =>
      Math.max(asp < 0.95 ? 11.2 : 9.8, 5.8 / (0.592 * Math.max(asp, 0.55)));
    camera.position.set(0, -0.18, watchTargetZ(initAspect));

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, -0.18, 0);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = Math.PI * 0.2;
    controls.maxPolarAngle = Math.PI * 0.8;

    let isDragging = false;
    controls.addEventListener("start", () => {
      isDragging = true;
    });
    controls.addEventListener("end", () => {
      isDragging = false;
    });

    const screenMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      toneMapped: false,
    });

    let liveTex: THREE.Texture | null = null;
    if (mode === "screenshot") {
      const loader = new THREE.TextureLoader();
      const imgPath =
        activeShape === "apple"
          ? "images/applewatch-artzikr.png"
          : "images/galaxywatch-zikr.png";
      loader.load(imgPath, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
        liveTex = tex;
        screenMat.map = tex;
        screenMat.needsUpdate = true;
      });
    } else {
      liveTex = createLiveWatchCanvasTexture(
        activeCount,
        prayerName,
        prayerTime
      );
      screenMat.map = liveTex;
      screenMat.needsUpdate = true;
    }

    const watchRoot =
      activeShape === "apple"
        ? buildAppleWatchModel(screenMat)
        : buildGalaxyWatchModel(screenMat);
    watchRoot.rotation.y = -0.26;
    watchRoot.rotation.x = 0.08;
    scene.add(watchRoot);

    // Subtle inclined golden Zikr halo positioned cleanly outside the watch perimeter
    const haloGroup = new THREE.Group();
    haloGroup.position.z = -0.45;
    haloGroup.rotation.x = 0.34;
    haloGroup.rotation.z = -0.18;
    scene.add(haloGroup);

    const beadGeo = new THREE.SphereGeometry(0.052, 16, 16);
    const beadGoldMat = new THREE.MeshStandardMaterial({
      color: 0xe0b854,
      metalness: 0.85,
      roughness: 0.2,
      emissive: 0x6b510d,
      emissiveIntensity: 0.4,
    });
    const beadSageMat = new THREE.MeshStandardMaterial({
      color: 0x264d39,
      metalness: 0.6,
      roughness: 0.3,
    });

    const haloRadius = 2.55;
    for (let i = 0; i < 33; i++) {
      const angle = (i / 33) * Math.PI * 2;
      const bead = new THREE.Mesh(
        beadGeo,
        i < activeCount ? beadGoldMat : beadSageMat
      );
      bead.position.set(
        Math.cos(angle) * haloRadius,
        Math.sin(angle) * haloRadius * 0.88,
        Math.sin(angle) * 0.42
      );
      haloGroup.add(bead);
    }

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      const asp = w / h;
      camera.aspect = asp;
      camera.position.z = watchTargetZ(asp);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!pausedRef.current && !isDragging) {
        watchRoot.position.y = Math.sin(t * 1.1) * 0.08;
        watchRoot.rotation.y = -0.24 + Math.sin(t * 0.55) * 0.16;
        haloGroup.rotation.z = -0.18 + t * 0.14;
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      controls.dispose();
      liveTex?.dispose();
      disposeObject3D(watchRoot);
      disposeObject3D(haloGroup);
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mode, activeCount, prayerName, prayerTime, activeShape]);

  return (
    <div className="az-3d-wrap">
      <div
        ref={containerRef}
        className="az-3d-canvas"
        aria-label="Art Zikr 3D Smartwatch"
      />
      <span className={`az-3d-hint ${darkControls ? "az-3d-hint--dark" : ""}`}>
        360°
      </span>
      {allowSwitch && (
        <div
          className={`az-3d-bar ${darkControls ? "az-3d-bar--dark" : ""}`}
          role="group"
          aria-label="Switch 3D watch model"
        >
          <button
            type="button"
            aria-pressed={activeShape === "apple"}
            onClick={() => setActiveShape("apple")}
          >
            Apple Watch
          </button>
          <button
            type="button"
            aria-pressed={activeShape === "galaxy"}
            onClick={() => setActiveShape("galaxy")}
          >
            Galaxy Watch 5
          </button>
        </div>
      )}
      <button
        type="button"
        className={`az-3d-pause ${darkControls ? "az-3d-pause--dark" : ""}`}
        aria-label={pauseLabel}
        aria-pressed={paused}
        onClick={() => setPaused((p) => !p)}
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

interface PhoneModel3DProps {
  pauseLabel?: string;
}

export function PhoneModel3D({ pauseLabel = "Pause 3D" }: PhoneModel3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile(768);
  const [paused, setPaused] = useState(false);
  const [device, setDevice] = useState<"duo" | "iphone" | "android">("duo");
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const activeDevice: "duo" | "iphone" | "android" =
    isMobile && device === "duo" ? "iphone" : device;

  useEffect(() => {
    if (isMobile && device === "duo") {
      setDevice("iphone");
    }
  }, [isMobile, device]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let setup: ReturnType<typeof setupStudioRenderer>;
    try {
      setup = setupStudioRenderer(container);
    } catch {
      return;
    }

    const { renderer, scene, pmrem, envTex } = setup;
    const initAspect = container.clientWidth / Math.max(container.clientHeight, 1);
    const camera = new THREE.PerspectiveCamera(32, initAspect, 0.1, 100);
    // Exact frustum fit for 4.83-unit tall phones + floating motion + clear margin above bottom switcher bar
    const targetZ = (asp: number) =>
      activeDevice === "duo"
        ? Math.max(10.8, 6.2 / (0.5735 * Math.max(asp, 0.75)))
        : Math.max(10.6, 3.4 / (0.5735 * Math.max(asp, 0.5)));
    camera.position.set(0, -0.22, targetZ(initAspect));

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, -0.22, 0);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = Math.PI * 0.2;
    controls.maxPolarAngle = Math.PI * 0.8;

    let isDragging = false;
    controls.addEventListener("start", () => {
      isDragging = true;
    });
    controls.addEventListener("end", () => {
      isDragging = false;
    });

    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    const loader = new THREE.TextureLoader();
    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    const makeScreenMat = (path: string) => {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        toneMapped: false,
      });
      loader.load(path, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = maxAniso;
        mat.map = tex;
        mat.needsUpdate = true;
      });
      return mat;
    };

    if (activeDevice === "iphone" || activeDevice === "duo") {
      const iphoneMat = makeScreenMat("images/iphone-home.png");
      const iphone = buildIPhoneProModel(iphoneMat);
      if (activeDevice === "duo") {
        iphone.position.set(-1.38, 0.06, 0.16);
        iphone.rotation.y = 0.22;
      } else {
        iphone.rotation.y = -0.22;
      }
      stageGroup.add(iphone);
    }

    if (activeDevice === "android" || activeDevice === "duo") {
      const androidMat = makeScreenMat("images/android-s24-home.png");
      const s24 = buildGalaxyS24UltraModel(androidMat);
      if (activeDevice === "duo") {
        s24.position.set(1.38, -0.06, -0.08);
        s24.rotation.y = -0.24;
      } else {
        s24.rotation.y = 0.22;
      }
      stageGroup.add(s24);
    }

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      const asp = w / h;
      camera.aspect = asp;
      camera.position.z = targetZ(asp);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!pausedRef.current && !isDragging) {
        stageGroup.position.y = Math.sin(t * 0.95) * 0.07;
        stageGroup.rotation.y = Math.sin(t * 0.45) * 0.14;
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      controls.dispose();
      disposeObject3D(stageGroup);
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [activeDevice]);

  return (
    <div className="az-3d-wrap">
      <div
        ref={containerRef}
        className="az-3d-canvas"
        aria-label="Art Zikr 3D iPhone 16 Pro and Samsung Galaxy S24 Ultra"
      />
      <span className="az-3d-hint">360°</span>
      <div
        className="az-3d-bar"
        role="group"
        aria-label="Switch 3D phone model"
      >
        {!isMobile && (
          <button
            type="button"
            className="az-desktop-only"
            aria-pressed={activeDevice === "duo"}
            onClick={() => setDevice("duo")}
          >
            iOS + Android
          </button>
        )}
        <button
          type="button"
          aria-pressed={activeDevice === "iphone"}
          onClick={() => setDevice("iphone")}
        >
          iPhone 16 Pro
        </button>
        <button
          type="button"
          aria-pressed={activeDevice === "android"}
          onClick={() => setDevice("android")}
        >
          Galaxy S24 Ultra
        </button>
      </div>
      <button
        type="button"
        className="az-3d-pause"
        aria-label={pauseLabel}
        aria-pressed={paused}
        onClick={() => setPaused((p) => !p)}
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
