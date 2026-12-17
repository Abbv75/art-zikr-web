import * as THREE from "three";

/**
 * Creates a rounded rectangle THREE.Shape centered at (0, 0).
 */
export function createRoundedRectShape(
  width: number,
  height: number,
  radius: number
): THREE.Shape {
  const s = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  const r = Math.min(radius, width / 2, height / 2);

  s.moveTo(x + r, y);
  s.lineTo(x + width - r, y);
  s.quadraticCurveTo(x + width, y, x + width, y + r);
  s.lineTo(x + width, y + height - r);
  s.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  s.lineTo(x + r, y + height);
  s.quadraticCurveTo(x, y + height, x, y + height - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/**
 * Creates a flat rounded-rectangle ShapeGeometry with clean normalized [0..1] UVs
 * so smartphone and smartwatch screenshots map edge-to-edge without distortion.
 */
export function createRoundedScreenGeometry(
  width: number,
  height: number,
  radius: number,
  curveSegments = 28
): THREE.ShapeGeometry {
  const shape = createRoundedRectShape(width, height, radius);
  const geom = new THREE.ShapeGeometry(shape, curveSegments);
  const pos = geom.attributes.position;
  const uv = new Float32Array(pos.count * 2);

  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i);
    const py = pos.getY(i);
    uv[i * 2] = (px + width / 2) / width;
    uv[i * 2 + 1] = (py + height / 2) / height;
  }
  geom.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return geom;
}

/**
 * Creates a smoothly beveled extruded rounded-rectangle body centered on Z=0.
 */
export function createRoundedBodyGeometry(
  width: number,
  height: number,
  depth: number,
  cornerRadius: number,
  bevelSize: number,
  bevelThickness: number,
  bevelSegments = 10
): THREE.ExtrudeGeometry {
  const innerW = Math.max(0.05, width - bevelSize * 2);
  const innerH = Math.max(0.05, height - bevelSize * 2);
  const innerR = Math.max(0.02, cornerRadius - bevelSize);
  const coreDepth = Math.max(0.01, depth - bevelThickness * 2);

  const shape = createRoundedRectShape(innerW, innerH, innerR);
  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: coreDepth,
    bevelEnabled: true,
    bevelSegments,
    steps: 1,
    bevelSize,
    bevelThickness,
    curveSegments: 28,
  });
  geom.center();
  return geom;
}

/**
 * Builds an arched, realistic wrist strap segment curving smoothly backward (-Z).
 */
function createCurvedStrap(
  isTop: boolean,
  width: number,
  startY: number,
  strapMat: THREE.Material
): THREE.Mesh {
  const sign = isTop ? 1 : -1;
  const segments = 24;
  const geom = new THREE.BoxGeometry(width, 1.85, 0.13, 6, segments, 2);
  const pos = geom.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i);
    const py = pos.getY(i); // -0.925 .. +0.925
    const pz = pos.getZ(i);

    // t goes from 0 at watch lug to 1 at strap tip
    const t = isTop ? (py + 0.925) / 1.85 : (0.925 - py) / 1.85;

    // Gentle wrist curvature backward along -Z
    const angle = t * 0.92;
    const curveRadius = 1.95;
    const ny = startY + sign * Math.sin(angle) * curveRadius;
    const nz = pz - (1 - Math.cos(angle)) * curveRadius - 0.04;

    // Slight taper toward the end of the strap
    const taper = 1 - t * 0.14;
    // Slight dome profile across strap thickness
    const edgeRound = 1 - Math.pow(px / (width / 2), 2) * 0.25;

    pos.setXYZ(i, px * taper, ny, nz + (pz > 0 ? 0.02 * edgeRound : 0));
  }

  geom.computeVertexNormals();
  return new THREE.Mesh(geom, strapMat);
}

/**
 * Builds a realistic multi-layer physical camera lens assembly (outer metallic ring + dark barrel + sapphire lens).
 */
