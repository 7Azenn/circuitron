import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

function makeCanvasTex(width, height, drawFn) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  drawFn(canvas.getContext("2d"));
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createMaterials(disposables) {
  const track = (item) => {
    disposables.push(item);
    return item;
  };
  const std = (color, roughness = 0.42, metalness = 0.25) =>
    track(new THREE.MeshStandardMaterial({ color, roughness, metalness }));
  const addGeo = (geo) => track(geo);

  return { track, std, addGeo };
}

function drawSolarOled(ctx, azDeg, elDeg, modeTag) {
  ctx.fillStyle = "#061124";
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = "#38BDF8";
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 248, 120);

  ctx.fillStyle = "#38BDF8";
  ctx.font = "bold 18px monospace";
  ctx.fillText(`AZ:${String(azDeg).padStart(3, "0")}° EL:${String(elDeg).padStart(2, "0")}°`, 16, 44);
  ctx.fillStyle = "#C7F36B";
  ctx.font = "bold 17px monospace";
  ctx.fillText(modeTag, 16, 78);
  ctx.fillStyle = "#94A3B8";
  ctx.font = "13px monospace";
  ctx.fillText("ESP32 DUAL-AXIS TRACK", 16, 108);
}

function drawFireOled(ctx, tempC, alarm) {
  ctx.fillStyle = "#08121E";
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = alarm ? "#EF4444" : "#38BDF8";
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 248, 120);

  ctx.fillStyle = "#60A5FA";
  ctx.font = "bold 20px monospace";
  ctx.fillText(`Temp: ${tempC.toFixed(1)}°C`, 16, 44);
  ctx.fillStyle = alarm ? "#F87171" : "#4ADE80";
  ctx.font = "bold 19px monospace";
  ctx.fillText(alarm ? "Fire Detected!" : "System Armed", 16, 80);
  ctx.fillStyle = "#CBD5E1";
  ctx.font = "13px monospace";
  ctx.fillText(alarm ? "RELAY P5: ON · PUMP RUN" : "FLAME P8 · MQ2 NORMAL", 16, 108);
}

function drawArduinoTop(ctx) {
  ctx.fillStyle = "#165EA8";
  ctx.fillRect(0, 0, 256, 160);
  ctx.fillStyle = "#0F172A";
  ctx.fillRect(68, 52, 124, 34);
  ctx.fillStyle = "#E2E8F0";
  ctx.font = "bold 20px sans-serif";
  ctx.fillText("UNO", 18, 86);
  ctx.fillStyle = "#0F172A";
  ctx.fillRect(42, 8, 180, 14);
  ctx.fillRect(58, 138, 160, 14);
}

function drawEsp32Top(ctx) {
  ctx.fillStyle = "#161B22";
  ctx.fillRect(0, 0, 256, 128);
  ctx.fillStyle = "#CBD5E1";
  ctx.fillRect(156, 20, 76, 88);
  ctx.fillStyle = "#1E293B";
  ctx.font = "bold 16px monospace";
  ctx.fillText("ESP32", 166, 68);
  ctx.fillStyle = "#D4AF37";
  for (let i = 0; i < 12; i++) {
    ctx.fillRect(14 + i * 19, 8, 9, 10);
    ctx.fillRect(14 + i * 19, 110, 9, 10);
  }
}

/**
 * 1. Smart Dual-Axis Solar Tracking System
 * ESP32 + Arduino controller base, OLED status display, vertical mast,
 * Azimuth (E-W) & Elevation (Up-Down) servo gimbal, photovoltaic solar panel + 4x LDR sensors,
 * and an orbiting Sun target demonstrating Mode A (LDR), Mode B (Astronomical), and Hybrid tracking.
 */
