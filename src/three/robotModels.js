import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export const MODEL_PALETTE = {
  chassis: 0xc4212e,
  servoBlue: 0x2a5f94,
  servoTeal: 0x2b9378,
  servoCyan: 0x25a9b8,
  leg: 0x245386,
  torso: 0x235859,
  orange: 0xe2751e,
  magenta: 0xc2225a,
  disc: 0xe2dbdf,
  gripper: 0x8b1e22,
  uno: "#1c5fa6",
  navy: "#0f1c42",
  steel: 0xd9dee2,
  black: 0x121514,
  white: 0xf3f4f4,
  gold: "#e2b54a",
};

export const MODEL_CAMERA_PRESETS = {
  crawler: {
    dir: [0.6, 0.52, 0.62],
    yaw: 0.38,
    sway: 0.28,
    zoom: 2.45,
  },
  arm: {
    dir: [0.35, 0.62, 0.7],
    yaw: 0.2,
    sway: 0.3,
    zoom: 3.2,
  },
  humanoid: {
    dir: [0.22, 0.26, 0.94],
    yaw: 0.1,
    sway: 0.3,
    zoom: 2.45,
  },
};

function createCanvasTexture(width, height, drawFn) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  drawFn(canvas.getContext("2d"));
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function drawArduinoUno(ctx) {
  ctx.fillStyle = MODEL_PALETTE.uno;
  ctx.fillRect(0, 0, 680, 530);
  ctx.strokeStyle = "rgba(255,255,255,0.35)";
  ctx.lineWidth = 3;
  ctx.strokeRect(10, 10, 660, 510);

  ctx.fillStyle = "#111";
  ctx.fillRect(170, 18, 470, 34);
  ctx.fillRect(250, 478, 390, 34);

  ctx.fillStyle = MODEL_PALETTE.gold;
  for (let i = 0; i < 18; i++) ctx.fillRect(180 + i * 25.5, 29, 9, 12);
  for (let i = 0; i < 14; i++) ctx.fillRect(262 + i * 26.5, 489, 9, 12);

  ctx.fillStyle = "#cfd5da";
  for (let i = 0; i < 14; i++) {
    ctx.fillRect(300 + i * 22, 232, 8, 10);
    ctx.fillRect(300 + i * 22, 318, 8, 10);
  }

  ctx.fillStyle = "#151817";
  ctx.fillRect(288, 240, 320, 80);
  ctx.fillStyle = "#2a2f2d";
  ctx.beginPath();
  ctx.arc(300, 280, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#d8dde1";
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(200, 200, 60, 24, 12);
  else ctx.rect(200, 200, 60, 24);
  ctx.fill();

  for (const [cx, cy] of [
    [150, 130],
    [200, 130],
  ]) {
    ctx.fillStyle = "#c9ced2";
    ctx.beginPath();
    ctx.arc(cx, cy, 18, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.font = "800 72px 'Space Grotesk', sans-serif";
  ctx.fillText("UNO", 70, 330);
  ctx.font = "700 26px Inter, sans-serif";
  ctx.fillText("ARDUINO", 74, 372);
  ctx.font = "600 18px monospace";
  ctx.fillText("DIGITAL (PWM ~)", 360, 78);
  ctx.fillText("POWER", 270, 466);
  ctx.fillText("ANALOG IN", 480, 466);
  ctx.fillText("ON", 600, 150);
  ctx.fillStyle = "#2fd36b";
  ctx.fillRect(640, 140, 12, 8);
}

function drawOledDisplay(ctx) {
  ctx.fillStyle = MODEL_PALETTE.navy;
  ctx.fillRect(0, 0, 300, 300);
  ctx.fillStyle = "#050607";
  ctx.fillRect(22, 26, 256, 176);
  ctx.strokeStyle = "#1d2a52";
  ctx.lineWidth = 4;
  ctx.strokeRect(22, 26, 256, 176);
  ctx.fillStyle = "#7fe3ff";
  ctx.font = "600 30px monospace";
  ctx.fillText("DIST 24cm", 40, 80);

  ctx.globalAlpha = 0.85;
  for (let i = 0; i < 12; i++) {
    const h = 14 + Math.round(Math.abs(Math.sin(i * 1.3)) * 60);
    ctx.fillRect(42 + i * 19, 186 - h, 11, h);
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.font = "600 22px monospace";
  ctx.fillText("GND VCC SCL SDA", 34, 262);
  ctx.strokeStyle = "rgba(255,255,255,0.6)";
  ctx.lineWidth = 2;
  for (const [cx, cy] of [
    [10, 10],
    [290, 10],
    [10, 290],
    [290, 290],
  ]) {
    ctx.beginPath();
    ctx.arc(cx, cy, 7, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function drawVisor(ctx) {
  ctx.fillStyle = "#0b0f14";
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = "#1a2430";
  ctx.fillRect(14, 14, 228, 228);
  const grad = ctx.createLinearGradient(22, 22, 234, 234);
  grad.addColorStop(0, "#26313d");
  grad.addColorStop(0.45, "#0d1218");
  grad.addColorStop(1, "#090c10");
  ctx.fillStyle = grad;
  ctx.fillRect(22, 22, 212, 212);
  // Subtle Circuitron cyan scan strip inside cyber visor
  ctx.fillStyle = "rgba(0, 212, 255, 0.85)";
  ctx.fillRect(42, 118, 172, 14);
}

function makeBoardDraw(labels) {
  return (ctx) => {
    const w = ctx.canvas.width;
    const h = ctx.canvas.height;
    ctx.fillStyle = MODEL_PALETTE.navy;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(255,255,255,0.25)";
    ctx.lineWidth = 2;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.fillStyle = "rgba(255,255,255,0.88)";
    ctx.font = "600 20px monospace";
    labels.forEach((lbl, idx) => ctx.fillText(lbl, w - 70, 34 + idx * 28));
    ctx.fillStyle = "#151817";
    ctx.fillRect(30, 30, 26, 14);
    ctx.fillRect(30, 60, 26, 14);
    ctx.fillStyle = "#e5484d";
    ctx.fillRect(70, h - 34, 14, 10);
  };
}

function drawSensorShield(ctx) {
  const w = ctx.canvas.width;
  const h = ctx.canvas.height;
  ctx.fillStyle = MODEL_PALETTE.navy;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#1b2a5c";
  ctx.beginPath();
  ctx.arc(w / 2, h * 0.3, 54, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#0a1230";
  ctx.beginPath();
  ctx.arc(w / 2, h * 0.3, 40, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#e9eef2";
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      ctx.beginPath();
      ctx.arc(w / 2 - 52 + c * 26, h * 0.58 + r * 20, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.fillStyle = MODEL_PALETTE.gold;
  for (let i = 0; i < 9; i++) ctx.fillRect(36 + i * 26, h - 22, 12, 10);
}

function drawServoLabel(ctx) {
  ctx.fillStyle = "#0e1112";
  ctx.fillRect(0, 0, 256, 128);
  ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.font = "700 30px sans-serif";
  ctx.fillText("TowerPro", 22, 52);
  ctx.font = "600 26px monospace";
  ctx.fillText("SG90  9g", 22, 98);
}

function createToolkit() {
  const disposables = [];
  const keep = (item) => {
    disposables.push(item);
    return item;
  };
  const std = (color, roughness = 0.55, metalness = 0) =>
    keep(new THREE.MeshStandardMaterial({ color, roughness, metalness }));
  const decal = (drawFn, w, h) =>
    keep(
      new THREE.MeshStandardMaterial({
        map: keep(createCanvasTexture(w, h, drawFn)),
        roughness: 0.55,
      })
    );

  const m = {
    steel: std(MODEL_PALETTE.steel, 0.32, 0.65),
    black: std(MODEL_PALETTE.black, 0.28),
    rubber: std(0x1e2321, 0.9),
    white: std(MODEL_PALETTE.white, 0.5),
    edgeBlue: std(0x174f9f, 0.6),
    edgeNavy: std(0x0b1533, 0.6),
    pot: std(0x2f6fa0, 0.4),
    brown: std(0x8a5b3b, 0.6),
    gold: std(0xe2b64a, 0.35, 0.6),
    servoLabel: decal(drawServoLabel, 256, 128),
  };

  const mesh = (geo, mat) => {
    keep(geo);
    const out = new THREE.Mesh(geo, mat);
    out.castShadow = true;
    out.receiveShadow = true;
    return out;
  };

  const board = (w, h, d, topMat, sideMat) =>
    mesh(new THREE.BoxGeometry(w, h, d), [
      sideMat,
      sideMat,
      topMat,
      sideMat,
      sideMat,
      sideMat,
    ]);

  const uno = () => {
    const grp = new THREE.Group();
    grp.add(board(6.8, 0.16, 5.3, decal(drawArduinoUno, 680, 530), m.edgeBlue));
    const usb = mesh(new THREE.BoxGeometry(1.6, 1.1, 1.2), m.steel);
    usb.position.set(-3.2, 0.6, -1.2);
    const jack = mesh(new THREE.BoxGeometry(1.4, 1, 0.9), m.black);
    jack.position.set(-3.2, 0.55, 1.6);
    grp.add(usb, jack);
    return grp;
  };

  const servo = (color, hornMat = m.white) => {
    const grp = new THREE.Group();
    const mat = std(color, 0.45);
    grp.add(mesh(new RoundedBoxGeometry(2.4, 2.3, 1.3, 3, 0.16), mat));
    const flange = mesh(new RoundedBoxGeometry(3.5, 0.24, 1.3, 2, 0.08), mat);
    flange.position.y = 0.55;
    const label = mesh(new THREE.PlaneGeometry(1.9, 0.95), m.servoLabel);
    label.position.set(0, -0.2, 0.661);
    const shaft = mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.35, 24), mat);
    shaft.position.set(0.55, 1.3, 0);
    const horn = mesh(new RoundedBoxGeometry(1.9, 0.18, 0.42, 2, 0.08), hornMat);
    horn.position.set(0.55, 1.55, 0);
    grp.add(flange, label, shaft, horn);
    return grp;
  };

  const hub = (r, d, mat) => {
    const out = mesh(new THREE.CylinderGeometry(r, r, d, 32), mat);
    out.rotation.x = Math.PI / 2;
    return out;
  };

  const orientSegment = (p1, p2) => {
    const diff = p2.clone().sub(p1);
    const g = new THREE.Group();
    g.position.copy(p1).add(p2).multiplyScalar(0.5);
    g.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      diff.clone().normalize()
    );
    return { g, len: diff.length() };
  };

  const bar = (p1, p2, w, d, mat, rad = 0.25) => {
    const { g, len } = orientSegment(p1, p2);
    g.add(
      mesh(
        new RoundedBoxGeometry(
          w,
          len,
          d,
          3,
          Math.min(rad, w / 2 - 0.01, d / 2 - 0.01)
        ),
        mat
      )
    );
    return g;
  };

  const servoBar = (p1, p2, w, d, color) => {
    const { g, len } = orientSegment(p1, p2);
    const mat = std(color, 0.45);
    g.add(mesh(new RoundedBoxGeometry(w, len, d, 3, 0.22), mat));
    const lbl = mesh(
      new THREE.PlaneGeometry(w * 0.78, Math.min(len * 0.42, 1.5)),
      m.servoLabel
    );
    lbl.position.set(0, len * 0.1, d / 2 + 0.012);
    lbl.rotation.z = Math.PI / 2;
    const cap = mesh(
      new THREE.CylinderGeometry(w * 0.26, w * 0.26, 0.2, 24),
      m.white
    );
    cap.rotation.x = Math.PI / 2;
    cap.position.set(0, -len / 2 + w * 0.42, d / 2 + 0.1);
    g.add(lbl, cap);
    return g;
  };

  return {
    disposables,
    keep,
    std,
    decal,
    mesh,
    board,
    uno,
    servo,
    hub,
    bar,
    servoBar,
    m,
  };
}

function finalizeRobot(tk, root, parts) {
  root.updateMatrixWorld(true);
  for (const part of parts) root.attach(part);
  const box = new THREE.Box3().setFromObject(root);
  for (const part of parts) part.position.y -= box.min.y;
  return { root, parts, disposables: tk.disposables };
}

function buildCrawler(tk) {
  const { std, decal, mesh, board, m } = tk;
  const root = new THREE.Group();
  const parts = [];
  const add = (obj) => {
    root.add(obj);
    parts.push(obj);
    return obj;
  };

  const chassis = add(
    mesh(new RoundedBoxGeometry(16, 3.5, 10, 4, 0.35), std(MODEL_PALETTE.chassis, 0.62))
  );
  chassis.position.set(0, 5.15, 0);

  const unoBoard = add(tk.uno());
  unoBoard.position.set(-2.6, 6.98, 0.2);

  const oled = add(board(2.9, 0.2, 2.9, decal(drawOledDisplay, 300, 300), m.edgeNavy));
  oled.position.set(3.4, 7, -2.7);
  oled.rotation.y = -Math.PI / 2;

  const buzzer = new THREE.Group();
  buzzer.position.set(3.6, 7.02, 2.5);
  buzzer.add(board(3.2, 0.24, 3.2, decal(makeBoardDraw([]), 256, 256), m.edgeNavy));
  const bCyl = mesh(new THREE.CylinderGeometry(1.25, 1.35, 0.7, 40), m.black);
  bCyl.position.y = 0.47;
  const bDome = mesh(
    new THREE.SphereGeometry(1.2, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2),
    m.black
  );
  bDome.position.y = 0.82;
  buzzer.add(bCyl, bDome);
  add(buzzer);

  const irModule = new THREE.Group();
  irModule.position.set(6.4, 6.98, -2.4);
  irModule.rotation.y = 0.12;
  irModule.add(
    board(2.8, 0.16, 1.5, decal(makeBoardDraw(["VCC", "GND", "D0"]), 280, 150), m.edgeNavy)
  );
  const pot = mesh(new THREE.BoxGeometry(0.6, 0.45, 0.6), m.pot);
  pot.position.set(0.1, 0.3, -0.2);
  const led = mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.16, 20), m.brown);
  led.position.set(-1.1, 0.5, -0.3);
  const irTip = mesh(new THREE.BoxGeometry(0.9, 0.12, 0.12), m.black);
  irTip.position.set(1.55, 0.06, 0.2);
  irModule.add(pot, led, irTip);
  add(irModule);

  const sonar = new THREE.Group();
  sonar.position.set(8.1, 5.25, 0);
  sonar.add(mesh(new THREE.BoxGeometry(0.16, 2.2, 4.6), std(0x1f4ff8, 0.55)));
  for (const z of [-1.3, 1.3]) {
    const cup = mesh(new THREE.CylinderGeometry(0.82, 0.82, 1.3, 40), m.steel);
    cup.rotation.z = Math.PI / 2;
    cup.position.set(0.73, 0, z);
    const grille = mesh(
      new THREE.CylinderGeometry(0.62, 0.62, 0.02, 32),
      std(0x6c767e, 0.8)
    );
    grille.rotation.z = Math.PI / 2;
    grille.position.set(1.39, 0, z);
    sonar.add(cup, grille);
  }
  add(sonar);

  for (const [x, z] of [
    [-7.2, -4.2],
    [7.2, -4.2],
    [-7.2, 4.2],
    [7.2, 4.2],
  ]) {
    const screw = mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.18, 16), m.steel);
    screw.position.set(x, 6.99, z);
    add(screw);
  }

  const servoMat = std(MODEL_PALETTE.servoBlue, 0.45);
  const legMat = std(MODEL_PALETTE.leg, 0.5);
  const hipLen = 3.6;
  const tilt = 0.32;
  const up = new THREE.Vector3(0, 1, 0);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const servoBody = mesh(new RoundedBoxGeometry(2.3, 2.2, 1.2, 3, 0.18), servoMat);
      servoBody.position.set(sx * 5.6, 5.35, sz * 5.6);
      const horn = mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.22, 24), m.white);
      horn.rotation.x = Math.PI / 2;
      horn.position.z = sz * 0.7;
      servoBody.add(horn);
      add(servoBody);

      const dir = new THREE.Vector3(sx * 0.62, 0, sz).normalize();
      const pivot = new THREE.Vector3(sx * 5.6, 5.35, sz * 6.3);
      const femur = new THREE.Group();
      femur.position.copy(pivot);
      femur.rotation.order = "YXZ";
      femur.rotation.set(tilt, Math.atan2(dir.x, dir.z), 0);
      const femurMesh = mesh(new RoundedBoxGeometry(0.8, 0.55, hipLen, 2, 0.15), legMat);
      femurMesh.position.z = hipLen / 2;
      femur.add(femurMesh);
      add(femur);

      const knee = pivot
        .clone()
        .addScaledVector(dir, hipLen * Math.cos(tilt))
        .add(new THREE.Vector3(0, -3.6 * Math.sin(tilt), 0));
      const footPos = knee.clone().addScaledVector(dir, 1.6).setY(0.42);
      const tibiaVec = knee.clone().sub(footPos);
      const tibia = new THREE.Group();
      tibia.position.copy(knee).add(footPos).multiplyScalar(0.5);
      tibia.quaternion.setFromUnitVectors(up, tibiaVec.clone().normalize());
      const tibiaMesh = mesh(
        new RoundedBoxGeometry(0.7, tibiaVec.length(), 0.8, 2, 0.15),
        legMat
      );
      const foot = mesh(new THREE.SphereGeometry(0.44, 20, 12), m.rubber);
      foot.position.y = -tibiaVec.length() / 2;
      tibia.add(tibiaMesh, foot);
      add(tibia);
    }
  }

  return finalizeRobot(tk, root, parts);
}

