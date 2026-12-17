import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

function createCanvasTexture(width, height, drawFn) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  drawFn(canvas.getContext("2d"));
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function drawEsp32Top(ctx) {
  // Matte dark PCB
  ctx.fillStyle = "#161B1A";
  ctx.fillRect(0, 0, 512, 256);
  ctx.strokeStyle = "rgba(199, 243, 107, 0.35)";
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, 496, 240);

  // Gold header pins top & bottom
  ctx.fillStyle = "#D4AF37";
  for (let i = 0; i < 15; i++) {
    ctx.fillRect(36 + i * 28, 18, 11, 16);
    ctx.fillRect(36 + i * 28, 222, 11, 16);
  }

  // PCB silkscreen traces
  ctx.strokeStyle = "rgba(242, 241, 235, 0.14)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 10; i++) {
    ctx.beginPath();
    ctx.moveTo(50 + i * 32, 42);
    ctx.lineTo(75 + i * 32, 90);
    ctx.stroke();
  }

  // RF Shield can area
  ctx.fillStyle = "#B8C0BC";
  ctx.fillRect(300, 54, 150, 148);
  ctx.strokeStyle = "#8C9691";
  ctx.lineWidth = 3;
  ctx.strokeRect(304, 58, 142, 140);

  // Antenna meander trace
  ctx.strokeStyle = "#D4AF37";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(456, 76);
  ctx.lineTo(486, 76);
  ctx.lineTo(486, 100);
  ctx.lineTo(464, 100);
  ctx.lineTo(464, 126);
  ctx.lineTo(486, 126);
  ctx.lineTo(486, 154);
  ctx.lineTo(464, 154);
  ctx.stroke();

  // Labels
  ctx.fillStyle = "#171A19";
  ctx.font = "700 22px 'IBM Plex Mono', monospace";
  ctx.fillText("ESP-WROOM", 316, 118);
  ctx.font = "600 18px 'IBM Plex Mono', monospace";
  ctx.fillText("32-DEV", 336, 148);

  ctx.fillStyle = "#F2F1EB";
  ctx.font = "700 24px 'Space Grotesk', sans-serif";
  ctx.fillText("ESP32", 64, 122);
  ctx.fillStyle = "#C7F36B";
  ctx.font = "600 16px 'IBM Plex Mono', monospace";
  ctx.fillText("CIRCUITRON LAB", 64, 150);

  // Status LEDs
  ctx.fillStyle = "#C7F36B";
  ctx.fillRect(104, 176, 14, 10);
  ctx.fillStyle = "#22C55E";
  ctx.fillRect(130, 176, 14, 10);
}

function drawDriverTop(ctx) {
  ctx.fillStyle = "#6F1D1B";
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = "rgba(255,255,255,0.22)";
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, 240, 240);

  ctx.fillStyle = "#F2F1EB";
  ctx.font = "700 24px 'IBM Plex Mono', monospace";
  ctx.fillText("L298N", 24, 46);
  ctx.font = "500 16px 'IBM Plex Mono', monospace";
  ctx.fillText("DUAL H-BRIDGE", 24, 72);

  // Screw terminal blocks
  ctx.fillStyle = "#204E7A";
  ctx.fillRect(18, 196, 70, 40);
  ctx.fillRect(168, 196, 70, 40);
  ctx.fillRect(18, 92, 42, 72);
  ctx.fillStyle = "#D4AF37";
  for (let i = 0; i < 4; i++) {
    ctx.fillRect(102 + i * 16, 210, 8, 16);
  }
}

function drawUltrasonicFace(ctx) {
  ctx.fillStyle = "#183A63";
  ctx.fillRect(0, 0, 320, 140);
  ctx.strokeStyle = "rgba(242,241,235,0.3)";
  ctx.lineWidth = 4;
  ctx.strokeRect(6, 6, 308, 128);
  ctx.fillStyle = "#F2F1EB";
  ctx.font = "700 20px 'IBM Plex Mono', monospace";
  ctx.fillText("HC-SR04", 112, 32);
  ctx.font = "600 16px 'IBM Plex Mono', monospace";
  ctx.fillStyle = "#C7F36B";
  ctx.fillText("VCC TRIG ECHO GND", 68, 122);
}