export function buildSolarTracker() {
  const disposables = [];
  const helper = createMaterials(disposables);
  const { track, std, addGeo } = helper;

  const root = new THREE.Group();

  const baseMat = std(0x161b22, 0.46, 0.35);
  const alloyMat = std(0xcbd5e1, 0.25, 0.85);
  const servoMat = std(0x0f172a, 0.42, 0.28);
  const ldrFaceMat = std(0xd97706, 0.4, 0.15);
  const copperWireMat = std(0xd97706, 0.45, 0.3);
  const blueWireMat = std(0x1048aa, 0.45, 0.2);

  // 4 Machined leveling feet resting cleanly on ground y = 0
  const footGeo = addGeo(new THREE.CylinderGeometry(0.18, 0.22, 0.14, 18));
  for (const [fx, fz] of [
    [-1.35, -0.95],
    [1.35, -0.95],
    [-1.35, 0.95],
    [1.35, 0.95],
  ]) {
    const foot = new THREE.Mesh(footGeo, alloyMat);
    foot.position.set(fx, 0.07, fz);
    foot.castShadow = true;
    root.add(foot);
  }

  // Dark matte controller enclosure base
  const enclosure = new THREE.Mesh(
    addGeo(new RoundedBoxGeometry(3.15, 0.46, 2.3, 3, 0.08)),
    baseMat
  );
  enclosure.position.set(0, 0.36, 0);
  enclosure.castShadow = true;
  enclosure.receiveShadow = true;
  root.add(enclosure);

  // Front angled OLED housing & live dynamic canvas screen
  const oledCanvas = document.createElement("canvas");
  oledCanvas.width = 256;
  oledCanvas.height = 128;
  const oledCtx = oledCanvas.getContext("2d");
  drawSolarOled(oledCtx, 90, 42, "MODE: HYBRID A+B");
  const oledTex = track(new THREE.CanvasTexture(oledCanvas));
  oledTex.colorSpace = THREE.SRGBColorSpace;
  const oledScreenMat = track(
    new THREE.MeshBasicMaterial({ map: oledTex })
  );

  const oledBezel = new THREE.Mesh(
    addGeo(new RoundedBoxGeometry(1.18, 0.34, 0.14, 2, 0.03)),
    servoMat
  );
  oledBezel.position.set(0, 0.35, 1.15);
  oledBezel.rotation.x = -0.22;
  const oledFace = new THREE.Mesh(addGeo(new THREE.PlaneGeometry(1.04, 0.26)), oledScreenMat);
  oledFace.position.z = 0.075;
  oledBezel.add(oledFace);
  root.add(oledBezel);

  // Left controller: ESP32 DevKit + Arduino deck
  const espTex = track(makeCanvasTex(256, 128, drawEsp32Top));
  const espBoard = new THREE.Mesh(
    addGeo(new THREE.BoxGeometry(0.95, 0.06, 0.56)),
    track(new THREE.MeshStandardMaterial({ map: espTex, roughness: 0.38, metalness: 0.2 }))
  );
  espBoard.position.set(-0.92, 0.62, 0.25);
  espBoard.castShadow = true;
  root.add(espBoard);

  const unoTex = track(makeCanvasTex(256, 160, drawArduinoTop));
  const unoBoard = new THREE.Mesh(
    addGeo(new THREE.BoxGeometry(1.02, 0.06, 0.7)),
    track(new THREE.MeshStandardMaterial({ map: unoTex, roughness: 0.35, metalness: 0.18 }))
  );
  unoBoard.position.set(-0.88, 0.61, -0.52);
  unoBoard.castShadow = true;
  root.add(unoBoard);

  // Right deck: Motor Driver & Dual-Channel Servo Distribution Board
  const driverBoard = new THREE.Mesh(
    addGeo(new RoundedBoxGeometry(0.96, 0.1, 0.85, 2, 0.03)),
    std(0x0f295c, 0.4, 0.25)
  );
  driverBoard.position.set(0.92, 0.62, -0.15);
  driverBoard.castShadow = true;
  const heatsink = new THREE.Mesh(
    addGeo(new THREE.BoxGeometry(0.32, 0.18, 0.32)),
    alloyMat
  );
  heatsink.position.set(0, 0.14, 0);
  driverBoard.add(heatsink);
  root.add(driverBoard);

  // Wiring harness arcs from controller base up into the gimbal mast
  for (let i = 0; i < 3; i++) {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.55 + i * 0.6, 0.63, 0.18 - i * 0.16),
      new THREE.Vector3(-0.2 + i * 0.2, 1.12, 0.42),
      new THREE.Vector3(0.05, 1.62, 0.02),
    ]);
    const wire = new THREE.Mesh(
      addGeo(new THREE.TubeGeometry(curve, 16, 0.022, 8, false)),
      i % 2 === 0 ? copperWireMat : blueWireMat
    );
    root.add(wire);
  }

  // Brushed aluminum center mast
  const mastBaseCollar = new THREE.Mesh(
    addGeo(new THREE.CylinderGeometry(0.34, 0.4, 0.18, 24)),
    alloyMat
  );
  mastBaseCollar.position.set(0, 0.67, -0.1);
  root.add(mastBaseCollar);

  const mast = new THREE.Mesh(
    addGeo(new THREE.CylinderGeometry(0.16, 0.2, 1.18, 24)),
    alloyMat
  );
  mast.position.set(0, 1.32, -0.1);
  mast.castShadow = true;
  root.add(mast);

  // Azimuth Servo Housing (East-West yaw stage)
  const azimuthGroup = new THREE.Group();
  azimuthGroup.position.set(0, 1.94, -0.1);

  const azHousing = new THREE.Mesh(
    addGeo(new RoundedBoxGeometry(0.62, 0.38, 0.56, 2, 0.06)),
    servoMat
  );
  azHousing.castShadow = true;
  azimuthGroup.add(azHousing);

  // U-bracket supporting the elevation pitch servo & shaft
  const uBase = new THREE.Mesh(addGeo(new THREE.BoxGeometry(0.95, 0.1, 0.46)), alloyMat);
  uBase.position.y = 0.24;
  azimuthGroup.add(uBase);

  for (const side of [-0.42, 0.42]) {
    const arm = new THREE.Mesh(addGeo(new THREE.BoxGeometry(0.1, 0.56, 0.42)), alloyMat);
    arm.position.set(side, 0.48, 0);
    arm.castShadow = true;
    azimuthGroup.add(arm);
  }

  const elServoMotor = new THREE.Mesh(
    addGeo(new RoundedBoxGeometry(0.34, 0.36, 0.4, 2, 0.05)),
    servoMat
  );
  elServoMotor.position.set(0.58, 0.66, 0);
  elServoMotor.castShadow = true;
  azimuthGroup.add(elServoMotor);

  // Elevation Gimbal Pivot (Up-Down tilt stage)
  const elevationGroup = new THREE.Group();
  elevationGroup.position.set(0, 0.66, 0);

  const shaft = new THREE.Mesh(
    addGeo(new THREE.CylinderGeometry(0.07, 0.07, 1.04, 16)),
    alloyMat
  );
  shaft.rotation.z = Math.PI / 2;
  elevationGroup.add(shaft);

  // Framed Photovoltaic Solar Panel
  const solarTex = track(
    makeCanvasTex(512, 320, (ctx) => {
      ctx.fillStyle = "#08214F";
      ctx.fillRect(0, 0, 512, 320);
      ctx.strokeStyle = "rgba(186, 230, 253, 0.55)";
      ctx.lineWidth = 3;
      for (let x = 64; x < 512; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 320);
        ctx.stroke();
      }
      for (let y = 64; y < 320; y += 64) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(512, y);
        ctx.stroke();
      }
      ctx.strokeStyle = "#E2E8F0";
      ctx.lineWidth = 10;
      ctx.strokeRect(5, 5, 502, 310);
    })
  );
  const panelFrame = new THREE.Mesh(
    addGeo(new RoundedBoxGeometry(2.76, 0.1, 1.92, 2, 0.03)),
    alloyMat
  );
  panelFrame.position.y = 0.14;
  panelFrame.castShadow = true;

  const panelCells = new THREE.Mesh(
    addGeo(new THREE.BoxGeometry(2.58, 0.03, 1.74)),
    track(
      new THREE.MeshStandardMaterial({
        map: solarTex,
        roughness: 0.18,
        metalness: 0.45,
      })
    )
  );
  panelCells.position.y = 0.05;
  panelFrame.add(panelCells);
  elevationGroup.add(panelFrame);

  // 4x Quadrant LDR Light Sensors (East, West, North, South edges of solar panel)
  const ldrSockets = [
    [1.4, 0],
    [-1.4, 0],
    [0, 0.98],
    [0, -0.98],
  ];
  const ldrGlowMats = [];
  for (const [lx, lz] of ldrSockets) {
    const baffle = new THREE.Mesh(addGeo(new THREE.BoxGeometry(0.18, 0.18, 0.18)), servoMat);
    baffle.position.set(lx, 0.2, lz);
    const cellMat = std(0xd97706, 0.35, 0.15);
    ldrGlowMats.push(cellMat);
    const ldrDisc = new THREE.Mesh(
      addGeo(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 16)),
      cellMat
    );
    ldrDisc.position.y = 0.09;
    baffle.add(ldrDisc);
    elevationGroup.add(baffle);
  }

  azimuthGroup.add(elevationGroup);
  root.add(azimuthGroup);

  // Realistic layered Sun (solar photosphere core + glowing corona sprite + point light + volumetric beam)
  const sunGroup = new THREE.Group();

  const photosphereTex = track(
    makeCanvasTex(256, 256, (ctx) => {
      const grad = ctx.createRadialGradient(110, 106, 14, 128, 128, 128);
      grad.addColorStop(0, "#FFFDF4");
      grad.addColorStop(0.35, "#FDE047");
      grad.addColorStop(0.75, "#F59E0B");
      grad.addColorStop(1, "#EA580C");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 256, 256);

      // Subtle solar granulation cells for realistic photosphere texture
      for (let i = 0; i < 60; i++) {
        const x = (Math.sin(i * 12.9898) * 0.5 + 0.5) * 256;
        const y = (Math.cos(i * 78.233) * 0.5 + 0.5) * 256;
        const r = 6 + (i % 10);
        ctx.fillStyle = i % 2 === 0 ? "rgba(255,251,235,0.22)" : "rgba(234,88,12,0.18)";
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    })
  );

  const sunMat = track(
    new THREE.MeshStandardMaterial({
      map: photosphereTex,
      emissive: 0xf59e0b,
      emissiveMap: photosphereTex,
      emissiveIntensity: 1.65,
      roughness: 0.2,
    })
  );
  const sunCore = new THREE.Mesh(addGeo(new THREE.SphereGeometry(0.3, 32, 32)), sunMat);
  sunGroup.add(sunCore);

  // Soft solar corona & lens flare sprite visible cleanly on bright backgrounds
  const coronaTex = track(
    makeCanvasTex(256, 256, (ctx) => {
      const g = ctx.createRadialGradient(128, 128, 12, 128, 128, 126);
      g.addColorStop(0, "rgba(255, 252, 225, 0.96)");
      g.addColorStop(0.24, "rgba(253, 224, 71, 0.72)");
      g.addColorStop(0.52, "rgba(245, 158, 11, 0.34)");
      g.addColorStop(0.8, "rgba(234, 88, 12, 0.10)");
      g.addColorStop(1, "rgba(234, 88, 12, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 256, 256);

      // Subtle optical sunbeams
      ctx.save();
      ctx.translate(128, 128);
      for (let i = 0; i < 8; i++) {
        ctx.rotate(Math.PI / 4);
        const beam = ctx.createLinearGradient(0, -110, 0, 110);
        beam.addColorStop(0, "rgba(251, 191, 36, 0)");
        beam.addColorStop(0.5, "rgba(254, 240, 138, 0.35)");
        beam.addColorStop(1, "rgba(251, 191, 36, 0)");
        ctx.fillStyle = beam;
        ctx.fillRect(-3, -112, 6, 224);
      }
      ctx.restore();
    })
  );
  const coronaMat = track(
    new THREE.SpriteMaterial({
      map: coronaTex,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
    })
  );
  const sunCorona = new THREE.Sprite(coronaMat);
  sunCorona.scale.set(1.55, 1.55, 1);
  sunGroup.add(sunCorona);

  // Real dynamic PointLight from the Sun casting golden specular reflections across solar cells
  const sunPointLight = new THREE.PointLight(0xffd27d, 4.5, 16, 1.4);
  sunGroup.add(sunPointLight);
  root.add(sunGroup);

  // Drifting Overcast Cloud Bank (partially obscures Sun in overcast-cloud scenario)
  const cloudGroup = new THREE.Group();
  const cloudMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      emissive: 0x94a3b8,
      emissiveIntensity: 0.16,
      roughness: 0.95,
      metalness: 0.02,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    })
  );
  const cloudSpecs = [
    [-0.45, -0.08, 0.36, 0.28],
    [0.0, 0.06, 0.42, 0.34],
    [0.44, -0.05, 0.34, 0.26],
    [-0.22, -0.18, 0.28, 0.22],
    [0.24, -0.16, 0.3, 0.24],
    [-1.45, 0.18, 0.32, 0.22],
    [-1.12, 0.24, 0.38, 0.25],
    [1.25, 0.22, 0.3, 0.22],
  ];
  cloudSpecs.forEach(([cx, cy, cz, r]) => {
    const puff = new THREE.Mesh(addGeo(new THREE.SphereGeometry(r, 16, 14)), cloudMat);
    puff.scale.set(1.38, 0.72, 0.92);
    puff.position.set(cx, cy, cz);
    cloudGroup.add(puff);
  });
  cloudGroup.visible = false;
  root.add(cloudGroup);

  // Volumetric tapered sunlight beam shaft from Sun toward Solar Panel
  const beamTex = track(
    makeCanvasTex(64, 256, (ctx) => {
      const g = ctx.createLinearGradient(0, 0, 0, 256);
      g.addColorStop(0, "rgba(253, 224, 71, 0.36)");
      g.addColorStop(0.55, "rgba(251, 191, 36, 0.16)");
      g.addColorStop(1, "rgba(251, 191, 36, 0.03)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 64, 256);
    })
  );
  const rayMat = track(
    new THREE.MeshBasicMaterial({
      map: beamTex,
      transparent: true,
      opacity: 0.48,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  const sunBeam = new THREE.Mesh(
    addGeo(new THREE.CylinderGeometry(0.18, 0.95, 1, 20, 1, true)),
    rayMat
  );
  root.add(sunBeam);

  let currentAz = 0;
  let currentEl = 0.45;
  let phase = 0.9;
  let oledTimer = 0;

  return {
    root,
    updateExtra: (clock, dt, _speedScale, simState) => {
      const solarMode = simState?.solarMode || "hybrid";
      const scenario = simState?.scenarioId || "clear-sweep";

      // Sun angle driven by selected real-world weather / time-of-day scenario
      let targetIrradiance = 980;
      let targetCoronaOpacity = 0.92;
      let targetRayOpacity = 0.48;
      let targetCloudOpacity = 0;
      let targetLightIntensity = 4.6;
      let sunTintHex = 0xf59e0b;

      if (scenario === "morning-east") {
        phase += (0.22 * Math.PI - phase) * Math.min(1, dt * 3.5);
        targetIrradiance = 760;
        sunTintHex = 0xfbbf24;
      } else if (scenario === "sunset-west") {
        phase += (0.8 * Math.PI - phase) * Math.min(1, dt * 3.5);
        targetIrradiance = 520;
        sunTintHex = 0xea580c;
        targetCoronaOpacity = 0.88;
        targetRayOpacity = 0.36;
        targetLightIntensity = 3.2;
      } else if (scenario === "overcast-cloud") {
        phase = (clock * 0.24) % Math.PI;
        targetIrradiance = solarMode === "ldr" ? 275 : 310;
        targetCoronaOpacity = 0.45;
        targetRayOpacity = 0.14;
        targetCloudOpacity = 0.86;
        targetLightIntensity = 1.5;
        sunTintHex = 0xfde68a;
      } else {
        phase = (clock * 0.32) % Math.PI;
        targetIrradiance = 980;
      }

      coronaMat.opacity += (targetCoronaOpacity - coronaMat.opacity) * Math.min(1, dt * 4);
      rayMat.opacity += (targetRayOpacity - rayMat.opacity) * Math.min(1, dt * 4);
      cloudMat.opacity += (targetCloudOpacity - cloudMat.opacity) * Math.min(1, dt * 4);
      cloudGroup.visible = cloudMat.opacity > 0.02;
      sunPointLight.intensity += (targetLightIntensity - sunPointLight.intensity) * Math.min(1, dt * 4);
      sunMat.emissive.setHex(sunTintHex);

      // Well-framed sky arc so full Sun, Corona, and Clouds stay cleanly inside camera FOV
      const sunX = Math.cos(phase) * 3.15;
      const sunY = 2.55 + Math.sin(phase) * 1.25;
      const sunZ = 1.25 * Math.sin(phase) - 0.1;

      sunGroup.position.set(sunX, sunY, sunZ);
      sunCore.rotation.y = clock * 0.25;
      const coronaPulse = 1.48 + 0.1 * Math.sin(clock * 3.2);
      sunCorona.scale.set(coronaPulse, coronaPulse, 1);

      if (cloudGroup.visible) {
        cloudGroup.position.set(
          sunX + Math.sin(clock * 0.55) * 0.28,
          sunY - 0.16,
          sunZ + 0.38
        );
      }

      // Astronomical calculation vs LDR reactive tracking vs Hybrid
      const dx = sunX;
      const dz = sunZ - -0.1;
      const dy = sunY - 2.6;
      const rawYaw = Math.atan2(dx, dz);
      const rawTilt = Math.min(0.95, Math.max(0.18, Math.atan2(Math.hypot(dx, dz), dy)));

      let targetYaw = rawYaw;
      let targetTilt = rawTilt;
      if (solarMode === "ldr") {
        // Subtle live sensor hunting oscillation around peak irradiance
        targetYaw += Math.sin(clock * 2.2) * (scenario === "overcast-cloud" ? 0.11 : 0.04);
        targetTilt += Math.cos(clock * 1.9) * (scenario === "overcast-cloud" ? 0.08 : 0.03);
      } else if (solarMode === "astro") {
        // Discrete stepper-indexed astronomical angle increments
        const step = 0.05;
        targetYaw = Math.round(rawYaw / step) * step;
        targetTilt = Math.round(rawTilt / step) * step;
      }

      const trackRate = solarMode === "astro" ? 4.5 : 6.5;
      currentAz += (targetYaw - currentAz) * Math.min(1, dt * trackRate);
      currentEl += (targetTilt - currentEl) * Math.min(1, dt * trackRate);

      azimuthGroup.rotation.y = currentAz;
      elevationGroup.rotation.x = currentEl;

      // Orient volumetric sunlight shaft from Sun to Solar Panel center
      const panelPos = new THREE.Vector3(0, 2.75, -0.1);
      const sunPos = new THREE.Vector3(sunX, sunY, sunZ);
      const beamVec = sunPos.clone().sub(panelPos);
      const beamLen = Math.max(0.2, beamVec.length());
      sunBeam.position.copy(panelPos).addScaledVector(beamVec, 0.5);
      sunBeam.scale.set(1, beamLen, 1);
      sunBeam.quaternion.setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        beamVec.clone().normalize()
      );

      const azDeg = Math.round((1 - phase / Math.PI) * 180);
      const elDeg = Math.round(90 - (currentEl * 180) / Math.PI);
      const alignmentError = Math.abs(targetYaw - currentAz) + Math.abs(targetTilt - currentEl);
      const efficiency = Math.max(0.72, Math.min(0.99, 0.98 - alignmentError * 1.2));
      const irradianceScale = targetIrradiance / 980;
      const solarWatts = Number(
        ((18.4 * Math.sin(phase) * 0.55 + 10.2) * efficiency * irradianceScale).toFixed(1)
      );

      oledTimer += dt;
      if (oledTimer > 0.16) {
        oledTimer = 0;
        const modeTag =
          solarMode === "ldr"
            ? "MODE A: 4x LDR"
            : solarMode === "astro"
              ? "MODE B: ASTRO"
              : "HYBRID A+B LOCK";
        drawSolarOled(oledCtx, azDeg, elDeg, modeTag);
        oledTex.needsUpdate = true;
      }

      return {
        primaryMetric: { label: "AZIMUTH (E–W)", value: `${azDeg}°`, ratio: azDeg / 180 },
        secondaryMetric: { label: "ELEVATION (TILT)", value: `${elDeg}°`, ratio: elDeg / 90 },
        thirdMetric: { label: "SOLAR OUTPUT", value: `${solarWatts} W`, ratio: solarWatts / 22 },
        fourthMetric: {
          label: "IRRADIANCE",
          value: `${targetIrradiance} W/m²`,
          ratio: targetIrradiance / 1100,
        },
      };
    },
    disposables,
  };
}

/**
 * 2. FIREGUARD — Smart Automatic Fire Detection & Extinguishing System
 * Educational IoT fire safety prototype based on Arduino UNO / ESP32:
 * Red suppression cylinder, stainless OLED enclosure, Flame (Pin 8) + Smoke (MQ-2) + K-Type sensors,
 * Alternating Red (Pin 4) & Blue (Pin 3) alarm LEDs, 900/1200 Hz Buzzer (Pin 2),
 * Relay-controlled low-voltage DC water pump (Pin 5) with gravity-arcing water droplets onto a safe simulated LED flame.
 */
export function buildFireGuard() {
  const disposables = [];
  const helper = createMaterials(disposables);
  const { track, std, addGeo } = helper;

  const root = new THREE.Group();

  const boardMat = std(0xf1f5f9, 0.65, 0.05);
  const rubberMat = std(0x161b22, 0.85, 0.05);
  const tankRedMat = std(0xc81e1e, 0.28, 0.35);
  const steelMat = std(0xd0d7de, 0.25, 0.82);
  const brassMat = std(0xd99b26, 0.28, 0.85);
  const darkMat = std(0x1e293b, 0.48, 0.3);

  // 4 corner rubber pads resting at y = 0
  const padGeo = addGeo(new THREE.CylinderGeometry(0.16, 0.18, 0.1, 16));
  for (const [px, pz] of [
    [-1.85, -1.15],
    [1.85, -1.15],
    [-1.85, 1.15],
    [1.85, 1.15],
  ]) {
    const pad = new THREE.Mesh(padGeo, rubberMat);
    pad.position.set(px, 0.05, pz);
    root.add(pad);
  }

  // Educational Lab Baseboard
  const basePlate = new THREE.Mesh(
    addGeo(new RoundedBoxGeometry(4.2, 0.14, 2.7, 2, 0.04)),
    boardMat
  );
  basePlate.position.set(0, 0.16, 0);
  basePlate.castShadow = true;
  basePlate.receiveShadow = true;
  root.add(basePlate);

  // Red FIREGUARD Suppression Tank Cylinder (Left-Rear)
  const cylinderTex = track(
    makeCanvasTex(256, 256, (ctx) => {
      ctx.fillStyle = "#C81E1E";
      ctx.fillRect(0, 0, 256, 256);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "bold 32px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("FIREGUARD", 128, 124);
      ctx.font = "bold 18px monospace";
      ctx.fillText("IOT SUPPRESSION", 128, 156);
    })
  );
  const cylinder = new THREE.Mesh(
    addGeo(new THREE.CylinderGeometry(0.45, 0.45, 1.48, 28)),
    track(new THREE.MeshStandardMaterial({ map: cylinderTex, roughness: 0.28, metalness: 0.35 }))
  );
  cylinder.position.set(-1.3, 0.97, -0.5);
  cylinder.rotation.y = -Math.PI / 2;
  cylinder.castShadow = true;
  root.add(cylinder);

  const tankDome = new THREE.Mesh(
    addGeo(new THREE.SphereGeometry(0.45, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2)),
    tankRedMat
  );
  tankDome.position.set(-1.3, 1.71, -0.5);
  root.add(tankDome);

  const valveStem = new THREE.Mesh(addGeo(new THREE.CylinderGeometry(0.08, 0.1, 0.28, 16)), brassMat);
  valveStem.position.set(-1.3, 2.22, -0.5);
  root.add(valveStem);

  // Stainless Control Enclosure with live OLED Display + ESP32 Wi-Fi Antenna
  const controlBox = new THREE.Mesh(
    addGeo(new RoundedBoxGeometry(1.06, 0.86, 0.72, 2, 0.05)),
    steelMat
  );
  controlBox.position.set(-0.32, 0.72, -0.45);
  controlBox.castShadow = true;

  const fireOledCanvas = document.createElement("canvas");
  fireOledCanvas.width = 256;
  fireOledCanvas.height = 128;
  const fireOledCtx = fireOledCanvas.getContext("2d");
  drawFireOled(fireOledCtx, 68.5, true);
  const fireOledTex = track(new THREE.CanvasTexture(fireOledCanvas));
  fireOledTex.colorSpace = THREE.SRGBColorSpace;

  const oledScreen = new THREE.Mesh(
    addGeo(new THREE.PlaneGeometry(0.84, 0.44)),
    track(new THREE.MeshBasicMaterial({ map: fireOledTex }))
  );
  oledScreen.position.set(0, 0.04, 0.37);
  controlBox.add(oledScreen);

  const antenna = new THREE.Mesh(addGeo(new THREE.CylinderGeometry(0.025, 0.03, 0.62, 12)), darkMat);
  antenna.position.set(-0.32, 0.72, -0.15);
  controlBox.add(antenna);
  root.add(controlBox);

  // Arduino UNO + Relay Module (Pin 5) on baseboard
  const unoTex = track(makeCanvasTex(256, 160, drawArduinoTop));
  const unoBoard = new THREE.Mesh(
    addGeo(new THREE.BoxGeometry(0.95, 0.06, 0.64)),
    track(new THREE.MeshStandardMaterial({ map: unoTex, roughness: 0.35, metalness: 0.18 }))
  );
  unoBoard.position.set(0.15, 0.26, 0.45);
  unoBoard.castShadow = true;
  root.add(unoBoard);

  // Twin 7.4V Battery Pack
  const battMat = std(0xeab308, 0.45, 0.2);
  const battery = new THREE.Mesh(addGeo(new RoundedBoxGeometry(0.55, 0.18, 0.36, 2, 0.03)), battMat);
  battery.position.set(-1.35, 0.32, 0.65);
  battery.castShadow = true;
  root.add(battery);

  // Relay Board (Pin 5) with active status LED
  const relayBoard = new THREE.Mesh(addGeo(new THREE.BoxGeometry(0.56, 0.06, 0.44)), std(0x1e40af, 0.4));
  relayBoard.position.set(0.28, 0.26, -0.58);
  const relayCube = new THREE.Mesh(addGeo(new THREE.BoxGeometry(0.26, 0.24, 0.22)), std(0x2563eb, 0.35));
  relayCube.position.set(0, 0.15, 0);
  relayBoard.add(relayCube);
  const relayLedMat = track(
    new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x22c55e, emissiveIntensity: 1.5 })
  );
  const relayLed = new THREE.Mesh(addGeo(new THREE.SphereGeometry(0.035, 10, 10)), relayLedMat);
  relayLed.position.set(0.18, 0.06, 0.12);
  relayBoard.add(relayLed);
  root.add(relayBoard);

  // Center Sensor, Buzzer & Alternating Red/Blue LED Alarm Mast (Code Final.txt pins 2, 3, 4, 8)
  const mastPole = new THREE.Mesh(addGeo(new THREE.BoxGeometry(0.14, 1.25, 0.12)), boardMat);
  mastPole.position.set(0.45, 0.85, 0.02);
  mastPole.castShadow = true;
  root.add(mastPole);

  const headBar = new THREE.Mesh(addGeo(new RoundedBoxGeometry(0.78, 0.26, 0.14, 2, 0.03)), boardMat);
  headBar.position.set(0.45, 1.48, 0.02);
  headBar.castShadow = true;
  root.add(headBar);

  // Pin 4 Red LED & Pin 3 Blue LED
  const redLedMat = track(
    new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 0.2 })
  );
  const blueLedMat = track(
    new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x3b82f6, emissiveIntensity: 0.2 })
  );
  const redLed = new THREE.Mesh(addGeo(new THREE.SphereGeometry(0.075, 16, 16)), redLedMat);
  redLed.position.set(0.22, 1.49, 0.1);
  const blueLed = new THREE.Mesh(addGeo(new THREE.SphereGeometry(0.075, 16, 16)), blueLedMat);
  blueLed.position.set(0.68, 1.49, 0.1);
  const piezoBuzzer = new THREE.Mesh(addGeo(new THREE.CylinderGeometry(0.09, 0.09, 0.07, 18)), darkMat);
  piezoBuzzer.rotation.x = Math.PI / 2;
  piezoBuzzer.position.set(0.45, 1.49, 0.09);
  root.add(redLed, blueLed, piezoBuzzer);

  // Pin 8 Flame Sensor facing forward toward the Safe Simulated Flame Zone
  const flameSensorPcb = new THREE.Mesh(addGeo(new THREE.BoxGeometry(0.1, 0.28, 0.16)), tankRedMat);
  flameSensorPcb.position.set(0.45, 0.88, 0.08);
  const irDiode = new THREE.Mesh(addGeo(new THREE.CylinderGeometry(0.04, 0.04, 0.12, 14)), darkMat);
  irDiode.rotation.z = Math.PI / 2;
  irDiode.position.set(0.09, 0, 0);
  flameSensorPcb.add(irDiode);
  root.add(flameSensorPcb);

  // MQ-2 Smoke Sensor Drum on mast top
  const mq2Cap = new THREE.Mesh(addGeo(new THREE.CylinderGeometry(0.11, 0.11, 0.16, 18)), steelMat);
  mq2Cap.position.set(0.45, 1.69, 0.02);
  root.add(mq2Cap);

  // Translucent Rear Water Reservoir & Submerged DC Water Pump + Silicone Hose -> Brass Nozzle
  const tankWallMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xbae6fd,
      transparent: true,
      opacity: 0.42,
      roughness: 0.15,
    })
  );
  const waterTank = new THREE.Mesh(addGeo(new RoundedBoxGeometry(0.75, 0.65, 0.65, 2, 0.04)), tankWallMat);
  waterTank.position.set(-0.78, 0.56, 0.65);
  root.add(waterTank);

  const waterFill = new THREE.Mesh(
    addGeo(new THREE.BoxGeometry(0.67, 0.42, 0.57)),
    track(
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.52,
        roughness: 0.1,
      })
    )
  );
  waterFill.position.set(-0.78, 0.46, 0.65);
  root.add(waterFill);

  const subPump = new THREE.Mesh(addGeo(new THREE.CylinderGeometry(0.1, 0.1, 0.28, 16)), boardMat);
  subPump.position.set(-0.78, 0.42, 0.65);
  root.add(subPump);

  // Silicone Pump Tubing from Tank/Cylinder -> Brass Nozzle Bracket
  const hoseCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.78, 0.72, 0.65),
    new THREE.Vector3(-0.35, 1.35, 0.52),
    new THREE.Vector3(0.45, 1.24, 0.42),
    new THREE.Vector3(0.78, 1.05, 0.32),
  ]);
  const hose = new THREE.Mesh(
    addGeo(new THREE.TubeGeometry(hoseCurve, 24, 0.035, 10, false)),
    track(new THREE.MeshStandardMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.78 }))
  );
  root.add(hose);

  // Brass Spray Nozzle aimed rightwards (+X) toward Catch Basin & Safe LED Flame Prop
  const nozzle = new THREE.Mesh(addGeo(new THREE.CylinderGeometry(0.05, 0.08, 0.24, 16)), brassMat);
  nozzle.rotation.z = -Math.PI / 2.35;
  nozzle.position.set(0.84, 1.02, 0.28);
  nozzle.castShadow = true;
  root.add(nozzle);

  // Catch Basin + Safe Simulated LED Flame Prop (Educational Safe Demo Zone on +X)
  const basin = new THREE.Mesh(addGeo(new RoundedBoxGeometry(1.15, 0.26, 0.95, 2, 0.05)), tankWallMat);
  basin.position.set(1.48, 0.36, 0.28);
  root.add(basin);

  const ledPuck = new THREE.Mesh(addGeo(new THREE.CylinderGeometry(0.24, 0.28, 0.1, 20)), darkMat);
  ledPuck.position.set(1.48, 0.29, 0.28);
  root.add(ledPuck);

  const flameMatOuter = track(
    new THREE.MeshStandardMaterial({
      color: 0xf97316,
      emissive: 0xea580c,
      emissiveIntensity: 2.2,
      transparent: true,
      opacity: 0.88,
    })
  );
  const flameMatInner = track(
    new THREE.MeshStandardMaterial({
      color: 0xfde047,
      emissive: 0xfacc15,
      emissiveIntensity: 2.5,
    })
  );
  const flameOuter = new THREE.Mesh(addGeo(new THREE.ConeGeometry(0.18, 0.56, 14)), flameMatOuter);
  flameOuter.position.set(1.48, 0.58, 0.28);
  const flameInner = new THREE.Mesh(addGeo(new THREE.ConeGeometry(0.09, 0.36, 12)), flameMatInner);
  flameInner.position.set(1.48, 0.48, 0.28);
  root.add(flameOuter, flameInner);

  // Gravity-integrated water spray droplets
  const dropletCount = 26;
  const dropletGeo = addGeo(new THREE.SphereGeometry(0.036, 8, 8));
  const dropletMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.6,
      transparent: true,
      opacity: 0.85,
    })
  );
  const droplets = [];
  for (let i = 0; i < dropletCount; i++) {
    const d = new THREE.Mesh(dropletGeo, dropletMat);
    d.visible = false;
    root.add(d);
    droplets.push({
      mesh: d,
      vx: 0,
      vy: 0,
      vz: 0,
      life: (i / dropletCount) * 0.6,
    });
  }

  let fireLevel = 1.0; // 1 = full simulated LED fire, 0 = extinguished
  let tempC = 68.5;
  let oledTimer = 0;
  let autoCycle = 0;

  return {
    root,
    updateExtra: (clock, dt, _speedScale, simState) => {
      const scenario = simState?.scenarioId || "active-flame";

      // Allow manual flame trigger/reset or scenario-based state control
      if (simState?.consumeFireTrigger?.()) {
        fireLevel = 1.0;
        tempC = 71.4;
        autoCycle = 0;
      } else if (simState?.consumeFireReset?.() || scenario === "safe-standby") {
        fireLevel = 0;
        tempC += (27.4 - tempC) * Math.min(1, dt * 4);
        autoCycle = 0;
      } else if (scenario === "thermal-spike") {
        fireLevel = Math.max(fireLevel, 0.72);
        tempC = 68.5 + Math.sin(clock * 3) * 1.8;
      } else if (scenario === "pump-cooling") {
        fireLevel = Math.max(0.35, fireLevel - dt * 0.08);
        tempC = 44 + fireLevel * 24;
      }

      const alarmOn = scenario !== "safe-standby" && fireLevel > 0.14;

      if (scenario === "active-flame") {
        if (alarmOn) {
          fireLevel = Math.max(0, fireLevel - dt * 0.15);
          tempC = 27.4 + fireLevel * 43.0;
        } else {
          tempC += (27.4 - tempC) * Math.min(1, dt * 2.5);
          autoCycle += dt;
          if (autoCycle > 3.2) {
            autoCycle = 0;
            fireLevel = 1.0;
            tempC = 69.2;
          }
        }
      }

      // Simulated LED flame visual scaling
      flameOuter.visible = fireLevel > 0.04 && scenario !== "safe-standby";
      flameInner.visible = fireLevel > 0.04 && scenario !== "safe-standby";
      const flicker = 1 + 0.12 * Math.sin(clock * 22);
      flameOuter.scale.set(
        fireLevel * 1.05,
        Math.max(0.05, fireLevel * flicker),
        fireLevel * 1.05
      );
      flameInner.scale.set(fireLevel, Math.max(0.05, fireLevel * flicker), fireLevel);

      // Exact Code Final.txt 500ms Alternating LED & Buzzer (900Hz / 1200Hz) logic
      const halfSecPhase = Math.floor(clock * 2) % 2 === 0;
      if (alarmOn) {
        redLedMat.emissiveIntensity = halfSecPhase ? 2.8 : 0.15;
        blueLedMat.emissiveIntensity = halfSecPhase ? 0.15 : 2.8;
        relayLedMat.emissiveIntensity = 2.4;
      } else {
        redLedMat.emissiveIntensity = 0.08;
        blueLedMat.emissiveIntensity = 0.08;
        relayLedMat.emissiveIntensity = 0.35;
      }
      const buzzerHz = alarmOn ? (halfSecPhase ? 900 : 1200) : 0;

      // Water spray droplets arcing smoothly from brass nozzle (Pin 5 Relay active)
      const nozzleOrigin = new THREE.Vector3(0.95, 0.96, 0.28);
      for (let i = 0; i < droplets.length; i++) {
        const dp = droplets[i];
        dp.life += dt;
        if (alarmOn && dp.life >= 0.45) {
          dp.life = 0;
          dp.mesh.position.copy(nozzleOrigin);
          const jitter = ((i % 5) - 2) * 0.12;
          dp.vx = 1.9 + (i % 3) * 0.14;
          dp.vy = 0.75 + Math.abs(jitter) * 0.25;
          dp.vz = jitter * 0.4;
          dp.mesh.visible = true;
        }
        if (dp.mesh.visible) {
          dp.vy -= 9.81 * dt * 0.35;
          dp.mesh.position.x += dp.vx * dt;
          dp.mesh.position.y += dp.vy * dt;
          dp.mesh.position.z += dp.vz * dt;
          if (dp.mesh.position.y <= 0.32 || dp.mesh.position.x > 2.25) {
            dp.mesh.visible = alarmOn;
            if (alarmOn) {
              dp.mesh.position.copy(nozzleOrigin);
              dp.vx = 1.9 + (i % 3) * 0.14;
              dp.vy = 0.75;
            } else {
              dp.mesh.visible = false;
            }
          }
        }
      }

      oledTimer += dt;
      if (oledTimer > 0.16) {
        oledTimer = 0;
        drawFireOled(fireOledCtx, tempC, alarmOn);
        fireOledTex.needsUpdate = true;
      }

      return {
        primaryMetric: {
          label: "TEMP SENSOR",
          value: `${tempC.toFixed(1)} °C`,
          ratio: Math.min(1, tempC / 80),
        },
        secondaryMetric: {
          label: "BUZZER (PIN 2)",
          value: alarmOn ? `${buzzerHz} Hz` : "IDLE",
          ratio: alarmOn ? buzzerHz / 1400 : 0.06,
        },
        thirdMetric: {
          label: "PUMP RELAY (P5)",
          value: alarmOn ? "ACTIVE · ON" : "STANDBY",
          ratio: alarmOn ? 0.95 : 0.08,
        },
        fourthMetric: {
          label: "FLAME SENSOR (P8)",
          value: alarmOn ? "DETECTED" : "CLEAR",
          ratio: alarmOn ? 0.95 : 0.12,
        },
      };
    },
    disposables,
  };
}