function createCameraLens(
  radius: number,
  protrusion: number,
  ringMat: THREE.Material
): THREE.Group {
  const g = new THREE.Group();

  // Outer titanium/anodized bezel ring
  const outerGeo = new THREE.CylinderGeometry(radius, radius * 1.03, protrusion, 36);
  outerGeo.rotateX(Math.PI / 2);
  const outer = new THREE.Mesh(outerGeo, ringMat);
  outer.position.z = -protrusion / 2;
  g.add(outer);

  // Dark inner recessed housing
  const innerMat = new THREE.MeshStandardMaterial({
    color: 0x090b0c,
    metalness: 0.5,
    roughness: 0.35,
  });
  const innerGeo = new THREE.CylinderGeometry(
    radius * 0.84,
    radius * 0.84,
    protrusion + 0.01,
    32
  );
  innerGeo.rotateX(Math.PI / 2);
  const inner = new THREE.Mesh(innerGeo, innerMat);
  inner.position.z = -protrusion / 2;
  g.add(inner);

  // Optical glass coating disc
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0a1420,
    metalness: 0.15,
    roughness: 0.04,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    reflectivity: 1.0,
  });
  const glassGeo = new THREE.CircleGeometry(radius * 0.78, 32);
  glassGeo.rotateY(Math.PI);
  const glass = new THREE.Mesh(glassGeo, glassMat);
  glass.position.z = -protrusion - 0.008;
  g.add(glass);

  // Tiny deep inner pupil reflection
  const pupilMat = new THREE.MeshStandardMaterial({
    color: 0x162b3d,
    metalness: 0.85,
    roughness: 0.12,
  });
  const pupilGeo = new THREE.CircleGeometry(radius * 0.32, 24);
  pupilGeo.rotateY(Math.PI);
  const pupil = new THREE.Mesh(pupilGeo, pupilMat);
  pupil.position.z = -protrusion - 0.01;
  g.add(pupil);

  return g;
}

/**
 * Builds a CAD-accurate Apple Watch Series 10 (Titanium + Gold Accent).
 */
export function buildAppleWatchModel(
  screenMat: THREE.Material
): THREE.Group {
  const root = new THREE.Group();

  const titaniumMat = new THREE.MeshPhysicalMaterial({
    color: 0x262c29,
    metalness: 0.9,
    roughness: 0.2,
    clearcoat: 0.4,
    clearcoatRoughness: 0.15,
  });

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    metalness: 0.92,
    roughness: 0.22,
  });

  const bezelBlackMat = new THREE.MeshPhysicalMaterial({
    color: 0x060807,
    metalness: 0.1,
    roughness: 0.06,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
  });

  const strapMat = new THREE.MeshStandardMaterial({
    color: 0x14241c,
    metalness: 0.04,
    roughness: 0.72,
  });

  // 1. Sculpted rounded squircle titanium case
  const caseGeo = createRoundedBodyGeometry(2.12, 2.54, 0.44, 0.56, 0.14, 0.14, 12);
  const caseMesh = new THREE.Mesh(caseGeo, titaniumMat);
  root.add(caseMesh);

  // 2. Curved 2.5D edge-to-edge black glass front plate
  const frontGlassGeo = createRoundedBodyGeometry(1.94, 2.36, 0.08, 0.48, 0.035, 0.035, 8);
  const frontGlass = new THREE.Mesh(frontGlassGeo, bezelBlackMat);
  frontGlass.position.z = 0.21;
  root.add(frontGlass);

  // 3. Crisp rounded OLED screen sitting flush on glass
  const screenGeo = createRoundedScreenGeometry(1.78, 2.18, 0.38, 28);
  const screenMesh = new THREE.Mesh(screenGeo, screenMat);
  screenMesh.position.z = 0.252;
  root.add(screenMesh);

  // 4. Slim knurled Digital Crown on right edge (upper)
  const crownGroup = new THREE.Group();
  crownGroup.position.set(1.085, 0.44, 0.01);
  const crownGeo = new THREE.CylinderGeometry(0.145, 0.145, 0.095, 28);
  crownGeo.rotateZ(Math.PI / 2);
  crownGroup.add(new THREE.Mesh(crownGeo, titaniumMat));

  // Subtle gold crown accent ring
  const crownRingGeo = new THREE.TorusGeometry(0.095, 0.013, 12, 28);
  crownRingGeo.rotateY(Math.PI / 2);
  const crownRing = new THREE.Mesh(crownRingGeo, goldMat);
  crownRing.position.x = 0.049;
  crownGroup.add(crownRing);

  // Crown fluted grooves
  for (let i = 0; i < 16; i++) {
    const angle = (i / 16) * Math.PI * 2;
    const ridgeGeo = new THREE.BoxGeometry(0.074, 0.012, 0.012);
    const ridge = new THREE.Mesh(ridgeGeo, titaniumMat);
    ridge.position.set(0, Math.cos(angle) * 0.147, Math.sin(angle) * 0.147);
    crownGroup.add(ridge);
  }
  root.add(crownGroup);

  // 5. Recessed Side Button below crown
  const sideBtnGeo = createRoundedBodyGeometry(0.08, 0.56, 0.13, 0.035, 0.015, 0.015, 4);
  const sideBtn = new THREE.Mesh(sideBtnGeo, titaniumMat);
  sideBtn.position.set(1.06, -0.34, 0.01);
  root.add(sideBtn);

  // 6. Ceramic optical heart-rate sensor back dome
  const backDomeGeo = new THREE.SphereGeometry(0.76, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.42);
  backDomeGeo.rotateX(-Math.PI / 2);
  backDomeGeo.scale(1, 1, 0.25);
  const backDome = new THREE.Mesh(backDomeGeo, bezelBlackMat);
  backDome.position.z = -0.18;
  root.add(backDome);

  // Optical sensor ring on back
  const sensorRingGeo = new THREE.RingGeometry(0.32, 0.42, 32);
  sensorRingGeo.rotateY(Math.PI);
  const sensorRing = new THREE.Mesh(
    sensorRingGeo,
    new THREE.MeshStandardMaterial({
      color: 0x1a3829,
      emissive: 0x104c2e,
      emissiveIntensity: 0.4,
      roughness: 0.2,
    })
  );
  sensorRing.position.z = -0.34;
  root.add(sensorRing);

  // 7. Strap lugs & curved fluoroelastomer sport bands
  const lugGeo = createRoundedBodyGeometry(1.36, 0.16, 0.24, 0.06, 0.02, 0.02, 4);
  const topLug = new THREE.Mesh(lugGeo, titaniumMat);
  topLug.position.set(0, 1.24, -0.02);
  root.add(topLug);

  const botLug = new THREE.Mesh(lugGeo, titaniumMat);
  botLug.position.set(0, -1.24, -0.02);
  root.add(botLug);

  root.add(createCurvedStrap(true, 1.26, 1.22, strapMat));
  root.add(createCurvedStrap(false, 1.26, -1.22, strapMat));

  // Gold pin clasp on lower strap
  const pinGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.06, 20);
  pinGeo.rotateX(Math.PI / 2);
  const pin = new THREE.Mesh(pinGeo, goldMat);
  pin.position.set(0, -2.35, -0.42);
  pin.rotation.x = 0.55;
  root.add(pin);

  return root;
}

