import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/**
 * Builds crisp, recognizable 3D procedural meshes for each component in the Circuitron Lab catalog.
 */
export function buildLabComponentMesh(typeId) {
  const disposables = [];
  const keep = (item) => {
    disposables.push(item);
    return item;
  };
  const std = (color, roughness = 0.45, metalness = 0.2) =>
    keep(new THREE.MeshStandardMaterial({ color, roughness, metalness }));
  const make = (geo, mat) => {
    keep(geo);
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  };

  const grp = new THREE.Group();
  const gold = std(0xd4af37, 0.3, 0.85);
  const silver = std(0xbac2be, 0.3, 0.8);
  const dark = std(0x161918, 0.4, 0.4);
  const limeMat = keep(
    new THREE.MeshStandardMaterial({
      color: 0xc7f36b,
      emissive: 0xc7f36b,
      emissiveIntensity: 0.9,
      roughness: 0.25,
    })
  );

  switch (typeId) {
    case "esp32": {
      grp.add(make(new RoundedBoxGeometry(2.1, 0.12, 1.1, 2, 0.03), std(0x1a201e, 0.5, 0.2)));
      const shield = make(new THREE.BoxGeometry(0.68, 0.14, 0.76), silver);
      shield.position.set(0.45, 0.13, 0);
      const usb = make(new THREE.BoxGeometry(0.28, 0.14, 0.36), silver);
      usb.position.set(-0.98, 0.12, 0);
      const led = make(new THREE.BoxGeometry(0.1, 0.06, 0.08), limeMat);
      led.position.set(-0.5, 0.09, 0.25);
      for (let i = 0; i < 10; i++) {
        const p1 = make(new THREE.BoxGeometry(0.05, 0.16, 0.05), gold);
        p1.position.set(-0.75 + i * 0.17, 0.1, -0.46);
        const p2 = p1.clone();
        p2.position.z = 0.46;
        grp.add(p1, p2);
      }
      grp.add(shield, usb, led);
      break;
    }

    case "arduino-uno": {
      grp.add(make(new RoundedBoxGeometry(2.2, 0.12, 1.55, 2, 0.03), std(0x1b5e9b, 0.5, 0.15)));
      const usb = make(new THREE.BoxGeometry(0.45, 0.26, 0.38), silver);
      usb.position.set(-0.95, 0.18, -0.35);
      const jack = make(new THREE.BoxGeometry(0.42, 0.24, 0.32), dark);
      jack.position.set(-0.95, 0.17, 0.42);
      const chip = make(new THREE.BoxGeometry(0.9, 0.12, 0.24), dark);
      chip.position.set(0.25, 0.12, 0.1);
      const hdr1 = make(new THREE.BoxGeometry(1.4, 0.16, 0.12), dark);
      hdr1.position.set(0.2, 0.13, -0.64);
      const hdr2 = hdr1.clone();
      hdr2.position.z = 0.64;
      grp.add(usb, jack, chip, hdr1, hdr2);
      break;
    }

    case "hcsr04": {
      grp.add(make(new THREE.BoxGeometry(1.25, 0.55, 0.12), std(0x1b3f73, 0.5, 0.15)));
      for (const x of [-0.32, 0.32]) {
        const cyl = make(new THREE.CylinderGeometry(0.22, 0.22, 0.36, 24), silver);
        cyl.rotation.x = Math.PI / 2;
        cyl.position.set(x, 0.02, -0.2);
        const inner = make(new THREE.CylinderGeometry(0.16, 0.16, 0.04, 20), dark);
        inner.rotation.x = Math.PI / 2;
        inner.position.set(x, 0.02, -0.38);
        grp.add(cyl, inner);
      }
      grp.position.y = 0.28;
      break;
    }

    case "breadboard": {
      grp.add(make(new RoundedBoxGeometry(2.8, 0.22, 1.55, 2, 0.04), std(0xeae8e0, 0.6, 0.05)));
      const groove = make(new THREE.BoxGeometry(2.65, 0.04, 0.12), std(0xc9c6bc, 0.7, 0));
      groove.position.y = 0.11;
      const railTop = make(new THREE.BoxGeometry(2.5, 0.02, 0.04), std(0xc93b3b, 0.5, 0));
      railTop.position.set(0, 0.12, -0.64);
      const railBot = make(new THREE.BoxGeometry(2.5, 0.02, 0.04), std(0x2563eb, 0.5, 0));
      railBot.position.set(0, 0.12, 0.64);
      grp.add(groove, railTop, railBot);
      break;
    }

    case "led": {
      const base = make(new THREE.CylinderGeometry(0.16, 0.18, 0.08, 20), limeMat);
      const bulb = make(new THREE.CylinderGeometry(0.13, 0.13, 0.28, 20), limeMat);
      bulb.position.y = 0.18;
      const dome = make(new THREE.SphereGeometry(0.13, 20, 12), limeMat);
      dome.position.y = 0.32;
      const leg1 = make(new THREE.CylinderGeometry(0.02, 0.02, 0.22, 8), silver);
      leg1.position.set(-0.07, -0.06, 0);
      const leg2 = leg1.clone();
      leg2.position.x = 0.07;
      grp.add(base, bulb, dome, leg1, leg2);
      grp.position.y = 0.15;
      break;
    }

    case "servo": {
      const body = make(new RoundedBoxGeometry(0.8, 0.65, 0.42, 2, 0.05), std(0x1e5b88, 0.45, 0.1));
      body.position.y = 0.32;
      const flange = make(new RoundedBoxGeometry(1.1, 0.08, 0.42, 2, 0.02), std(0x1e5b88, 0.45, 0.1));
      flange.position.y = 0.48;
      const horn = make(new RoundedBoxGeometry(0.65, 0.08, 0.16, 2, 0.03), std(0xf2f1eb, 0.4, 0));
      horn.position.set(0.18, 0.72, 0);
      grp.add(body, flange, horn);
      break;
    }

    case "dc-motor": {
      const gear = make(new RoundedBoxGeometry(1.15, 0.46, 0.42, 2, 0.05), std(0xd99b26, 0.45, 0.1));
      gear.position.y = 0.23;
      const motor = make(new THREE.CylinderGeometry(0.2, 0.2, 0.55, 20), silver);
      motor.rotation.z = Math.PI / 2;
      motor.position.set(0.75, 0.23, 0);
      const shaft = make(new THREE.CylinderGeometry(0.06, 0.06, 0.65, 12), std(0xf2f1eb, 0.4, 0.2));
      shaft.rotation.x = Math.PI / 2;
      shaft.position.set(-0.32, 0.23, 0);
      grp.add(gear, motor, shaft);
      break;
    }

    case "oled": {
      grp.add(make(new THREE.BoxGeometry(0.85, 0.1, 0.85), std(0x14274a, 0.5, 0.15)));
      const scr = make(new THREE.BoxGeometry(0.72, 0.04, 0.52), std(0x090b0c, 0.2, 0.1));
      scr.position.set(0, 0.06, 0.05);
      const txt = make(new THREE.BoxGeometry(0.45, 0.01, 0.08), limeMat);
      txt.position.set(0, 0.085, 0);
      grp.add(scr, txt);
      break;
    }

    case "motor-driver": {
      grp.add(make(new THREE.BoxGeometry(1.3, 0.1, 1.3), std(0x7a1f1d, 0.5, 0.15)));
      const sink = make(new THREE.BoxGeometry(0.55, 0.46, 0.28), dark);
      sink.position.set(0, 0.28, 0);
      const term1 = make(new THREE.BoxGeometry(0.32, 0.22, 0.22), std(0x1b4d7a, 0.5, 0));
      term1.position.set(-0.42, 0.15, -0.45);
      const term2 = term1.clone();
      term2.position.x = 0.42;
      grp.add(sink, term1, term2);
      break;
    }

    case "battery": {
      const pack = make(new RoundedBoxGeometry(1.45, 0.5, 0.95, 3, 0.08), std(0x232826, 0.45, 0.25));
      pack.position.y = 0.25;
      const strip = make(new THREE.BoxGeometry(1.46, 0.08, 0.25), limeMat);
      strip.position.y = 0.48;
      grp.add(pack, strip);
      break;
    }

    case "pir": {
      grp.add(make(new THREE.BoxGeometry(0.9, 0.1, 0.9), std(0x1b4d3e, 0.5, 0.15)));
      const dome = make(new THREE.SphereGeometry(0.32, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), std(0xf2f1eb, 0.35, 0));
      dome.position.y = 0.06;
      grp.add(dome);
      break;
    }

    case "gas-sensor": {
      grp.add(make(new THREE.BoxGeometry(0.9, 0.1, 0.72), std(0x5e1f1d, 0.5, 0.15)));
      const meshCyl = make(new THREE.CylinderGeometry(0.24, 0.24, 0.35, 24), silver);
      meshCyl.position.y = 0.22;
      grp.add(meshCyl);
      break;
    }

    case "buzzer": {
      grp.add(make(new THREE.BoxGeometry(0.65, 0.08, 0.65), std(0x1c2421, 0.5, 0.2)));
      const cyl = make(new THREE.CylinderGeometry(0.24, 0.24, 0.28, 24), dark);
      cyl.position.y = 0.18;
      grp.add(cyl);
      break;
    }

    case "relay": {
      grp.add(make(new THREE.BoxGeometry(1.1, 0.1, 0.72), std(0x1d4073, 0.5, 0.15)));
      const cube = make(new THREE.BoxGeometry(0.48, 0.42, 0.42), std(0x2563eb, 0.4, 0.1));
      cube.position.set(-0.15, 0.25, 0);
      grp.add(cube);
      break;
    }

    case "resistor": {
      const body = make(new THREE.CylinderGeometry(0.08, 0.08, 0.38, 16), std(0xc4a476, 0.5, 0.05));
      body.rotation.z = Math.PI / 2;
      body.position.y = 0.1;
      const wire = make(new THREE.CylinderGeometry(0.02, 0.02, 0.9, 8), silver);
      wire.rotation.z = Math.PI / 2;
      wire.position.y = 0.1;
      grp.add(body, wire);
      break;
    }

    case "jumper-wires": {
      for (const [z, col] of [
        [-0.12, 0xc7f36b],
        [0, 0xef4444],
        [0.12, 0x38bdf8],
      ]) {
        const curve = new THREE.QuadraticBezierCurve3(
          new THREE.Vector3(-0.45, 0.08, z),
          new THREE.Vector3(0, 0.45, z),
          new THREE.Vector3(0.45, 0.08, z)
        );
        const tube = make(new THREE.TubeGeometry(curve, 16, 0.03, 8, false), std(col, 0.45, 0.1));
        grp.add(tube);
      }
      break;
    }

    default: {
      // IR, DHT22, LDR, Soil Moisture
      const pcbColor =
        typeId === "dht22" ? 0x1f6e8c : typeId === "soil-moisture" ? 0x18221f : 0x1e2623;
      grp.add(make(new RoundedBoxGeometry(0.95, 0.1, 0.65, 2, 0.02), std(pcbColor, 0.5, 0.2)));
      const head = make(new THREE.BoxGeometry(0.32, 0.18, 0.32), silver);
      head.position.set(0.2, 0.13, 0);
      grp.add(head);
      break;
    }
  }

  return { group: grp, disposables };
}