export const SIM_PROJECTS = [
  {
    id: "dual-axis-solar-tracker",
    label: "Dual-Axis Solar Tracker",
    shortName: "Smart Dual-Axis Solar Tracker",
    projectTitle: "Smart Dual-Axis Solar Tracking System",
    category: "Renewable IoT · ESP32 + 4× LDR",
    controllerTag: "ESP32 · Dual-Servo",
    tagline:
      "Automatically adjusts horizontal Azimuth (East–West) and vertical Elevation (Up–Down) servo angles to follow the Sun continuously.",
    footerSpec: "Dual-axis PWM servo tracking · Mode A (4× LDR) + Mode B (Astronomical)",
    supportsSolarModes: true,
    scenariosTitle: "Sunlight & Sky Condition",
    scenarios: [
      {
        id: "clear-sweep",
        name: "Clear Day Sweep",
        detail: "Full E → W cycle · 980 W/m²",
        badge: "Sun: Clear Day Sweep (980 W/m²)",
        floorColor: 0xf0f5f7,
        dot: "#F59E0B",
      },
      {
        id: "morning-east",
        name: "Morning East (08:30)",
        detail: "Low East tilt · 760 W/m²",
        badge: "Sun: Morning East (760 W/m²)",
        floorColor: 0xf2f6f9,
        dot: "#0EA5E9",
      },
      {
        id: "overcast-cloud",
        name: "Overcast / Cloudy",
        detail: "Diffuse sky · 310 W/m²",
        badge: "Sun: Overcast Cloud (310 W/m²)",
        floorColor: 0xe9eff3,
        dot: "#64748B",
      },
      {
        id: "sunset-west",
        name: "Afternoon West (17:00)",
        detail: "Low West sunset · 520 W/m²",
        badge: "Sun: Afternoon West (520 W/m²)",
        floorColor: 0xf5f2ed,
        dot: "#EA580C",
      },
    ],
    builder: buildSolarTracker,
    architecture: [
      { step: "01", title: "Four LDR Sensors", detail: "Detect sunlight intensity from 4 directions" },
      { step: "02", title: "ESP32 Microcontroller", detail: "Computes sun vector & delta error" },
      { step: "03", title: "Azimuth + Elevation Motors", detail: "Drives E–W rotation & Up–Down tilt" },
      { step: "04", title: "Solar Panel Repositions", detail: "Locks perpendicular for peak energy" },
    ],
    components: [
      { component: "ESP32 Dev Board", purpose: "Main controller" },
      { component: "Arduino Uno (optional)", purpose: "Additional controller" },
      { component: "4 × LDR Sensors", purpose: "Detect sunlight direction" },
      { component: "2 × Servo Motors", purpose: "Move the panel (Azimuth & Elevation)" },
      { component: "Solar Panel", purpose: "Generate electricity" },
      { component: "Motor Driver", purpose: "Control high-power motors" },
      { component: "OLED Display", purpose: "Show tracking status" },
      { component: "RTC Module (optional)", purpose: "Time-based sun tracking" },
    ],
    modes: [
      {
        id: "hybrid",
        label: "Combined (A + B)",
        title: "Hybrid Engineering Mode (Recommended)",
        desc: "Combines 4× LDR closed-loop feedback with astronomical baseline ephemeris so tracking remains accurate in both bright sun and cloud cover.",
      },
      {
        id: "ldr",
        label: "Mode A · 4× LDR",
        title: "Light Sensor Tracking",
        desc: "Four LDR sensors continuously sample East, West, North, and South irradiance to steer the dual-axis servos toward maximum sunlight.",
      },
      {
        id: "astro",
        label: "Mode B · Astronomical",
        title: "Intelligent Astronomical Tracking",
        desc: "ESP32 calculates solar Azimuth and Elevation using date, time (RTC), and geographical coordinates without relying on direct light sensors.",
      },
    ],
  },
  {
    id: "fireguard-suppression",
    label: "FIREGUARD Fire Suppression",
    shortName: "FIREGUARD IoT Suppression",
    projectTitle: "FIREGUARD — Smart Automatic Fire Detection & Extinguishing System",
    category: "Safety IoT · ESP32 + Arduino",
    controllerTag: "Arduino · Relay P5",
    tagline:
      "Detects flames, high heat, and smoke automatically — sounding alternating 900/1200 Hz alerts while triggering a relay-driven DC suppression pump.",
    footerSpec: "Safety loop: Pin 8 Flame → Pin 5 Relay · Pin 2 Buzzer (900 / 1200 Hz)",
    supportsFireControls: true,
    scenariosTitle: "Fire & Safety Test Scenario",
    scenarios: [
      {
        id: "active-flame",
        name: "Active Flame Cycle",
        detail: "Pin 8 HIGH · Pump + Buzzer",
        badge: "State: Active Flame Suppression (Pin 8)",
        floorColor: 0xf7f1f1,
        dot: "#DC2626",
      },
      {
        id: "thermal-spike",
        name: "Thermal Spike (68.5°C)",
        detail: "K-Type + MQ-2 overheat alert",
        badge: "State: High Temp Alert (68.5°C)",
        floorColor: 0xf5f0ed,
        dot: "#EA580C",
      },
      {
        id: "pump-cooling",
        name: "Pump Spray Override",
        detail: "Pin 5 Relay locked active",
        badge: "State: Manual Relay P5 Override",
        floorColor: 0xeef5f9,
        dot: "#1048AA",
      },
      {
        id: "safe-standby",
        name: "Safe Standby (27°C)",
        detail: "All sensors armed · Normal",
        badge: "State: System Armed (27.4°C)",
        floorColor: 0xf0f5f7,
        dot: "#16A34A",
      },
    ],
    builder: buildFireGuard,
    architecture: [
      { step: "01", title: "Temp + Flame + Smoke", detail: "K-Type, Flame (P8) & MQ-2 sensors" },
      { step: "02", title: "ESP32 / Arduino Logic", detail: "Threshold evaluation & state latch" },
      { step: "03", title: "Buzzer + OLED + IoT Alert", detail: "900/1200 Hz tone, LEDs & Wi-Fi alert" },
      { step: "04", title: "Pump Activation", detail: "Relay (P5) drives low-voltage DC pump" },
    ],
    components: [
      { component: "ESP32 DevKit", purpose: "Main controller & Wi-Fi IoT alert" },
      { component: "K-Type Temperature Sensor", purpose: "High-temperature detection" },
      { component: "Flame Sensor", purpose: "Detects flames (Digital Pin 8)" },
      { component: "Smoke Sensor (MQ-2)", purpose: "Smoke / gas indication" },
      { component: "Relay / MOSFET Module", purpose: "Controls water pump (Pin 5)" },
      { component: "DC Water Pump", purpose: "Educational demonstration suppression" },
      { component: "Water Container", purpose: "Water storage reservoir" },
      { component: "Buzzer + LEDs", purpose: "Emergency alarm (P2 · 900/1200 Hz, P3/P4)" },
      { component: "OLED Display", purpose: "Temperature and system status" },
    ],
    features: [
      "Automatic fire & abnormal temperature detection",
      "Automatic low-voltage pump suppression activation",
      "Real-time temperature & status on OLED display",
      "Mobile notifications through ESP32 Wi-Fi",
      "Manual emergency activation button",
      "Automatic system reset and status monitoring",
      "7.4V Li-Ion battery backup support",
    ],
    firmwareCode: `// FIREGUARD Educational Prototype (Code Final)
int relayPin = 5, buzzerPin = 2, flamePin = 8;
int blueled = 3, redled = 4;

void loop() {
  int Flame = digitalRead(flamePin);
  if (Flame == LOW) {
    digitalWrite(relayPin, LOW);
    digitalWrite(redled, LOW);
    digitalWrite(blueled, LOW);
    noTone(buzzerPin);
  } else {
    digitalWrite(relayPin, HIGH); // Activate DC Pump
    tone(buzzerPin, 900);  digitalWrite(redled, HIGH);  digitalWrite(blueled, LOW);  delay(500);
    tone(buzzerPin, 1200); digitalWrite(redled, LOW);   digitalWrite(blueled, HIGH); delay(500);
  }
}`,
    safetyNote:
      "Safety Consideration: For college prototypes, use a small low-voltage DC water pump with a safe simulated fire (LED flame prop) and catch basin. Never modify a pressurized commercial fire extinguisher or build a pressurized canister, and never use water on electrical, oil, or flammable-liquid fires.",
  },
];