/**
 * Builds a CAD-accurate Samsung Galaxy Watch 5 (Circular Titanium Wear OS).
 */
export function buildGalaxyWatchModel(
  screenMat: THREE.Material
): THREE.Group {
  const root = new THREE.Group();

  const titaniumMat = new THREE.MeshPhysicalMaterial({
    color: 0x2b332f,
    metalness: 0.9,
    roughness: 0.22,
    clearcoat: 0.35,
  });

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    metalness: 0.92,
    roughness: 0.22,
  });

  const darkGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x060807,
    metalness: 0.1,
    roughness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
  });

  const strapMat = new THREE.MeshStandardMaterial({
    color: 0x15251d,
    metalness: 0.04,
    roughness: 0.75,
  });

  // 1. Turned circular titanium case
  const caseGeo = new THREE.CylinderGeometry(1.36, 1.4, 0.38, 64);
  caseGeo.rotateX(Math.PI / 2);
  root.add(new THREE.Mesh(caseGeo, titaniumMat));

  // Chamfered top bezel ring
  const bezelGeo = new THREE.TorusGeometry(1.32, 0.085, 24, 72);
  const bezel = new THREE.Mesh(bezelGeo, titaniumMat);
  bezel.position.z = 0.17;
  root.add(bezel);

  // Sapphire front bezel backdrop
  const glassBackGeo = new THREE.CircleGeometry(1.28, 64);
  const glassBack = new THREE.Mesh(glassBackGeo, darkGlassMat);
  glassBack.position.z = 0.21;
  root.add(glassBack);

  // Circular AMOLED screen
  const screenGeo = new THREE.CircleGeometry(1.18, 64);
  const screenMesh = new THREE.Mesh(screenGeo, screenMat);
  screenMesh.position.z = 0.216;
  root.add(screenMesh);

  // Two right-side pill hardware buttons tangent to the circular rim (2 o'clock & 4 o'clock)
  const btnGeo = createRoundedBodyGeometry(0.12, 0.42, 0.14, 0.05, 0.015, 0.015, 4);
  const goldTrimGeo = createRoundedBodyGeometry(0.025, 0.34, 0.15, 0.012, 0.004, 0.004, 3);
  const btnRadius = 1.38;

  // Upper button (Home, +22° tangent to circular case)
  const homeAngle = 0.38;
  const homeGroup = new THREE.Group();
  homeGroup.position.set(
    Math.cos(homeAngle) * btnRadius,
    Math.sin(homeAngle) * btnRadius,
    0.01
  );
  homeGroup.rotation.z = homeAngle;
  homeGroup.add(new THREE.Mesh(btnGeo, titaniumMat));
  const homeTrim = new THREE.Mesh(goldTrimGeo, goldMat);
  homeTrim.position.x = 0.055;
  homeGroup.add(homeTrim);
  root.add(homeGroup);

  // Lower button (Back, -22° tangent to circular case)
  const backAngle = -0.38;
  const backGroup = new THREE.Group();
  backGroup.position.set(
    Math.cos(backAngle) * btnRadius,
    Math.sin(backAngle) * btnRadius,
    0.01
  );
  backGroup.rotation.z = backAngle;
  backGroup.add(new THREE.Mesh(btnGeo, titaniumMat));
  root.add(backGroup);

  // Organic swept lugs curving seamlessly out of the circular watch case (Galaxy Watch 5 silhouette)
  const makeSweptLug = (signX: number, signY: number) => {
    const s = new THREE.Shape();
    // Start nestled inside the circular case edge at ~38° and sweep smoothly along the round contour
    s.moveTo(0.55 * signX, 1.18 * signY);
    s.quadraticCurveTo(0.82 * signX, 1.06 * signY, 0.94 * signX, 0.96 * signY);
    s.bezierCurveTo(
      0.86 * signX,
      1.26 * signY,
      0.77 * signX,
      1.48 * signY,
      0.71 * signX,
      1.64 * signY
    );
    s.quadraticCurveTo(0.65 * signX, 1.71 * signY, 0.57 * signX, 1.66 * signY);
    s.lineTo(0.55 * signX, 1.18 * signY);

    const g = new THREE.ExtrudeGeometry(s, {
      depth: 0.19,
      bevelEnabled: true,
      bevelThickness: 0.045,
      bevelSize: 0.035,
      bevelSegments: 8,
      curveSegments: 24,
    });
    g.translate(0, 0, -0.095);
    const mesh = new THREE.Mesh(g, titaniumMat);
    mesh.position.z = -0.02;
    return mesh;
  };

  root.add(makeSweptLug(1, 1));
  root.add(makeSweptLug(-1, 1));
  root.add(makeSweptLug(1, -1));
  root.add(makeSweptLug(-1, -1));

  // Gapless curved sport straps tucked seamlessly under the circular bezel contour
  root.add(createCurvedStrap(true, 1.12, 1.16, strapMat));
  root.add(createCurvedStrap(false, 1.12, -1.16, strapMat));

  // BioActive sensor back
  const backGeo = new THREE.CylinderGeometry(1.05, 1.12, 0.08, 48);
  backGeo.rotateX(Math.PI / 2);
  const backMesh = new THREE.Mesh(backGeo, darkGlassMat);
  backMesh.position.z = -0.21;
  root.add(backMesh);

  return root;
}