function buildArm(tk) {
  const { std, mesh } = tk;
  const v = (x, y, z) => new THREE.Vector3(x, y, z);
  const root = new THREE.Group();
  const parts = [];
  const add = (obj) => {
    root.add(obj);
    parts.push(obj);
    return obj;
  };

  const orangeMat = std(MODEL_PALETTE.orange, 0.5);
  const gripperMat = std(MODEL_PALETTE.gripper, 0.6);
  const zOffset = -0.4;

  const baseDisc = add(
    mesh(new THREE.CylinderGeometry(6.2, 6.2, 0.5, 72), std(MODEL_PALETTE.disc, 0.7))
  );
  baseDisc.position.y = 0.25;

  const unoBoard = add(tk.uno());
  unoBoard.position.set(0.8, 0.58, 3.9);
  unoBoard.rotation.y = -0.1;

  const baseServo = add(tk.servo(MODEL_PALETTE.servoTeal, orangeMat));
  baseServo.position.set(0, 1.65, zOffset);

  const turret = add(mesh(new THREE.CylinderGeometry(1.8, 1.8, 0.45, 48), orangeMat));
  turret.position.set(0.55, 3.3, zOffset);

  const shoulderPos = v(0.55, 5, zOffset);
  const clevis = new THREE.Group();
  const clevisBase = mesh(new RoundedBoxGeometry(2, 0.3, 3, 2, 0.1), orangeMat);
  clevisBase.position.y = -1.5;
  clevis.add(clevisBase);
  for (const sz of [-1, 1]) {
    const wall = mesh(new RoundedBoxGeometry(2, 3, 0.3, 2, 0.1), orangeMat);
    wall.position.set(0, 0, sz * 1.35);
    clevis.add(wall);
  }
  clevis.position.copy(shoulderPos);
  add(clevis);

  const jointServo = (pt) => {
    const s = tk.servo(MODEL_PALETTE.servoTeal, orangeMat);
    s.scale.setScalar(0.8);
    s.position.set(pt.x - 0.44, pt.y - 0.16, 1.5);
    s.rotation.set(Math.PI / 2, 0, 0);
    return s;
  };
  add(jointServo(shoulderPos));

  const parallelBars = (p1, p2) => {
    const grp = new THREE.Group();
    for (const off of [-0.9, 0.9]) {
      grp.add(
        tk.bar(
          p1.clone().setZ(p1.z + off),
          p2.clone().setZ(p2.z + off),
          1.1,
          0.35,
          orangeMat,
          0.17
        )
      );
    }
    return grp;
  };

  const elbowPos = v(3.4, 10.8, zOffset);
  add(parallelBars(shoulderPos, elbowPos));
  const elbowHub = add(tk.hub(0.75, 2.4, orangeMat));
  elbowHub.position.copy(elbowPos);
  add(jointServo(elbowPos));

  const wristPos = v(-3.8, 8.4, zOffset);
  add(parallelBars(elbowPos, wristPos));
  const wristHub = add(tk.hub(0.65, 2.4, orangeMat));
  wristHub.position.copy(wristPos);
  add(jointServo(wristPos));

  const endEffector = new THREE.Group();
  endEffector.position.copy(wristPos);
  endEffector.rotation.z = -0.42;
  root.add(endEffector);
  const addEnd = (obj) => {
    endEffector.add(obj);
    parts.push(obj);
    return obj;
  };

  addEnd(tk.bar(v(0, 0, zOffset - wristPos.z), v(0, -1.7, zOffset - wristPos.z), 1, 1.4, orangeMat, 0.2));
  const wristPlate = addEnd(mesh(new RoundedBoxGeometry(3.4, 0.6, 2.4, 2, 0.18), orangeMat));
  wristPlate.position.set(0, -1.95, 0);

  const gripServo = tk.servo(MODEL_PALETTE.servoTeal, orangeMat);
  gripServo.scale.setScalar(0.66);
  gripServo.position.set(1.15, -1, -0.2);
  addEnd(gripServo);

  for (const sx of [-1, 1]) {
    const jaw = new THREE.Group();
    jaw.add(mesh(new RoundedBoxGeometry(0.5, 2.9, 1.7, 2, 0.18), orangeMat));
    const pad = mesh(new RoundedBoxGeometry(0.3, 1.2, 1.5, 2, 0.1), gripperMat);
    pad.position.set(-sx * 0.38, -0.75, 0);
    jaw.add(pad);
    jaw.position.set(sx * 1.25, -3.6, 0);
    jaw.rotation.z = sx * 0.14;
    addEnd(jaw);
  }

  return finalizeRobot(tk, root, parts);
}

