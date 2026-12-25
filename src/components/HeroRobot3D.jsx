import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RotateCcw, Layers, Cpu } from "lucide-react";
import { buildCircuitronRover } from "../three/circuitronRobot";

export default function HeroRobot3D({ fullBleed = false }) {
  const containerRef = useRef(null);
  const labelRefs = useRef([]);
  const controlsApiRef = useRef(null);

  const [webglError, setWebglError] = useState(false);
  const [exploded, setExploded] = useState(false);
  const [activeAnchor, setActiveAnchor] = useState(null);
  const [anchorsData, setAnchorsData] = useState([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglError(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const dom = renderer.domElement;
    dom.style.display = "block";
    dom.style.width = "100%";
    dom.style.height = "100%";
    dom.style.touchAction = "pan-y";
    container.appendChild(dom);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xdae5ea, 16, 36);
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 200);
    const lookTarget = new THREE.Vector3(0, 1.25, 0);

    // Bright studio lighting for crisp white engineering workbench
    const hemi = new THREE.HemisphereLight(0xffffff, 0xd8e4eb, 1.9);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(11, 20, 13);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    Object.assign(keyLight.shadow.camera, {
      left: -10,
      right: 10,
      top: 10,
      bottom: -10,
      far: 50,
    });
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.radius = 3.5;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xf0f5f7, 0.9);
    fillLight.position.set(-10, 8, -10);
    scene.add(fillLight);

    // Cool blue-grey perspective grid (#AFC3CE) fading into #DAE5EA hero canvas + Circuitron blue axis
    const grid = new THREE.GridHelper(64, 64, 0xafc3ce, 0xafc3ce);
    grid.material.transparent = true;
    grid.material.opacity = 0.72;
    scene.add(grid);

    const makeAxis = (color, pts) => {
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity: 0.72,
      });
      return { line: new THREE.Line(geo, mat), geo, mat };
    };
    const axisX = makeAxis(0x1048aa, [
      new THREE.Vector3(-32, 0.01, 0),
      new THREE.Vector3(32, 0.01, 0),
    ]);
    const axisZ = makeAxis(0x29abe2, [
      new THREE.Vector3(0, 0.01, -32),
      new THREE.Vector3(0, 0.01, 32),
    ]);
    scene.add(axisX.line, axisZ.line);

    const shadowPlaneGeo = new THREE.PlaneGeometry(40, 40);
    const shadowPlaneMat = new THREE.ShadowMaterial({ opacity: 0.14 });
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.005;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    const rover = buildCircuitronRover();
    scene.add(rover.root);
    setAnchorsData(rover.anchors);

    let yaw = 0.68;
    let pitch = 0.42;
    let radius = 12.2;
    let targetYaw = yaw;
    let targetPitch = pitch;
    let targetRadius = radius;
    let explodeFactor = 0;
    let targetExplode = 0;
    let isDragging = false;
    let pointerDownX = 0;
    let pointerDownY = 0;
    let pointerMoved = false;
    let lastX = 0;
    let lastY = 0;
    let userInteracted = false;
    let isVisible = true;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const getBaseRadius = (w) => (w < 520 ? 17.5 : w >= 1024 ? 17.2 : 15.6);

    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      if (fullBleed && w >= 1024) {
        // Shift view offset so robot sits cleanly on the right side without touching left copy or clipping edges
        camera.setViewOffset(w, h, -w * 0.22, -h * 0.04, w, h);
      } else {
        camera.clearViewOffset();
      }

      const baseR = getBaseRadius(w);
      if (!userInteracted) {
        targetRadius = baseR;
        radius = baseR;
      }
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const onPointerDown = (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      isDragging = true;
      userInteracted = true;
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
      pointerMoved = false;
      lastX = e.clientX;
      lastY = e.clientY;
      dom.style.cursor = "grabbing";
      try {
        dom.setPointerCapture(e.pointerId);
      } catch {}
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      if (!pointerMoved && Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY) > 6) {
        pointerMoved = true;
      }
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      targetYaw -= dx * 0.0075;
      targetPitch = Math.max(0.18, Math.min(1.15, targetPitch + dy * 0.006));
    };

    const onPointerUp = (e) => {
      const wasClick = isDragging && !pointerMoved;
      isDragging = false;
      dom.style.cursor = "grab";
      try {
        dom.releasePointerCapture(e.pointerId);
      } catch {}
      if (wasClick) {
        targetExplode = targetExplode > 0.5 ? 0 : 1;
        setExploded(targetExplode > 0.5);
      }
    };

    dom.style.cursor = "grab";
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    controlsApiRef.current = {
      resetView: () => {
        userInteracted = false;
        targetYaw = 0.68;
        targetPitch = 0.42;
        targetRadius = getBaseRadius(container.clientWidth);
        targetExplode = 0;
        setExploded(false);
        setActiveAnchor(null);
      },
      toggleExplode: () => {
        targetExplode = targetExplode > 0.5 ? 0 : 1;
        setExploded(targetExplode > 0.5);
      },
      focusSubsystem: (id) => {
        userInteracted = true;
        if (id === "esp32") {
          targetYaw = 0.55;
          targetPitch = 0.58;
        } else if (id === "ultrasonic") {
          targetYaw = 1.25;
          targetPitch = 0.36;
        } else if (id === "driver") {
          targetYaw = -0.65;
          targetPitch = 0.48;
        } else if (id === "power") {
          targetYaw = -2.2;
          targetPitch = 0.46;
        }
        targetRadius = 12.6;
      },
    };

    const tmpWorld = new THREE.Vector3();
    let animId;
    let clock = 0;
    let lastTime = performance.now();

    const animate = (now) => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      if (!isVisible) return;

      clock += dt;

      if (!isDragging && !userInteracted && !reducedMotion) {
        targetYaw += dt * 0.14;
      }

      if (!reducedMotion) {
        rover.turretHead.rotation.y = Math.sin(clock * 1.15) * 0.45;
        rover.wheels.forEach((w) => {
          w.rotation.z -= dt * 0.45;
        });
        rover.root.position.y = Math.sin(clock * 1.6) * 0.03;
      }

      explodeFactor += (targetExplode - explodeFactor) * Math.min(1, dt * 6);
      rover.parts.forEach((part) => {
        const home = part.userData.homePos;
        const dir = part.userData.explodeDir;
        if (home && dir) {
          part.position.copy(home).addScaledVector(dir, explodeFactor * 1.3);
        }
      });

      yaw += (targetYaw - yaw) * Math.min(1, dt * 8);
      pitch += (targetPitch - pitch) * Math.min(1, dt * 8);
      radius += (targetRadius - radius) * Math.min(1, dt * 8);

      camera.position.set(
        lookTarget.x + radius * Math.cos(pitch) * Math.sin(yaw),
        lookTarget.y + radius * Math.sin(pitch),
        lookTarget.z + radius * Math.cos(pitch) * Math.cos(yaw)
      );
      camera.lookAt(lookTarget);

      renderer.render(scene, camera);

      const w = container.clientWidth;
      const h = container.clientHeight;
      const minXBound = fullBleed && w >= 1024 ? w * 0.44 : 12;
      rover.anchors.forEach((anchor, i) => {
        const el = labelRefs.current[i];
        if (!el) return;
        tmpWorld.copy(anchor.localPos);
        rover.root.localToWorld(tmpWorld);
        tmpWorld.project(camera);

        if (tmpWorld.z > 1) {
          el.style.opacity = "0";
          return;
        }
        const x = (tmpWorld.x * 0.5 + 0.5) * w;
        const y = (-tmpWorld.y * 0.5 + 0.5) * h;
        const halfW = (el.offsetWidth || 176) * 0.5;
        const halfH = (el.offsetHeight || 26) * 0.5;
        const clampedX = Math.max(minXBound + halfW, Math.min(w - halfW - 14, x));
        const clampedY = Math.max(halfH + 46, Math.min(h - halfH - 54, y));
        el.style.opacity = "1";
        el.style.transform = `translate3d(${clampedX - halfW}px, ${clampedY - halfH}px, 0)`;
      });
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      io.disconnect();
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      rover.disposables.forEach((d) => d.dispose?.());
      grid.geometry.dispose();
      grid.material.dispose();
      axisX.geo.dispose();
      axisX.mat.dispose();
      axisZ.geo.dispose();
      axisZ.mat.dispose();
      shadowPlaneGeo.dispose();
      shadowPlaneMat.dispose();
      renderer.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    };
  }, [fullBleed]);

  if (webglError) {
    return (
      <div className="relative h-[380px] sm:h-[460px] wb-panel flex flex-col items-center justify-center p-6 text-center space-y-4">
        <Cpu className="w-10 h-10 text-wb-orange" />
        <div className="space-y-1">
          <p className="font-brand font-bold text-lg text-wb-ink">
            CIRCUITRON PROTOTYPE ROVER
          </p>
          <p className="font-key text-xs text-wb-ink-3">
            ESP32 Controller · HC-SR04 Ultrasonic · L298N Driver · 2S Li-Ion
          </p>
        </div>
        <img
          src="/assets/gallery/smart-agro-rover-demonstration.webp"
          alt="Circuitron Autonomous Rover Prototype"
          className="max-h-52 rounded-xl object-contain"
        />
      </div>
    );
  }

  const selectedObj = anchorsData.find((a) => a.id === activeAnchor);

  return (
    <div className="relative w-full h-full min-h-[360px] sm:min-h-[460px] select-none overflow-hidden">
      {/* 3D WebGL Canvas */}
      <div
        ref={containerRef}
        className="absolute inset-0 w-full h-full"
        style={{
          maskImage:
            "radial-gradient(ellipse 92% 88% at 50% 52%, #000 68%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 92% 88% at 50% 52%, #000 68%, transparent 100%)",
        }}
      />

      {/* Projected 3D-to-2D Technical Annotation Labels (desktop/tablet; mobile uses dock below) */}
      <div className="pointer-events-none hidden sm:block absolute inset-0 overflow-hidden z-10">
        {anchorsData.map((anchor, idx) => {
          const isSelected = activeAnchor === anchor.id;
          return (
            <button
              key={anchor.id}
              ref={(el) => (labelRefs.current[idx] = el)}
              type="button"
              onClick={() => {
                setActiveAnchor(isSelected ? null : anchor.id);
                if (!isSelected) {
                  controlsApiRef.current?.focusSubsystem(anchor.id);
                }
              }}
              style={{ top: 0, left: 0 }}
              className={`pointer-events-auto absolute flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-key transition-all cursor-pointer ${
                isSelected
                  ? "bg-wb-orange text-white font-semibold shadow-[0_10px_22px_-8px_rgba(16,72,170,0.45)]"
                  : "bg-white/95 text-wb-ink shadow-[0_8px_18px_-8px_rgba(16,42,84,0.22)] hover:text-[#1048AA]"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                  isSelected ? "bg-white" : "bg-wb-orange"
                }`}
              />
              <span className="whitespace-nowrap">
                {anchor.code} / {anchor.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Top Right Controls: Explode & Reset */}
      <div className="absolute top-3 right-3 sm:right-4 z-20 flex items-center gap-2">
        <button
          type="button"
          onClick={() => controlsApiRef.current?.toggleExplode()}
          className={`px-3 py-1.5 rounded-xl text-xs font-ui font-semibold transition-all flex items-center gap-1.5 shadow-[0_8px_18px_-8px_rgba(16,42,84,0.18)] cursor-pointer ${
            exploded
              ? "bg-wb-orange text-white"
              : "bg-[#F0F5F7] text-wb-ink hover:bg-[#E8EFFA] hover:text-[#1048AA]"
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>{exploded ? "Assemble" : "Explode"}</span>
        </button>

        <button
          type="button"
          onClick={() => controlsApiRef.current?.resetView()}
          className="px-3 py-1.5 rounded-xl text-xs font-ui font-semibold bg-[#F0F5F7] text-wb-ink hover:bg-[#E8EFFA] hover:text-[#1048AA] transition-all flex items-center gap-1.5 shadow-[0_8px_18px_-8px_rgba(16,42,84,0.18)] cursor-pointer"
          title="Reset 3D Camera"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>

      {/* Mobile Subsystem Pills Strip (prevents label overlap on 390px screens) */}
      <div className="sm:hidden absolute bottom-12 left-3 right-3 z-20 flex flex-wrap gap-1.5 justify-center">
        {anchorsData.map((anchor) => {
          const isSelected = activeAnchor === anchor.id;
          return (
            <button
              key={`mob-${anchor.id}`}
              type="button"
              onClick={() => {
                setActiveAnchor(isSelected ? null : anchor.id);
                if (!isSelected) {
                  controlsApiRef.current?.focusSubsystem(anchor.id);
                }
              }}
              className={`px-2.5 py-1 rounded-full text-[9.5px] font-key shadow-wb-sm ${
                isSelected
                  ? "bg-wb-orange text-white font-semibold"
                  : "bg-white/95 text-wb-ink"
              }`}
            >
              {anchor.code} / {anchor.label.split(" ")[0]}
            </button>
          );
        })}
      </div>

      {/* Bottom Info & Orbit Hint */}
      <div className="pointer-events-none absolute bottom-4 left-4 right-4 sm:right-6 z-20 flex flex-wrap items-end justify-between gap-2">
        {selectedObj ? (
          <div
            className={`pointer-events-auto px-3.5 py-2.5 wb-panel max-w-xs space-y-0.5 ml-auto sm:ml-0 ${
              fullBleed ? "lg:ml-[46%]" : ""
            }`}
          >
            <div className="font-key text-[10px] text-wb-orange font-semibold">
              {selectedObj.code} / {selectedObj.label}
            </div>
            <div className="font-key text-[11px] text-wb-ink">
              {selectedObj.spec}
            </div>
          </div>
        ) : (
          <div className="hidden lg:block" />
        )}

        <div className="px-3 py-1 rounded-full bg-white/80 backdrop-blur-xs font-key text-[11px] text-wb-ink-3 ml-auto">
          {exploded
            ? "Drag to rotate · Click prototype to assemble"
            : "Drag to rotate · Click prototype to explode"}
        </div>
      </div>
    </div>
  );
}