/**
 * Builds a CAD-accurate iPhone 16 Pro (Natural/Gold Titanium + Dynamic Island + Triple Pro Camera).
 */
export function buildIPhoneProModel(
  screenMat: THREE.Material
): THREE.Group {
  const root = new THREE.Group();

  const titaniumMat = new THREE.MeshPhysicalMaterial({
    color: 0x3b423e,
    metalness: 0.92,
    roughness: 0.22,
    clearcoat: 0.35,
    clearcoatRoughness: 0.18,
  });

  const matteBackMat = new THREE.MeshPhysicalMaterial({
    color: 0x1b2620,
    metalness: 0.12,
    roughness: 0.42,
    clearcoat: 0.25,
    clearcoatRoughness: 0.35,
  });

  const bezelBlackMat = new THREE.MeshPhysicalMaterial({
    color: 0x050706,
    metalness: 0.1,
    roughness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
  });

  const W = 2.26;
  const H = 4.64;
  const D = 0.24;

  // 1. Chamfered brushed titanium frame
  const frameGeo = createRoundedBodyGeometry(W, H, D, 0.36, 0.05, 0.05, 10);
  root.add(new THREE.Mesh(frameGeo, titaniumMat));

  // 2. Front glass bezel plate
  const frontBezelGeo = createRoundedScreenGeometry(W - 0.08, H - 0.08, 0.32, 28);
  const frontBezel = new THREE.Mesh(frontBezelGeo, bezelBlackMat);
  frontBezel.position.z = D / 2 + 0.002;
  root.add(frontBezel);

  // 3. Rounded-corner OLED screen displaying real iPhone screenshot
  const screenGeo = createRoundedScreenGeometry(W - 0.17, H - 0.17, 0.27, 28);
  const screenMesh = new THREE.Mesh(screenGeo, screenMat);
  screenMesh.position.z = D / 2 + 0.005;
  root.add(screenMesh);

  // 4. Dynamic Island pill at top center
  const islandGeo = createRoundedScreenGeometry(0.62, 0.17, 0.085, 16);
  const islandMesh = new THREE.Mesh(islandGeo, bezelBlackMat);
  islandMesh.position.set(0, H / 2 - 0.26, D / 2 + 0.008);
  root.add(islandMesh);

  // Front lens inside Dynamic Island
  const frontLensGeo = new THREE.CircleGeometry(0.042, 16);
  const frontLens = new THREE.Mesh(
    frontLensGeo,
    new THREE.MeshStandardMaterial({ color: 0x142538, metalness: 0.9, roughness: 0.1 })
  );
  frontLens.position.set(0.18, H / 2 - 0.26, D / 2 + 0.01);
  root.add(frontLens);

  // 5. Matte frosted glass back panel
  const backPanelGeo = createRoundedScreenGeometry(W - 0.1, H - 0.1, 0.31, 28);
  backPanelGeo.rotateY(Math.PI);
  const backPanel = new THREE.Mesh(backPanelGeo, matteBackMat);
  backPanel.position.z = -D / 2 - 0.003;
  root.add(backPanel);

  // 6. Raised Glass Pro Camera Plateau (top-left on back -> +X when looking from front, -X from back)
  const plateauMat = new THREE.MeshPhysicalMaterial({
    color: 0x151f1a,
    metalness: 0.25,
    roughness: 0.12,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
  });
  const plateauGeo = createRoundedBodyGeometry(1.04, 1.08, 0.08, 0.22, 0.025, 0.025, 6);
  const plateau = new THREE.Mesh(plateauGeo, plateauMat);
  plateau.position.set(0.46, H / 2 - 0.72, -D / 2 - 0.03);
  root.add(plateau);

  // 3 Physical Pro Camera Lenses
  const lensPositions = [
    [0.7, H / 2 - 0.47],
    [0.7, H / 2 - 0.97],
    [0.24, H / 2 - 0.72],
  ];
  lensPositions.forEach(([lx, ly]) => {
    const lens = createCameraLens(0.21, 0.075, titaniumMat);
    lens.position.set(lx, ly, -D / 2 - 0.065);
    root.add(lens);
  });

  // LiDAR & True Tone Flash
  const lidarGeo = new THREE.CircleGeometry(0.085, 20);
  lidarGeo.rotateY(Math.PI);
  const lidar = new THREE.Mesh(lidarGeo, bezelBlackMat);
  lidar.position.set(0.24, H / 2 - 1.02, -D / 2 - 0.072);
  root.add(lidar);

  const flashGeo = new THREE.CircleGeometry(0.075, 20);
  flashGeo.rotateY(Math.PI);
  const flash = new THREE.Mesh(
    flashGeo,
    new THREE.MeshStandardMaterial({
      color: 0xf6ebd2,
      emissive: 0x3b3019,
      roughness: 0.2,
    })
  );
  flash.position.set(0.24, H / 2 - 0.42, -D / 2 - 0.072);
  root.add(flash);

  // 7. Sleek flush Side Titanium Hardware Buttons (Power right, Action + Vol Up/Down left)
  const powerGeo = createRoundedBodyGeometry(0.022, 0.42, 0.045, 0.01, 0.004, 0.004, 3);
  const powerBtn = new THREE.Mesh(powerGeo, titaniumMat);
  powerBtn.position.set(W / 2 + 0.004, 0.56, 0);
  root.add(powerBtn);

  const actionGeo = createRoundedBodyGeometry(0.022, 0.18, 0.045, 0.01, 0.004, 0.004, 3);
  const actionBtn = new THREE.Mesh(actionGeo, titaniumMat);
  actionBtn.position.set(-W / 2 - 0.004, 1.18, 0);
  root.add(actionBtn);

  const volGeo = createRoundedBodyGeometry(0.022, 0.3, 0.045, 0.01, 0.004, 0.004, 3);
  const volUp = new THREE.Mesh(volGeo, titaniumMat);
  volUp.position.set(-W / 2 - 0.004, 0.72, 0);
  root.add(volUp);

  const volDn = new THREE.Mesh(volGeo, titaniumMat);
  volDn.position.set(-W / 2 - 0.004, 0.28, 0);
  root.add(volDn);

  // Flush stadium-rounded USB-C port on bottom rail (zero protrusion)
  const usbcRimGeo = createRoundedScreenGeometry(0.24, 0.078, 0.039, 16);
  usbcRimGeo.rotateX(Math.PI / 2);
  const usbcRim = new THREE.Mesh(usbcRimGeo, bezelBlackMat);
  usbcRim.position.set(0, -H / 2 - 0.0008, 0);
  root.add(usbcRim);

  const usbcTongueGeo = createRoundedScreenGeometry(0.14, 0.02, 0.01, 8);
  usbcTongueGeo.rotateX(Math.PI / 2);
  const usbcTongue = new THREE.Mesh(usbcTongueGeo, titaniumMat);
  usbcTongue.position.set(0, -H / 2 - 0.0012, 0);
  root.add(usbcTongue);

  return root;
}