function drawBatteryLabel(ctx) {
  ctx.fillStyle = "#1E2220";
  ctx.fillRect(0, 0, 256, 128);
  ctx.fillStyle = "#C7F36B";
  ctx.fillRect(0, 0, 256, 18);
  ctx.fillStyle = "#F2F1EB";
  ctx.font = "700 22px 'IBM Plex Mono', monospace";
  ctx.fillText("2S Li-Ion 7.4V", 24, 62);
  ctx.fillStyle = "#92988F";
  ctx.font = "600 16px 'IBM Plex Mono', monospace";
  ctx.fillText("2200mAh · BMS", 24, 96);
}

function createWire(start, midOffset, end, color, disposables) {
  const mid = start.clone().add(end).multiplyScalar(0.5).add(midOffset);
  const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
  const geo = new THREE.TubeGeometry(curve, 20, 0.055, 8, false);
  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.48,
    metalness: 0.08,
  });
  disposables.push(geo, mat);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  return mesh;
}

/**
 * Builds the realistic Circuitron 4-wheeled engineering prototype rover.
 * Returns { root, parts, subsystems, anchors, wheels, turret, ledMeshes, disposables }
 */
export function buildCircuitronRover() {
  const disposables = [];
  const keep = (item) => {
    disposables.push(item);
    return item;
  };

  const std = (color, roughness = 0.45, metalness = 0.25) =>
    keep(new THREE.MeshStandardMaterial({ color, roughness, metalness }));

  const decal = (drawFn, w, h) =>
    keep(
      new THREE.MeshStandardMaterial({
        map: keep(createCanvasTexture(w, h, drawFn)),
        roughness: 0.5,
        metalness: 0.15,
      })
    );

  const makeMesh = (geo, mat) => {
    keep(geo);
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  };

  const root = new THREE.Group();
  const parts = [];
  const registerPart = (obj, label, explodeDir) => {
    obj.userData.partLabel = label;
    obj.userData.explodeDir = explodeDir || new THREE.Vector3(0, 1, 0);
    root.add(obj);
    parts.push(obj);
    return obj;
  };

  // Industrial Materials — crisp contrast on white engineering workbench
  const mChassis = std(0xc92a2a, 0.48, 0.15);
  const mAlloy = std(0xd2d8d5, 0.28, 0.78);
  const mDarkMetal = std(0x1b211e, 0.35, 0.6);
  const mRubber = std(0x141a17, 0.88, 0.04);
  const mBrass = std(0xd4af37, 0.3, 0.85);
  const mServo = std(0x2574a9, 0.4, 0.15);
  const mLimeLed = keep(
    new THREE.MeshStandardMaterial({
      color: 0x2fb36b,
      emissive: 0x2fb36b,
      emissiveIntensity: 1.2,
      roughness: 0.2,
    })
  );
  const mEdgeDark = std(0x141a17, 0.5, 0.2);

  // 1. Main Machined Chassis Deck (Upper + Lower Plate)
  const chassisGroup = new THREE.Group();
  const mainDeck = makeMesh(
    new RoundedBoxGeometry(6.8, 0.28, 4.4, 4, 0.12),
    mChassis
  );
  mainDeck.position.y = 1.45;
  chassisGroup.add(mainDeck);

  // Anodized alloy rail trim
  const frontBar = makeMesh(
    new RoundedBoxGeometry(0.32, 0.36, 4.1, 2, 0.06),
    mAlloy
  );
  frontBar.position.set(3.35, 1.45, 0);
  chassisGroup.add(frontBar);

  const lowerPlate = makeMesh(
    new RoundedBoxGeometry(5.8, 0.18, 3.2, 3, 0.08),
    mDarkMetal
  );
  lowerPlate.position.y = 0.88;
  chassisGroup.add(lowerPlate);

  // Brass hex standoffs connecting lower and upper decks
  for (const [sx, sz] of [
    [-2.4, -1.3],
    [2.4, -1.3],
    [-2.4, 1.3],
    [2.4, 1.3],
  ]) {
    const standoff = makeMesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.56, 6),
      mBrass
    );
    standoff.position.set(sx, 1.16, sz);
    chassisGroup.add(standoff);
  }
  registerPart(chassisGroup, "Chassis Deck", new THREE.Vector3(0, -0.35, 0));

  // 2. Four Industrial Wheels + Geared Motors
  const wheels = [];
  const wheelCoords = [
    [2.05, 0.92, -2.55],
    [2.05, 0.92, 2.55],
    [-2.05, 0.92, -2.55],
    [-2.05, 0.92, 2.55],
  ];

  wheelCoords.forEach(([wx, wy, wz], idx) => {
    const wheelAsm = new THREE.Group();
    wheelAsm.position.set(wx, wy, wz);

    // Rubber tire
    const tire = makeMesh(
      new THREE.CylinderGeometry(0.92, 0.92, 0.56, 36),
      mRubber
    );
    tire.rotation.x = Math.PI / 2;
    wheelAsm.add(tire);

    // Subtle tread rings
    for (const off of [-0.16, 0, 0.16]) {
      const tread = makeMesh(
        new THREE.TorusGeometry(0.91, 0.035, 8, 36),
        mDarkMetal
      );
      tread.position.z = off;
      wheelAsm.add(tread);
    }

    // Brushed alloy hub & 5 spokes
    const hub = makeMesh(
      new THREE.CylinderGeometry(0.54, 0.54, 0.6, 24),
      mAlloy
    );
    hub.rotation.x = Math.PI / 2;
    wheelAsm.add(hub);

    const centerCap = makeMesh(
      new THREE.CylinderGeometry(0.16, 0.16, 0.66, 16),
      mDarkMetal
    );
    centerCap.rotation.x = Math.PI / 2;
    wheelAsm.add(centerCap);

    // Motor housing inward
    const dirZ = wz > 0 ? -1 : 1;
    const motorBody = makeMesh(
      new RoundedBoxGeometry(0.75, 0.55, 1.15, 2, 0.08),
      std(0x2e3531, 0.45, 0.55)
    );
    motorBody.position.set(0, 0, dirZ * 0.85);
    wheelAsm.add(motorBody);

    wheels.push(wheelAsm);
    registerPart(
      wheelAsm,
      `Drive Wheel ${idx + 1}`,
      new THREE.Vector3(wx * 0.25, -0.1, wz * 0.5)
    );
  });

  // 3. ESP32 DevKit Controller (Subsystem 01)
  const espGroup = new THREE.Group();
  espGroup.position.set(0.35, 1.88, 0);

  // Brass standoffs under ESP32
  for (const [bx, bz] of [
    [-1.1, -0.55],
    [1.1, -0.55],
    [-1.1, 0.55],
    [1.1, 0.55],
  ]) {
    const st = makeMesh(new THREE.CylinderGeometry(0.06, 0.06, 0.28, 6), mBrass);
    st.position.set(bx, -0.15, bz);
    espGroup.add(st);
  }

  const espTopMat = decal(drawEsp32Top, 512, 256);
  const espPcb = makeMesh(new THREE.BoxGeometry(2.6, 0.12, 1.35), [
    mEdgeDark,
    mEdgeDark,
    espTopMat,
    mEdgeDark,
    mEdgeDark,
    mEdgeDark,
  ]);
  espGroup.add(espPcb);

  // RF metal shield can on ESP32
  const rfCan = makeMesh(new THREE.BoxGeometry(0.82, 0.16, 0.92), mAlloy);
  rfCan.position.set(0.55, 0.13, 0);
  espGroup.add(rfCan);

  // Micro USB connector
  const usbPort = makeMesh(new THREE.BoxGeometry(0.32, 0.16, 0.44), mAlloy);
  usbPort.position.set(-1.26, 0.12, 0);
  espGroup.add(usbPort);

  // Lime status LED
  const espLed = makeMesh(new THREE.BoxGeometry(0.12, 0.08, 0.08), mLimeLed);
  espLed.position.set(-0.65, 0.1, 0.36);
  espGroup.add(espLed);

  registerPart(espGroup, "ESP32 Controller", new THREE.Vector3(0, 1.4, 0));

  // 4. Servo Turret + HC-SR04 Ultrasonic Sensor (Subsystem 02)
  const turretPivot = new THREE.Group();
  turretPivot.position.set(2.55, 1.62, 0);

  const servoBox = makeMesh(
    new RoundedBoxGeometry(0.9, 0.85, 0.56, 2, 0.08),
    mServo
  );
  servoBox.position.y = 0.42;
  turretPivot.add(servoBox);

  const turretHead = new THREE.Group();
  turretHead.position.y = 0.96;

  const bracket = makeMesh(
    new RoundedBoxGeometry(0.32, 0.28, 1.6, 2, 0.04),
    mDarkMetal
  );
  turretHead.add(bracket);

  const usMat = decal(drawUltrasonicFace, 320, 140);
  const usPcb = makeMesh(new THREE.BoxGeometry(0.12, 0.86, 1.95), [
    usMat,
    mEdgeDark,
    mEdgeDark,
    mEdgeDark,
    mEdgeDark,
    mEdgeDark,
  ]);
  usPcb.position.set(0.18, 0.36, 0);
  turretHead.add(usPcb);

  for (const cz of [-0.52, 0.52]) {
    const can = makeMesh(
      new THREE.CylinderGeometry(0.34, 0.34, 0.52, 28),
      mAlloy
    );
    can.rotation.z = Math.PI / 2;
    can.position.set(0.46, 0.36, cz);
    const meshCore = makeMesh(
      new THREE.CylinderGeometry(0.26, 0.26, 0.03, 24),
      mDarkMetal
    );
    meshCore.rotation.z = Math.PI / 2;
    meshCore.position.set(0.73, 0.36, cz);
    turretHead.add(can, meshCore);
  }

  turretPivot.add(turretHead);
  registerPart(turretPivot, "Ultrasonic Turret", new THREE.Vector3(1.2, 1.1, 0));

  // 5. L298N Motor Driver (Subsystem 03)
  const driverGroup = new THREE.Group();
  driverGroup.position.set(-1.95, 1.72, 0.92);

  const driverMat = decal(drawDriverTop, 256, 256);
  const driverPcb = makeMesh(new THREE.BoxGeometry(1.55, 0.12, 1.55), [
    mEdgeDark,
    mEdgeDark,
    driverMat,
    mEdgeDark,
    mEdgeDark,
    mEdgeDark,
  ]);
  driverGroup.add(driverPcb);

  // Ribbed aluminum heatsink
  const heatsink = makeMesh(
    new THREE.BoxGeometry(0.68, 0.58, 0.34),
    mDarkMetal
  );
  heatsink.position.set(0, 0.34, 0);
  driverGroup.add(heatsink);

  const driverLed = makeMesh(new THREE.SphereGeometry(0.055, 10, 10), mLimeLed);
  driverLed.position.set(0.48, 0.11, -0.45);
  driverGroup.add(driverLed);

  registerPart(driverGroup, "L298N Motor Driver", new THREE.Vector3(-0.9, 1.1, 0.7));

  // 6. Dual 18650 Power Module (Subsystem 04)
  const powerGroup = new THREE.Group();
  powerGroup.position.set(-1.9, 1.88, -1.05);

  const battMat = decal(drawBatteryLabel, 256, 128);
  const battPack = makeMesh(
    new RoundedBoxGeometry(1.9, 0.68, 1.35, 3, 0.1),
    [mDarkMetal, mDarkMetal, battMat, mDarkMetal, mDarkMetal, mDarkMetal]
  );
  powerGroup.add(battPack);

  const powerLed = makeMesh(new THREE.BoxGeometry(0.14, 0.08, 0.14), mLimeLed);
  powerLed.position.set(0.68, 0.37, 0.42);
  powerGroup.add(powerLed);

  registerPart(powerGroup, "Power Module", new THREE.Vector3(-0.9, 1.1, -0.7));

  // 7. Front IR Sensor Array
  const irGroup = new THREE.Group();
  irGroup.position.set(3.25, 1.15, 0);
  const irBar = makeMesh(new THREE.BoxGeometry(0.45, 0.1, 2.3), std(0x161b1a, 0.5, 0.2));
  irGroup.add(irBar);
  for (const iz of [-0.75, 0, 0.75]) {
    const emitter = makeMesh(new THREE.SphereGeometry(0.08, 10, 10), mDarkMetal);
    emitter.position.set(0.24, 0, iz);
    irGroup.add(emitter);
  }
  registerPart(irGroup, "IR Sensor Array", new THREE.Vector3(1.2, 0.1, 0));

  // 8. Exposed Braided / Color-Coded Wiring Harness
  const wiringGroup = new THREE.Group();
  const wireSpecs = [
    [new THREE.Vector3(1.4, 1.96, -0.35), new THREE.Vector3(0.1, 0.75, 0), new THREE.Vector3(2.45, 2.4, -0.25), 0x2fb36b],
    [new THREE.Vector3(1.4, 1.96, 0.25), new THREE.Vector3(0.1, 0.85, 0), new THREE.Vector3(2.45, 2.4, 0.25), 0xff6b35],
    [new THREE.Vector3(-0.7, 1.96, 0.4), new THREE.Vector3(-0.1, 0.65, 0.2), new THREE.Vector3(-1.45, 1.85, 0.75), 0x29abe2],
    [new THREE.Vector3(-0.7, 1.96, -0.4), new THREE.Vector3(-0.1, 0.65, -0.2), new THREE.Vector3(-1.35, 1.95, -0.75), 0xf5a623],
    [new THREE.Vector3(-1.85, 1.85, -0.35), new THREE.Vector3(0, 0.5, 0), new THREE.Vector3(-1.85, 1.85, 0.25), 0x9333ea],
  ];
  wireSpecs.forEach(([s, mid, e, col]) => {
    wiringGroup.add(createWire(s, mid, e, col, disposables));
  });
  registerPart(wiringGroup, "Wiring Harness", new THREE.Vector3(0, 1.8, 0));

  // Normalize bottom to y = 0
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(root);
  const yShift = -box.min.y;
  for (const part of parts) {
    part.position.y += yShift;
    part.userData.homePos = part.position.clone();
    part.userData.homeQuat = part.quaternion.clone();
  }

  // Exact local anchor coordinates for the 4 required technical annotations
  const anchors = [
    {
      id: "esp32",
      code: "01",
      label: "ESP32 CONTROLLER",
      spec: "240 MHz Dual-Core · Wi-Fi / BLE · 3.3V Logic",
      localPos: new THREE.Vector3(0.35, 1.88 + yShift + 0.35, 0),
    },
    {
      id: "ultrasonic",
      code: "02",
      label: "ULTRASONIC SENSOR",
      spec: "HC-SR04 · 2–400 cm Range · SG90 Sweep Turret",
      localPos: new THREE.Vector3(2.85, 2.85 + yShift, 0),
    },
    {
      id: "driver",
      code: "03",
      label: "MOTOR DRIVER",
      spec: "L298N Dual H-Bridge · 2A / Ch · PWM Speed Control",
      localPos: new THREE.Vector3(-1.95, 1.95 + yShift, 0.92),
    },
    {
      id: "power",
      code: "04",
      label: "POWER MODULE",
      spec: "7.4V 2S Li-Ion Pack · Regulated 5V / 3.3V Rail",
      localPos: new THREE.Vector3(-1.9, 2.25 + yShift, -1.05),
    },
  ];

  return {
    root,
    parts,
    anchors,
    wheels,
    turretHead,
    ledMeshes: [espLed, driverLed, powerLed],
    disposables,
  };
}