function buildHumanoid(tk) {
  const { std, decal, mesh, board, m, keep } = tk;
  const v = (x, y, z) => new THREE.Vector3(x, y, z);
  const root = new THREE.Group();
  const parts = [];
  const add = (obj) => {
    root.add(obj);
    parts.push(obj);
    return obj;
  };

  const torsoMat = std(MODEL_PALETTE.torso, 0.5);
  const orangeMat = std(MODEL_PALETTE.orange, 0.5);
  const magentaMat = std(MODEL_PALETTE.magenta, 0.5);
  const neckMat = std(0x1a1f22, 0.4);

  const shape = new THREE.Shape();
  const pts = [
    [-5.6, 4.25],
    [-2.1, 3.55],
    [2.1, 3.55],
    [5.6, 4.25],
    [5.95, 2.3],
    [4.1, 1.3],
    [3.5, -2.4],
    [2.3, -4.25],
    [-2.3, -4.25],
    [-3.5, -2.4],
    [-4.1, 1.3],
    [-5.95, 2.3],
  ];
  shape.moveTo(...pts[0]);
  pts.slice(1).forEach((p) => shape.lineTo(...p));
  shape.closePath();

  const torsoGeo = keep(
    new THREE.ExtrudeGeometry(shape, {
      depth: 1.1,
      bevelEnabled: true,
      bevelSize: 0.16,
      bevelThickness: 0.16,
      bevelSegments: 3,
    })
  );
  torsoGeo.translate(0, 0, -0.55);
  const torso = add(mesh(torsoGeo, torsoMat));
  torso.position.y = 14;

  const chestUno = add(tk.uno());
  chestUno.rotation.x = Math.PI / 2;
  chestUno.scale.setScalar(0.8);
  chestUno.position.set(0, 15.15, 0.8);

  const shield = add(board(3.3, 0.2, 3.6, decal(drawSensorShield, 300, 327), m.edgeNavy));
  shield.rotation.x = Math.PI / 2;
  shield.position.set(0, 11.95, 0.72);

  const pins = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const pin = mesh(new THREE.BoxGeometry(0.12, 0.9, 0.12), m.steel);
    pin.position.set(-0.6 + i * 0.4, 0, 0);
    pins.add(pin);
  }
  pins.position.set(0, 9.25, 0.1);
  add(pins);

  const neck = add(mesh(new RoundedBoxGeometry(1, 0.9, 0.8, 2, 0.15), neckMat));
  neck.position.set(0, 17.95, 0);

  const head = new THREE.Group();
  head.add(mesh(new RoundedBoxGeometry(2.5, 2.5, 1, 4, 0.35), orangeMat));
  const visor = mesh(new THREE.PlaneGeometry(1.9, 1.9), decal(drawVisor, 256, 256));
  visor.position.z = 0.51;
  head.add(visor);
  head.position.set(0, 19.6, 0);
  add(head);

  for (const sx of [-1, 1]) {
    const shoulder = add(
      mesh(
        new RoundedBoxGeometry(1.9, 1.5, 1.7, 3, 0.2),
        std(MODEL_PALETTE.servoCyan, 0.45)
      )
    );
    shoulder.position.set(sx * 6.3, 16.4, 0);

    add(tk.servoBar(v(sx * 6.6, 15.8, 0), v(sx * 6.85, 11.8, 0), 1.75, 1.7, MODEL_PALETTE.servoCyan));
    add(tk.bar(v(sx * 6.85, 12.1, 0.05), v(sx * 7.05, 7.7, 0.05), 1.3, 2.5, orangeMat, 0.6));
    add(tk.bar(v(sx * 2.9, 10.4, 0), v(sx * 3.1, 6.2, 0), 2.4, 2, torsoMat, 0.3));
    add(tk.servoBar(v(sx * 3.2, 6.9, 0.1), v(sx * 3.35, 1.55, 0.1), 1.85, 1.85, MODEL_PALETTE.servoCyan));

    const foot = add(mesh(new RoundedBoxGeometry(3.2, 1.35, 4, 4, 0.45), magentaMat));
    foot.position.set(sx * 3.35, 0.68, 0.45);
  }

  return finalizeRobot(tk, root, parts);
}

export function buildRobotModel(type) {
  const tk = createToolkit();
  if (type === "arm") return buildArm(tk);
  if (type === "humanoid") return buildHumanoid(tk);
  return buildCrawler(tk);
}
