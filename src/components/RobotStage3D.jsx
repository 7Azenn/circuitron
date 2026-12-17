import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { buildRobotModel, MODEL_CAMERA_PRESETS } from "../three/robotModels";

const rand = (min, max) => min + Math.random() * (max - min);
const easeOutBack = (t) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;
const easeOutCubic = (t) => 1 - (1 - t) ** 3;
const clamp = (val, lo, hi) => Math.min(hi, Math.max(lo, val));

function detectQualityTier() {
  if (typeof window === "undefined") {
    return { enabled: true, dpr: 1.5, antialias: true, shadows: true, shadowMapSize: 1024 };
  }
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    if (!gl) {
      return { enabled: false, dpr: 1, antialias: false, shadows: false, shadowMapSize: 0 };
    }
    const ext = gl.getExtension("WEBGL_lose_context");
    if (ext) ext.loseContext();
    return {
      enabled: true,
      dpr: Math.min(window.devicePixelRatio || 1, 2),
      antialias: true,
      shadows: true,
      shadowMapSize: 1024,
    };
  } catch {
    return { enabled: false, dpr: 1, antialias: false, shadows: false, shadowMapSize: 0 };
  }
}

export default function RobotStage3D({
  model = "crawler",
  rebuildKey = 0,
  explodeKey = 0,
  resetKey = 0,
  onPhase,
  className = "",
}) {
  const containerRef = useRef(null);
  const controllerRef = useRef(null);
  const modelRef = useRef(model);
  const onPhaseRef = useRef(onPhase);
  onPhaseRef.current = onPhase;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const quality = detectQualityTier();
    if (!quality.enabled) {
      onPhaseRef.current?.("fallback");
      return;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: quality.antialias,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      onPhaseRef.current?.("fallback");
      return;
    }

    renderer.setPixelRatio(quality.dpr);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = quality.shadows;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const dom = renderer.domElement;
    dom.style.display = "block";
    dom.style.touchAction = "pan-y";
    dom.style.opacity = "0";
    dom.style.transition = "opacity 500ms ease";
    container.appendChild(dom);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 400);
    const lookTarget = new THREE.Vector3();

    // Bright studio lighting rig blending cleanly into #DAE5EA hero canvas
    scene.add(new THREE.HemisphereLight(0xffffff, 0xd8e4eb, 1.95));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.25);
    keyLight.position.set(14, 30, 14);
    keyLight.castShadow = quality.shadows;
    if (quality.shadows) {
      keyLight.shadow.mapSize.set(quality.shadowMapSize, quality.shadowMapSize);
    }
    Object.assign(keyLight.shadow.camera, {
      left: -26,
      right: 26,
      top: 26,
      bottom: -26,
      far: 80,
    });
    keyLight.shadow.radius = 4;
    keyLight.shadow.bias = -0.0006;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf0f5f7, 0.95);
    rimLight.position.set(-16, 12, -14);
    scene.add(rimLight);

    // Subtle blue-grey perspective grid matching #DAE5EA workbench
    const gridHelper = new THREE.GridHelper(180, 90, 0xafc3ce, 0xc3d4dd);
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.65;
    scene.add(gridHelper);

    const makeAxis = (color, pts) => {
      const mat = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity: 0.72,
      });
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      return { line: new THREE.Line(geo, mat), geo, mat };
    };
    const axisX = makeAxis(0x1048aa, [
      new THREE.Vector3(-90, 0.01, 0),
      new THREE.Vector3(90, 0.01, 0),
    ]);
    const axisZ = makeAxis(0x29abe2, [
      new THREE.Vector3(0, 0.01, -90),
      new THREE.Vector3(0, 0.01, 90),
    ]);
    scene.add(axisX.line, axisZ.line);

    const shadowGeo = new THREE.PlaneGeometry(180, 180);
    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.16 });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.005;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tmpVec = new THREE.Vector3();
    const tmpBox = new THREE.Box3();
    const localCenter = new THREE.Vector3();
    const boundsSize = new THREE.Vector3();
    const floatOrigin = new THREE.Vector3();
    const floatHalfExt = new THREE.Vector3();
    const camRight = new THREE.Vector3();
    const camFwd = new THREE.Vector3();

    let currentType = modelRef.current;
    let activeRobot = null;
    let partStates = [];
    let partMap = new Map();
    let preset = MODEL_CAMERA_PRESETS[currentType] || MODEL_CAMERA_PRESETS.crawler;
    let maxRight = 0;
    let maxFwd = 0;
    let phase = "loading";
    let animElapsed = 0;
    let yawOffset = 0;
    let pitchOffset = 0;
    let yawVel = 0;
    let lastDragTime = -10;
    let totalTime = 0;
    let revealed = false;
    let drag = null;

    const setPhase = (next) => {
      phase = next;
      onPhaseRef.current?.(next);
    };

    const startTransition = (targetPhase) => {
      for (const ps of partStates) {
        ps.fromP.copy(ps.obj.position);
        ps.fromQ.copy(ps.obj.quaternion);
      }
      animElapsed = 0;
      setPhase(targetPhase);
    };

    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      dom.style.width = `${w}px`;
      dom.style.height = `${h}px`;
      camera.aspect = w / h;

      const isWide = w >= 640;
      const dist =
        Math.max(boundsSize.x, boundsSize.y * 1.22, boundsSize.z) *
        (isWide ? preset.zoom : preset.zoom * 1.25);
      lookTarget.set(0, boundsSize.y * 0.46, 0);
      camera.position
        .set(...preset.dir)
        .normalize()
        .multiplyScalar(dist)
        .add(lookTarget);
      camera.lookAt(lookTarget);
      scene.fog = new THREE.Fog(0xdae5ea, dist + 8, dist + 55);
      camera.clearViewOffset();
      camera.updateProjectionMatrix();
    };

    const loadModel = (type) => {
      if (activeRobot) {
        scene.remove(activeRobot.root);
        activeRobot.disposables.forEach((d) => d.dispose());
      }
      currentType = type;
      preset = MODEL_CAMERA_PRESETS[type] || MODEL_CAMERA_PRESETS.crawler;
      activeRobot = buildRobotModel(type);

      const { root, parts } = activeRobot;
      scene.add(root);
      root.rotation.y = preset.yaw;
      yawOffset = 0;
      pitchOffset = 0;
      yawVel = 0;

      tmpBox.setFromObject(root);
      tmpBox.getCenter(localCenter);
      tmpBox.getSize(boundsSize);
      floatOrigin.set(0, boundsSize.y * 0.55 + 1.5, 0);
      floatHalfExt.set(
        boundsSize.x * 0.48 + 1.5,
        boundsSize.y * 0.42 + 2,
        boundsSize.z * 0.36 + 1.5
      );
      root.updateMatrixWorld(true);

      const invWorld = new THREE.Matrix4();
      const relMat = new THREE.Matrix4();
      const childBox = new THREE.Box3();

      partStates = parts.map((obj, idx) => {
        tmpBox.setFromObject(obj);
        const size = tmpBox.getSize(tmpVec);
        invWorld.copy(obj.matrixWorld).invert();
        const localBox = new THREE.Box3();
        obj.traverse((node) => {
          const geo = node.isMesh ? node.geometry : null;
          if (geo) {
            if (!geo.boundingBox) geo.computeBoundingBox();
            localBox.union(
              childBox.copy(geo.boundingBox).applyMatrix4(relMat.multiplyMatrices(invWorld, node.matrixWorld))
            );
          }
        });

        const pivotShift = localBox.getCenter(new THREE.Vector3());
        if (obj.isMesh) obj.geometry.translate(-pivotShift.x, -pivotShift.y, -pivotShift.z);
        for (const ch of obj.children) ch.position.sub(pivotShift);
        obj.position.add(
          pivotShift.clone().multiply(obj.scale).applyQuaternion(obj.quaternion)
        );
        obj.updateMatrixWorld(true);

        const boxH = localBox
          .getSize(new THREE.Vector3())
          .multiplyScalar(0.5)
          .max(new THREE.Vector3(0.08, 0.08, 0.08));
        const sc = obj.scale;
        const vol = Math.max(0.4, 8 * boxH.x * sc.x * boxH.y * sc.y * boxH.z * sc.z);

        return {
          boxC: new THREE.Vector3(),
          boxH,
          mass: idx === 0 ? vol * 25 : vol,
          c: new THREE.Vector3(),
          ax: [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()],
          h: [0, 0, 0],
          bound: 0,
          obj,
          homeP: obj.position.clone(),
          homeQ: obj.quaternion.clone(),
          fromP: new THREE.Vector3(),
          fromQ: new THREE.Quaternion(),
          vel: new THREE.Vector3(),
          spin: new THREE.Vector3(),
          anchor: new THREE.Vector3(),
          heavy: false,
          radius: Math.max(0.35, Math.max(size.x, size.y, size.z) * 0.42),
          delay: idx === 0 ? 0 : 0.1 + idx * (0.85 / parts.length),
        };
      });

      partMap = new Map();
      for (const ps of partStates) {
        ps.obj.traverse((node) => partMap.set(node, ps));
      }

      resize();

      if (reducedMotion) {
        setPhase("assembled");
        return;
      }

      for (const ps of partStates) {
        const dir = tmpVec.copy(ps.homeP).setY(0).normalize();
        if (dir.lengthSq() === 0) dir.set(rand(-1, 1), 0, rand(-1, 1)).normalize();
        ps.obj.position
          .copy(ps.homeP)
          .addScaledVector(dir, rand(7, 13))
          .add(new THREE.Vector3(rand(-3, 3), rand(3, 9), rand(-3, 3)));
        ps.obj.quaternion.setFromEuler(
          new THREE.Euler(rand(-1.4, 1.4), rand(-1.4, 1.4), rand(-1.4, 1.4))
        );
      }
      startTransition("assembling");
    };

    const clampAnchor = (ps) => {
      const a = ps.anchor;
      for (const axis of ["x", "y", "z"]) {
        a[axis] = clamp(a[axis], floatOrigin[axis] - floatHalfExt[axis], floatOrigin[axis] + floatHalfExt[axis]);
      }
      a.y = Math.max(a.y, ps.radius + 0.6);
      const d = tmpVec.copy(a).sub(floatOrigin);
      const fwdDot = d.dot(camFwd);
      const rightDot = d.dot(camRight);
      if (fwdDot > maxFwd * 0.5) a.addScaledVector(camFwd, -(fwdDot - maxFwd * 0.5));
      if (rightDot < -maxRight) a.addScaledVector(camRight, -maxRight - rightDot);
    };

    const updateOBB = (ps) => {
      const obj = ps.obj;
      obj.updateMatrix();
      const e = obj.matrix.elements;
      for (let i = 0; i < 3; i++) {
        const len = ps.ax[i].set(e[i * 4], e[i * 4 + 1], e[i * 4 + 2]).length();
        ps.ax[i].divideScalar(len || 1);
        ps.h[i] = ps.boxH.getComponent(i) * len;
      }
      ps.c.copy(ps.boxC).applyMatrix4(obj.matrix);
      ps.bound = Math.hypot(ps.h[0], ps.h[1], ps.h[2]);
    };

    const sepVec = new THREE.Vector3();
    const diffC = new THREE.Vector3();
    const axisScratch = new THREE.Vector3();
    const crossAxes = Array.from({ length: 9 }, () => new THREE.Vector3());
    const projRadius = (ps, axis) =>
      ps.h[0] * Math.abs(ps.ax[0].dot(axis)) +
      ps.h[1] * Math.abs(ps.ax[1].dot(axis)) +
      ps.h[2] * Math.abs(ps.ax[2].dot(axis));

    const testOBB = (a, b) => {
      diffC.copy(b.c).sub(a.c);
      let minPen = Infinity;
      const testAxis = (raw, weight) => {
        const len = raw.length();
        if (len < 1e-5) return true;
        axisScratch.copy(raw).divideScalar(len);
        const dist = diffC.dot(axisScratch);
        const pen = projRadius(a, axisScratch) + projRadius(b, axisScratch) - Math.abs(dist);
        if (pen <= 0) return false;
        if (pen * weight < minPen) {
          minPen = pen * weight;
          sepVec.copy(axisScratch).multiplyScalar(dist < 0 ? -1 : 1);
        }
        return true;
      };
      for (let i = 0; i < 3; i++) {
        if (!testAxis(a.ax[i], 1) || !testAxis(b.ax[i], 1)) return 0;
      }
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          if (!testAxis(crossAxes[i * 3 + j].crossVectors(a.ax[i], b.ax[j]), 1.08)) return 0;
        }
      }
      return minPen;
    };

    const resolveFloatingAnchors = () => {
      for (const ps of partStates) updateOBB(ps);
      const base = partStates[0];
      if (!base) return;
      const radii = partStates.map((ps) => ps.bound + 0.15);
      const baseAnchorCenter = base.c.clone().sub(base.obj.position).add(base.anchor);
      const delta = new THREE.Vector3();
      const closest = new THREE.Vector3();

      for (let iter = 0; iter < 60; iter++) {
        let moved = false;
        for (let i = 1; i < partStates.length; i++) {
          const pi = partStates[i];
          delta.copy(pi.anchor).sub(baseAnchorCenter);
          closest.copy(baseAnchorCenter);
          for (let a = 0; a < 3; a++) {
            closest.addScaledVector(base.ax[a], clamp(delta.dot(base.ax[a]), -base.h[a], base.h[a]));
          }
          delta.copy(pi.anchor).sub(closest);
          let dist = delta.length();
          if (dist < radii[i]) {
            if (dist < 1e-4) {
              delta.copy(pi.anchor).sub(baseAnchorCenter).setY(0.3);
              dist = delta.length() || 1;
            }
            pi.anchor.addScaledVector(delta, (radii[i] - dist) / dist);
            moved = true;
          }
          for (let j = i + 1; j < partStates.length; j++) {
            const pj = partStates[j];
            delta.copy(pj.anchor).sub(pi.anchor);
            const target = radii[i] + radii[j];
            dist = delta.length();
            if (dist < target) {
              if (dist < 1e-4) {
                delta.set(rand(-1, 1), rand(0, 1), rand(-1, 1));
                dist = delta.length() || 1;
              }
              delta.multiplyScalar((target - dist) / dist / 2);
              pi.anchor.sub(delta);
              pj.anchor.add(delta);
              moved = true;
            }
          }
        }
        for (let i = 1; i < partStates.length; i++) clampAnchor(partStates[i]);
        if (!moved) break;
      }
    };

    const explodeAt = (worldPoint) => {
      if (!activeRobot) return;
      const invQ = activeRobot.root.quaternion.clone().invert();
      camRight.setFromMatrixColumn(camera.matrixWorld, 0).applyQuaternion(invQ).normalize();
      camFwd.setFromMatrixColumn(camera.matrixWorld, 2).applyQuaternion(invQ).normalize();
      const maxDim = Math.max(boundsSize.x, boundsSize.z, boundsSize.y);
      maxRight = maxDim * 0.32;
      maxFwd = maxDim * 0.22;

      const localHit = activeRobot.root.worldToLocal(worldPoint.clone());
      const center = new THREE.Vector3(0, boundsSize.y * 0.5, 0);

      for (const ps of partStates) {
        const dir = tmpVec.copy(ps.obj.position).sub(localHit);
        const dist = dir.length();
        dir.normalize();
        const impulse = (2.4 + 4.5 * Math.exp(-dist / 6)) / (1 + ps.radius * 0.18);
        ps.vel
          .copy(dir)
          .multiplyScalar(impulse)
          .add(new THREE.Vector3(rand(-0.5, 0.5), rand(1.2, 2.6), rand(-0.5, 0.5)));
        ps.spin
          .set(rand(-1, 1), rand(-1, 1), rand(-1, 1))
          .normalize()
          .multiplyScalar(rand(0.8, 2.2));

        const outDir = ps.homeP.clone().sub(center);
        const fwd = outDir.dot(camFwd);
        if (fwd > 0) outDir.addScaledVector(camFwd, -fwd);
        if (outDir.lengthSq() < 0.01) outDir.copy(camRight).multiplyScalar(rand(-1, 1)).setY(0.6);
        outDir.normalize();

        ps.anchor
          .copy(ps.homeP)
          .addScaledVector(outDir, maxDim * 0.16 + ps.radius * 0.6)
          .add(new THREE.Vector3(0, maxDim * 0.1, 0));

        ps.heavy = ps === partStates[0];
        if (ps.heavy) {
          ps.vel.set(0, rand(1.4, 2.1), 0);
          ps.spin.set(rand(-0.12, 0.12), rand(-0.2, 0.2), rand(-0.12, 0.12));
          ps.anchor.copy(ps.homeP).add(new THREE.Vector3(0, Math.min(2.4, maxDim * 0.08), 0));
        }
      }
      resolveFloatingAnchors();
      setPhase("floating");
    };

    const solveCollisions = () => {
      const grabbed = drag?.mode === "grab" ? drag.part : null;
      const invMass = (ps) => (ps === grabbed ? 0 : 1 / ps.mass);
      const relVel = new THREE.Vector3();
      const torque = new THREE.Vector3();

      for (let pass = 0; pass < 3; pass++) {
        for (const ps of partStates) updateOBB(ps);
        for (const ps of partStates) {
          if (ps === grabbed) continue;
          const bottom =
            ps.c.y -
            (ps.h[0] * Math.abs(ps.ax[0].y) +
              ps.h[1] * Math.abs(ps.ax[1].y) +
              ps.h[2] * Math.abs(ps.ax[2].y));
          if (bottom < 0.05) {
            ps.obj.position.y += 0.05 - bottom;
            ps.c.y += 0.05 - bottom;
            if (ps.vel.y < 0) ps.vel.y = -ps.vel.y * 0.5;
          }
        }
        for (let i = 0; i < partStates.length; i++) {
          const a = partStates[i];
          for (let j = i + 1; j < partStates.length; j++) {
            const b = partStates[j];
            if (a.c.distanceToSquared(b.c) > (a.bound + b.bound) ** 2) continue;
            const pen = testOBB(a, b);
            if (pen <= 0) continue;
            const ma = invMass(a);
            const mb = invMass(b);
            const sum = ma + mb;
            if (sum === 0) continue;
            const step = pen / sum;
            a.obj.position.addScaledVector(sepVec, -step * ma);
            b.obj.position.addScaledVector(sepVec, step * mb);
            a.c.addScaledVector(sepVec, -step * ma);
            b.c.addScaledVector(sepVec, step * mb);
            if (!a.heavy) a.anchor.addScaledVector(sepVec, -step * ma * 0.4);
            if (!b.heavy) b.anchor.addScaledVector(sepVec, step * mb * 0.4);

            const vn = relVel.copy(b.vel).sub(a.vel).dot(sepVec);
            if (vn < 0) {
              const hard = vn < -1.5;
              const jImp = (-(1 + (hard ? 0.75 : 0)) * vn) / sum;
              a.vel.addScaledVector(sepVec, -jImp * ma);
              b.vel.addScaledVector(sepVec, jImp * mb);
              if (hard) {
                torque.crossVectors(sepVec, relVel).multiplyScalar(0.12);
                if (ma && !a.heavy) a.spin.addScaledVector(torque, -1);
                if (mb && !b.heavy) b.spin.addScaledVector(torque, 1);
              }
            }
            if (ma) {
              a.vel.multiplyScalar(0.97);
              a.spin.multiplyScalar(0.95);
            }
            if (mb) {
              b.vel.multiplyScalar(0.97);
              b.spin.multiplyScalar(0.95);
            }
          }
        }
      }
      for (const ps of partStates) {
        if (ps !== grabbed && !ps.heavy) clampAnchor(ps);
      }
    };

    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2();
    const hitPlanePoint = new THREE.Vector3();
    let hoverQueued = false;

    const raycastParts = (ev) => {
      if (!activeRobot) return null;
      const rect = dom.getBoundingClientRect();
      pointerNDC.set(
        ((ev.clientX - rect.left) / rect.width) * 2 - 1,
        -((ev.clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(pointerNDC, camera);
      return raycaster.intersectObjects(activeRobot.parts, true)[0] || null;
    };

    const onPointerDown = (ev) => {
      if (!activeRobot || (ev.pointerType === "mouse" && ev.button !== 0)) return;
      const hit = raycastParts(ev);
      drag = {
        id: ev.pointerId,
        x0: ev.clientX,
        y0: ev.clientY,
        x: ev.clientX,
        y: ev.clientY,
        moved: false,
        mode: "none",
        downHit: hit,
        samples: [],
      };
      if (phase === "floating" && hit) {
        const ps = partMap.get(hit.object);
        if (ps) {
          drag.mode = "grab";
          drag.part = ps;
          drag.plane = new THREE.Plane().setFromNormalAndCoplanarPoint(
            camera.getWorldDirection(new THREE.Vector3()),
            hit.point
          );
          drag.offset = ps.obj.getWorldPosition(new THREE.Vector3()).sub(hit.point);
          ps.vel.set(0, 0, 0);
        }
      } else if (phase === "assembled") {
        drag.mode = "rotate";
        yawVel = 0;
      }
      if (drag.mode !== "none") {
        try {
          dom.setPointerCapture(ev.pointerId);
        } catch {}
      }
    };

    const onPointerMove = (ev) => {
      if (drag && ev.pointerId === drag.id && activeRobot) {
        const dx = ev.clientX - drag.x;
        const dy = ev.clientY - drag.y;
        drag.x = ev.clientX;
        drag.y = ev.clientY;
        if (!drag.moved && Math.hypot(ev.clientX - drag.x0, ev.clientY - drag.y0) > 6) {
          drag.moved = true;
        }
        if (!drag.moved) return;
        if (drag.mode === "rotate") {
          yawOffset += dx * 0.009;
          pitchOffset = clamp(pitchOffset + dy * 0.004, -0.3, 0.35);
          yawVel = dx * 0.009 * 60;
          lastDragTime = totalTime;
          dom.style.cursor = "grabbing";
        } else if (drag.mode === "grab" && drag.part && drag.plane && drag.offset) {
          const rect = dom.getBoundingClientRect();
          pointerNDC.set(
            ((ev.clientX - rect.left) / rect.width) * 2 - 1,
            -((ev.clientY - rect.top) / rect.height) * 2 + 1
          );
          raycaster.setFromCamera(pointerNDC, camera);
          if (raycaster.ray.intersectPlane(drag.plane, hitPlanePoint)) {
            const localPos = activeRobot.root.worldToLocal(hitPlanePoint.add(drag.offset));
            drag.part.obj.position.copy(localPos);
            drag.samples.push({ p: localPos.clone(), t: performance.now() });
            if (drag.samples.length > 8) drag.samples.shift();
          }
          dom.style.cursor = "grabbing";
        }
        return;
      }

      if (ev.pointerType === "mouse" && !hoverQueued) {
        hoverQueued = true;
        requestAnimationFrame(() => {
          hoverQueued = false;
          const hit = !!raycastParts(ev);
          dom.style.cursor =
            phase === "assembled"
              ? hit
                ? "pointer"
                : "grab"
              : phase === "floating"
                ? "pointer"
                : "";
        });
      }
    };

    const onPointerUp = (ev) => {
      if (!drag || ev.pointerId !== drag.id) return;
      const current = drag;
      drag = null;
      dom.style.cursor = "";

      if (!current.moved && phase === "floating") {
        startTransition("rebuilding");
        return;
      }

      if (current.mode === "grab" && current.part) {
        const ps = current.part;
        const now = performance.now();
        const recent = current.samples.filter((s) => now - s.t < 140);
        if (current.moved && recent.length >= 2) {
          const first = recent[0];
          const last = recent[recent.length - 1];
          ps.vel
            .copy(last.p)
            .sub(first.p)
            .divideScalar(Math.max(0.016, (last.t - first.t) / 1000));
          if (ps.vel.length() > 40) ps.vel.setLength(40);
          ps.spin.set(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(1.6);
        }
        ps.anchor.copy(ps.obj.position).addScaledVector(ps.vel, 0.45);
        clampAnchor(ps);
        return;
      }

      if (!current.moved && phase === "assembled") {
        const hit = raycastParts(ev) || current.downHit;
        if (hit) explodeAt(hit.point);
      }
    };

    const onPointerCancel = (ev) => {
      if (drag && ev.pointerId === drag.id) drag = null;
    };

    dom.addEventListener("pointerdown", onPointerDown);
    dom.addEventListener("pointerup", onPointerUp);
    dom.addEventListener("pointermove", onPointerMove);
    dom.addEventListener("pointercancel", onPointerCancel);

    controllerRef.current = {
      explode: () => {
        if (phase === "assembled" && activeRobot) {
          const centerWorld = activeRobot.root.localToWorld(
            new THREE.Vector3(0, boundsSize.y * 0.45, 0)
          );
          explodeAt(centerWorld);
        }
      },
      rebuild: () => {
        if (phase === "floating") startTransition("rebuilding");
      },
      resetView: () => {
        yawOffset = 0;
        pitchOffset = 0;
        yawVel = 0;
        lastDragTime = totalTime - 3;
        if (phase === "floating") startTransition("rebuilding");
      },
      setModel: (nextType) => {
        if (nextType !== currentType) loadModel(nextType);
      },
    };

    const resizeObs = new ResizeObserver(resize);
    resizeObs.observe(container);
    loadModel(currentType);

    let inView = true;
    const visObs = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
    });
    visObs.observe(container);

    const clock = new THREE.Clock();
    const spinQuat = new THREE.Quaternion();
    const spinAxis = new THREE.Vector3();
    let rafId = 0;

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      const rawDt = clock.getDelta();
      const dt = Math.min(rawDt, 0.05);
      if (!inView || !activeRobot) return;

      totalTime += dt;
      const root = activeRobot.root;

      if (phase === "assembling" || phase === "rebuilding") {
        animElapsed += Math.min(rawDt, 0.25);
        const dur = phase === "assembling" ? 0.95 : 0.8;
        const stagger = phase === "assembling" ? 1 : 0.6;
        let done = true;
        for (const ps of partStates) {
          const p = Math.min(1, Math.max(0, (animElapsed - ps.delay * stagger) / dur));
          if (p < 1) done = false;
          ps.obj.position.lerpVectors(ps.fromP, ps.homeP, easeOutBack(p));
          ps.obj.quaternion.slerpQuaternions(ps.fromQ, ps.homeQ, easeOutCubic(p));
        }
        root.rotation.y += (preset.yaw + yawOffset - root.rotation.y) * Math.min(1, dt * 4);
        root.rotation.x += (pitchOffset - root.rotation.x) * Math.min(1, dt * 4);
        if (done) setPhase("assembled");
      } else if (phase === "assembled") {
        if (!drag || drag.mode !== "rotate") {
          yawOffset += yawVel * dt;
          yawVel *= 0.04 ** dt;
        }
        const swayFactor = clamp((totalTime - lastDragTime - 3) / 2, 0, 1);
        root.rotation.y = preset.yaw + yawOffset + Math.sin(totalTime * 0.35) * preset.sway * swayFactor;
        root.rotation.x = pitchOffset;
      } else if (phase === "floating") {
        partStates.forEach((ps, idx) => {
          if (drag?.mode === "grab" && drag.part === ps) return;
          const pos = ps.obj.position;
          pos.addScaledVector(ps.vel, dt);
          ps.vel.addScaledVector(tmpVec.copy(ps.anchor).sub(pos), 0.9 * dt);
          ps.vel.y += Math.sin(totalTime * 0.9 + idx * 1.7) * 0.35 * dt;
          ps.vel.multiplyScalar(0.4 ** dt);

          for (const ax of ["x", "y", "z"]) {
            const off = pos[ax] - floatOrigin[ax];
            const lim = floatHalfExt[ax];
            if (Math.abs(off) > lim) ps.vel[ax] -= Math.sign(off) * (Math.abs(off) - lim) * 6 * dt;
          }

          const rel = tmpVec.copy(pos).sub(floatOrigin);
          const rd = rel.dot(camRight);
          if (rd < -maxRight) ps.vel.addScaledVector(camRight, (-maxRight - rd) * 8 * dt);
          const fd = rel.dot(camFwd);
          if (fd > maxFwd) ps.vel.addScaledVector(camFwd, -(fd - maxFwd) * 8 * dt);

          const spLen = ps.spin.length();
          if (spLen > 1e-4) {
            spinAxis.copy(ps.spin).divideScalar(spLen);
            spinQuat.setFromAxisAngle(spinAxis, spLen * dt);
            ps.obj.quaternion.premultiply(spinQuat);
          }
          ps.spin.multiplyScalar(0.75 ** dt);
          if (spLen < (ps.heavy ? 0.06 : 0.2)) ps.spin.multiplyScalar(1.02);
        });
        solveCollisions();
      }

      renderer.render(scene, camera);
      if (!revealed) {
        revealed = true;
        dom.style.opacity = "1";
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      visObs.disconnect();
      dom.removeEventListener("pointerdown", onPointerDown);
      dom.removeEventListener("pointerup", onPointerUp);
      dom.removeEventListener("pointermove", onPointerMove);
      dom.removeEventListener("pointercancel", onPointerCancel);
      activeRobot?.disposables.forEach((d) => d.dispose());
      [
        gridHelper.geometry,
        gridHelper.material,
        axisX.geo,
        axisX.mat,
        axisZ.geo,
        axisZ.mat,
        shadowGeo,
        shadowMat,
      ].forEach((d) => d.dispose());
      renderer.dispose();
      dom.remove();
      controllerRef.current = null;
    };
  }, []);

  useEffect(() => {
    modelRef.current = model;
    controllerRef.current?.setModel(model);
  }, [model]);

  useEffect(() => {
    if (rebuildKey > 0) controllerRef.current?.rebuild();
  }, [rebuildKey]);

  useEffect(() => {
    if (explodeKey > 0) controllerRef.current?.explode();
  }, [explodeKey]);

  useEffect(() => {
    if (resetKey > 0) controllerRef.current?.resetView();
  }, [resetKey]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        maskImage:
          "radial-gradient(ellipse 92% 88% at 50% 52%, #000 68%, transparent 100%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 92% 88% at 50% 52%, #000 68%, transparent 100%)",
      }}
    />
  );
}