/**
 * Builds a CAD-accurate Samsung Galaxy S24 Ultra (Sharp Titanium Frame + 5 Floating Rear Lenses + S-Pen).
 */
export function buildGalaxyS24UltraModel(
  screenMat: THREE.Material
): THREE.Group {
  const root = new THREE.Group();

  const titaniumMat = new THREE.MeshPhysicalMaterial({
    color: 0x353c38,
    metalness: 0.9,
    roughness: 0.24,
    clearcoat: 0.3,
    clearcoatRoughness: 0.2,
  });

  const goldRingMat = new THREE.MeshStandardMaterial({
    color: 0xbda14a,
    metalness: 0.9,
    roughness: 0.24,
  });

  const matteBackMat = new THREE.MeshPhysicalMaterial({
    color: 0x16211b,
    metalness: 0.14,
    roughness: 0.46,
    clearcoat: 0.2,
  });

  const bezelBlackMat = new THREE.MeshPhysicalMaterial({
    color: 0x050706,
    metalness: 0.1,
    roughness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
  });

  const W = 2.34;
  const H = 4.76;
  const D = 0.25;

  // 1. Iconic architectural flat sharp-cornered Titanium chassis (tight 0.09 corner radius)
  const frameGeo = createRoundedBodyGeometry(W, H, D, 0.09, 0.032, 0.035, 8);
  root.add(new THREE.Mesh(frameGeo, titaniumMat));

  // 2. Front glass bezel plate
  const frontBezelGeo = createRoundedScreenGeometry(W - 0.06, H - 0.06, 0.06, 16);
  const frontBezel = new THREE.Mesh(frontBezelGeo, bezelBlackMat);
  frontBezel.position.z = D / 2 + 0.002;
  root.add(frontBezel);

  // 3. Edge-to-edge flat AMOLED display with real Android S24 Ultra screenshot
  const screenGeo = createRoundedScreenGeometry(W - 0.13, H - 0.14, 0.045, 16);
  const screenMesh = new THREE.Mesh(screenGeo, screenMat);
  screenMesh.position.z = D / 2 + 0.005;
  root.add(screenMesh);

  // 4. Tiny centered punch-hole selfie camera
  const punchGeo = new THREE.CircleGeometry(0.055, 20);
  const punchMesh = new THREE.Mesh(punchGeo, bezelBlackMat);
  punchMesh.position.set(0, H / 2 - 0.2, D / 2 + 0.008);
  root.add(punchMesh);

  // 5. Matte frosted glass back panel
  const backPanelGeo = createRoundedScreenGeometry(W - 0.08, H - 0.08, 0.06, 16);
  backPanelGeo.rotateY(Math.PI);
  const backPanel = new THREE.Mesh(backPanelGeo, matteBackMat);
  backPanel.position.z = -D / 2 - 0.003;
  root.add(backPanel);

  // 6. Iconic S24 Ultra 5 floating individual rear camera rings (no camera bump!)
  const mainColX = 0.68;
  const mainLensYs = [H / 2 - 0.56, H / 2 - 1.12, H / 2 - 1.68];
  mainLensYs.forEach((ly) => {
    const lens = createCameraLens(0.205, 0.09, goldRingMat);
    lens.position.set(mainColX, ly, -D / 2 - 0.004);
    root.add(lens);
  });

  // Secondary column: Laser AF + Periscope lens + LED Flash
  const subColX = 0.16;
  const topSubLens = createCameraLens(0.125, 0.065, titaniumMat);
  topSubLens.position.set(subColX, H / 2 - 0.58, -D / 2 - 0.004);
  root.add(topSubLens);

  const botSubLens = createCameraLens(0.135, 0.075, titaniumMat);
  botSubLens.position.set(subColX, H / 2 - 1.14, -D / 2 - 0.004);
  root.add(botSubLens);

  const flashGeo = new THREE.CircleGeometry(0.068, 20);
  flashGeo.rotateY(Math.PI);
  const flash = new THREE.Mesh(
    flashGeo,
    new THREE.MeshStandardMaterial({ color: 0xf7ecd4, roughness: 0.25 })
  );
  flash.position.set(subColX, H / 2 - 0.86, -D / 2 - 0.007);
  root.add(flash);

  // 7. Sleek flush Right-side Volume Rocker + Power Button (Samsung layout)
  const volRockerGeo = createRoundedBodyGeometry(0.022, 0.54, 0.045, 0.01, 0.004, 0.004, 3);
  const volRocker = new THREE.Mesh(volRockerGeo, titaniumMat);
  volRocker.position.set(W / 2 + 0.004, 0.95, 0);
  root.add(volRocker);

  const powerGeo = createRoundedBodyGeometry(0.022, 0.28, 0.045, 0.01, 0.004, 0.004, 3);
  const powerBtn = new THREE.Mesh(powerGeo, titaniumMat);
  powerBtn.position.set(W / 2 + 0.004, 0.28, 0);
  root.add(powerBtn);

  // Compact flush S-Pen clicker dock (bottom-left) + flush rounded USB-C port
  const spenSlotGeo = createRoundedScreenGeometry(0.145, 0.095, 0.045, 16);
  spenSlotGeo.rotateX(Math.PI / 2);
  const spenSlot = new THREE.Mesh(spenSlotGeo, bezelBlackMat);
  spenSlot.position.set(-0.74, -H / 2 - 0.0006, 0);
  root.add(spenSlot);

  const spenCapGeo = createRoundedBodyGeometry(0.12, 0.012, 0.074, 0.036, 0.003, 0.003, 4);
  const spenCap = new THREE.Mesh(spenCapGeo, goldRingMat);
  spenCap.position.set(-0.74, -H / 2 - 0.002, 0);
  root.add(spenCap);

  const usbcRimGeo = createRoundedScreenGeometry(0.24, 0.078, 0.039, 16);
  usbcRimGeo.rotateX(Math.PI / 2);
  const usbcRim = new THREE.Mesh(usbcRimGeo, bezelBlackMat);
  usbcRim.position.set(0, -H / 2 - 0.0008, 0);
  root.add(usbcRim);

  const usbcTongueGeo = createRoundedScreenGeometry(0.14, 0.02, 0.01, 8);
  usbcTongueGeo.rotateX(Math.PI / 2);
  const usbcTongue = new THREE.Mesh(usbcTongueGeo, titaniumMat);
  usbcTongue.position.set(0, -H / 2 - 0.0012, 0);
  root.add(usbcTongue);

  return root;
}
