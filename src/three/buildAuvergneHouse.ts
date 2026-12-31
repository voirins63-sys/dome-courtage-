import * as THREE from 'three';
import { ProceduralTextureSet } from './auvergneTextures';

export type HouseZoneId =
  | 'toiture'
  | 'alu'
  | 'facade'
  | 'isolation'
  | 'pompe-a-chaleur'
  | 'menuiserie'
  | 'sols'
  | 'murs'
  | 'plafonds'
  | 'chauffage'
  | 'plomberie'
  | 'electricite';

export type ViewMode3D = 'exterieur' | 'interieur';

export interface ZoneEntry {
  id: HouseZoneId;
  mode: ViewMode3D;
  meshes: THREE.Mesh[];
  materials: THREE.MeshStandardMaterial[];
  baseEmissive: number[];
  baseColors: THREE.Color[];
  outlineLines: THREE.LineSegments[];
}

export interface HouseAssembly {
  root: THREE.Group;
  roofGroup: THREE.Group;
  frontWallGroup: THREE.Group;
  ceilingGroup: THREE.Group;
  insulationGroup: THREE.Group;
  heatPumpFanGroup: THREE.Group;
  zoneEntries: Record<HouseZoneId, ZoneEntry>;
  zoneAnchors: Record<HouseZoneId, THREE.Vector3>;
  interactiveMeshes: THREE.Mesh[];
  dispose: () => void;
}

// Contemporary French "maison de lotissement" dimensions (main wing + attached flat-roof garage)
const MAIN_W = 7.6; // X: -5.2 .. 2.4
const MAIN_CX = -1.4;
const MAIN_MIN_X = MAIN_CX - MAIN_W * 0.5; // -5.2
const MAIN_MAX_X = MAIN_CX + MAIN_W * 0.5; // 2.4
const MAIN_D = 5.4; // Z: -2.7 .. 2.7
const WALL_H = 2.95; // Ground floor to eaves
const ROOF_PEAK = 4.68; // Contemporary gentle pitch peak
const WALL_T = 0.24;

const GAR_W = 3.2; // X: 2.4 .. 5.6
const GAR_CX = MAIN_MAX_X + GAR_W * 0.5; // 4.0
const GAR_MAX_X = MAIN_MAX_X + GAR_W; // 5.6
const GAR_D = 4.8; // Z: -2.4 .. 2.4
const GAR_H = 2.65;
const GAR_PARAPET_H = 0.28;

const BASE_Y = 0.22; // Architectural plinth top height

function createZoneEntry(id: HouseZoneId, mode: ViewMode3D): ZoneEntry {
  return {
    id,
    mode,
    meshes: [],
    materials: [],
    baseEmissive: [],
    baseColors: [],
    outlineLines: [],
  };
}

function registerMesh(
  mesh: THREE.Mesh,
  zone: ZoneEntry,
  interactiveMeshes: THREE.Mesh[],
  addOutline = true
) {
  mesh.userData.zoneId = zone.id;
  mesh.userData.zoneMode = zone.mode;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  zone.meshes.push(mesh);
  interactiveMeshes.push(mesh);

  const mat = mesh.material as THREE.MeshStandardMaterial;
  if (mat && !zone.materials.includes(mat)) {
    zone.materials.push(mat);
    zone.baseEmissive.push(mat.emissive.getHex());
    zone.baseColors.push(mat.color.clone());
  }

  if (addOutline) {
    const edges = new THREE.EdgesGeometry(mesh.geometry, 32);
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x2a6b4a,
      transparent: true,
      opacity: 0,
      depthTest: true,
    });
    const line = new THREE.LineSegments(edges, lineMat);
    line.renderOrder = 3;
    mesh.add(line);
    zone.outlineLines.push(line);
  }
}

function cloneStdMat(params: THREE.MeshStandardMaterialParameters) {
  return new THREE.MeshStandardMaterial(params);
}

export function buildAuvergneHouse(
  textures: ProceduralTextureSet,
  isSoftwareGl: boolean
): HouseAssembly {
  const root = new THREE.Group();
  const roofGroup = new THREE.Group();
  const frontWallGroup = new THREE.Group();
  const ceilingGroup = new THREE.Group();
  const insulationGroup = new THREE.Group();
  const heatPumpFanGroup = new THREE.Group();

  const interactiveMeshes: THREE.Mesh[] = [];

  const zoneEntries: Record<HouseZoneId, ZoneEntry> = {
    toiture: createZoneEntry('toiture', 'exterieur'),
    alu: createZoneEntry('alu', 'exterieur'),
    facade: createZoneEntry('facade', 'exterieur'),
    isolation: createZoneEntry('isolation', 'exterieur'),
    'pompe-a-chaleur': createZoneEntry('pompe-a-chaleur', 'exterieur'),
    menuiserie: createZoneEntry('menuiserie', 'exterieur'),
    sols: createZoneEntry('sols', 'interieur'),
    murs: createZoneEntry('murs', 'interieur'),
    plafonds: createZoneEntry('plafonds', 'interieur'),
    chauffage: createZoneEntry('chauffage', 'interieur'),
    plomberie: createZoneEntry('plomberie', 'interieur'),
    electricite: createZoneEntry('electricite', 'interieur'),
  };

  // --- Dedicated isolated PBR materials per zone (zero highlight bleed!) ---
  const facadeMat = cloneStdMat({
    map: textures.volvicAlbedo,
    bumpMap: textures.volvicBump,
    bumpScale: 0.022,
    roughness: 0.9,
    metalness: 0.01,
  });

  const soubassementMat = cloneStdMat({
    color: 0x62696b, // Crisp grey plinth base band (soubassement enduit)
    roughness: 0.88,
    metalness: 0.02,
  });

  const roofMat = cloneStdMat({
    map: textures.slateAlbedo,
    bumpMap: textures.slateBump,
    bumpScale: 0.032,
    roughness: 0.68,
    metalness: 0.08,
  });

  const flatRoofMat = cloneStdMat({
    color: 0x565d60, // Gravel/EPDM flat garage roof membrane
    roughness: 0.92,
    metalness: 0.04,
  });

  const ridgeMat = cloneStdMat({
    color: 0x2b3238,
    roughness: 0.38,
    metalness: 0.72,
  });

  const aluMat = cloneStdMat({
    color: 0x293036, // RAL 7016 Anthracite aluminum
    roughness: 0.32,
    metalness: 0.82,
  });

  const menuiserieAluMat = cloneStdMat({
    color: 0x2a3238, // Dedicated RAL 7016 for windows, bay, garage & entry door
    roughness: 0.3,
    metalness: 0.78,
  });

  const menuiserieDoorMat = cloneStdMat({
    color: 0x323b42,
    roughness: 0.34,
    metalness: 0.68,
  });

  const menuiserieShutterBoxMat = cloneStdMat({
    color: 0x272e34,
    roughness: 0.36,
    metalness: 0.7,
  });

  const woodCladMat = cloneStdMat({
    map: textures.oakWoodAlbedo,
    roughness: 0.76,
    metalness: 0.02,
  });

  const insulationMat = cloneStdMat({
    map: textures.insulationAlbedo,
    roughness: 0.95,
    metalness: 0.0,
    transparent: true,
    opacity: 0.96,
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xb7cad6,
    roughness: 0.07,
    metalness: 0.12,
    transparent: true,
    opacity: isSoftwareGl ? 0.52 : 0.38,
    transmission: isSoftwareGl ? 0 : 0.45,
    ior: 1.5,
  });

  const frostedGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xe3eaed,
    roughness: 0.55,
    metalness: 0.04,
    transparent: true,
    opacity: 0.82,
  });

  const stainlessMat = new THREE.MeshStandardMaterial({
    color: 0xd0d5d8,
    roughness: 0.22,
    metalness: 0.92,
  });

  const hpBodyMat = cloneStdMat({
    color: 0xebedea,
    roughness: 0.36,
    metalness: 0.3,
  });

  const hpDarkMat = cloneStdMat({
    color: 0x23292d,
    roughness: 0.44,
    metalness: 0.72,
  });

  const pacPadMat = cloneStdMat({
    color: 0x767c79,
    roughness: 0.92,
    metalness: 0.02,
  });

  const pacCopperMat = cloneStdMat({
    color: 0xb97a52,
    roughness: 0.3,
    metalness: 0.86,
  });

  const interiorFloorMat = cloneStdMat({
    map: textures.oakFloorAlbedo,
    roughness: 0.74,
    metalness: 0.02,
  });

  const bathTileMat = cloneStdMat({
    color: 0xd7dbd6,
    roughness: 0.52,
    metalness: 0.04,
  });

  const garageFloorMat = new THREE.MeshStandardMaterial({
    color: 0xaab0ac,
    roughness: 0.9,
    metalness: 0.02,
  });

  const interiorWallMat = cloneStdMat({
    map: textures.limePlasterAlbedo,
    roughness: 0.92,
    metalness: 0.0,
  });

  const accentWallMat = cloneStdMat({
    color: 0x8ea393, // Soft botanical sage accent wall inside living room
    roughness: 0.92,
    metalness: 0.0,
  });

  const ceilingDrywallMat = cloneStdMat({
    map: textures.limePlasterAlbedo,
    roughness: 0.9,
    metalness: 0.0,
  });

  const ceilingFrameMat = cloneStdMat({
    color: 0xc2c6c1,
    roughness: 0.55,
    metalness: 0.45,
  });

  const heatingPipeMat = cloneStdMat({
    color: 0xc85c38,
    roughness: 0.42,
    metalness: 0.4,
  });

  const radiatorMat = cloneStdMat({
    color: 0xf5f6f3,
    roughness: 0.28,
    metalness: 0.36,
  });

  const plumbingCeramicMat = cloneStdMat({
    color: 0xf7f8f5,
    roughness: 0.2,
    metalness: 0.05,
  });

  const plumbingPipeMat = cloneStdMat({
    color: 0xb97a52,
    roughness: 0.3,
    metalness: 0.86,
  });

  const electricPanelMat = cloneStdMat({
    color: 0xf0f2ef,
    roughness: 0.34,
    metalness: 0.25,
  });

  const electricAccentMat = cloneStdMat({
    color: 0x3b6690,
    roughness: 0.45,
    metalness: 0.35,
  });

  const furnitureWoodMat = new THREE.MeshStandardMaterial({
    map: textures.oakWoodAlbedo,
    roughness: 0.74,
    metalness: 0.02,
  });

  const floorTopY = BASE_Y + 0.22; // 0.44

  // --- 0. Architectural drafting plinth, lawn, driveway, terrace & lotissement perimeter ---
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(17.6, BASE_Y, 12.6),
    new THREE.MeshStandardMaterial({
      map: textures.plinthGridAlbedo,
      roughness: 0.95,
    })
  );
  plinth.position.set(0.2, BASE_Y * 0.5, 0.2);
  plinth.receiveShadow = true;
  root.add(plinth);

  const plinthRim = new THREE.Mesh(
    new THREE.BoxGeometry(17.68, 0.04, 12.68),
    new THREE.MeshStandardMaterial({ color: 0x2c3832, roughness: 0.82 })
  );
  plinthRim.position.set(0.2, 0.02, 0.2);
  root.add(plinthRim);

  // Manicured subdivision lawn pad
  const lawn = new THREE.Mesh(
    new THREE.BoxGeometry(16.2, 0.035, 11.2),
    new THREE.MeshStandardMaterial({
      map: textures.lawnAlbedo,
      roughness: 0.96,
    })
  );
  lawn.position.set(0.2, BASE_Y + 0.018, 0.25);
  lawn.receiveShadow = true;
  root.add(lawn);

  // Gravel / mineral driveway leading to the sectional garage door
  const driveway = new THREE.Mesh(
    new THREE.BoxGeometry(3.48, 0.045, 3.45),
    new THREE.MeshStandardMaterial({
      map: textures.drivewayAlbedo,
      roughness: 0.94,
    })
  );
  driveway.position.set(GAR_CX, BASE_Y + 0.028, 4.1);
  driveway.receiveShadow = true;
  root.add(driveway);

  // Crisp curb edging along driveway left side
  const curbMat = new THREE.MeshStandardMaterial({ color: 0xbfc3be, roughness: 0.9 });
  const driveCurbL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 3.45), curbMat);
  driveCurbL.position.set(GAR_CX - 1.74, BASE_Y + 0.04, 4.1);
  driveCurbL.receiveShadow = true;
  root.add(driveCurbL);

  const driveCurbR = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 3.45), curbMat);
  driveCurbR.position.set(GAR_CX + 1.74, BASE_Y + 0.04, 4.1);
  driveCurbR.receiveShadow = true;
  root.add(driveCurbR);

  // Contemporary wooden deck terrace (*terrasse bois*) in front of the sliding bay window
  const terrace = new THREE.Mesh(
    new THREE.BoxGeometry(5.2, 0.14, 2.25),
    woodCladMat
  );
  terrace.position.set(-2.55, BASE_Y + 0.075, 3.8);
  terrace.castShadow = true;
  terrace.receiveShadow = true;
  root.add(terrace);

  // Subtle outdoor terrace lounge table + two low minimalist chairs
  const extTableMat = new THREE.MeshStandardMaterial({ color: 0x3b4449, roughness: 0.55, metalness: 0.3 });
  const extTable = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.06, 0.72), extTableMat);
  extTable.position.set(-2.55, BASE_Y + 0.52, 4.0);
  extTable.castShadow = true;
  root.add(extTable);

  [
    [-3.02, 3.72],
    [-2.08, 3.72],
    [-3.02, 4.28],
    [-2.08, 4.28],
  ].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.36, 0.045), extTableMat);
    leg.position.set(lx, BASE_Y + 0.32, lz);
    root.add(leg);
  });

  // Modern concrete stepping pavers from driveway to entrance porch
  const paverMat = new THREE.MeshStandardMaterial({ color: 0xced2cc, roughness: 0.9 });
  [0, 1, 2].forEach((idx) => {
    const paver = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.05, 0.55), paverMat);
    paver.position.set(1.05, BASE_Y + 0.035, 3.05 + idx * 0.78);
    paver.receiveShadow = true;
    root.add(paver);
  });

  // Subdivision low rendered perimeter wall (*muret enduit*) + modern anthracite slat fence
  const muretMat = new THREE.MeshStandardMaterial({ color: 0xe6e3dc, roughness: 0.92 });
  const fenceMat = new THREE.MeshStandardMaterial({ color: 0x2f373d, roughness: 0.42, metalness: 0.65 });

  const muretFront = new THREE.Mesh(new THREE.BoxGeometry(9.0, 0.58, 0.22), muretMat);
  muretFront.position.set(-2.65, BASE_Y + 0.31, 5.55);
  muretFront.castShadow = true;
  muretFront.receiveShadow = true;
  root.add(muretFront);

  const muretCap = new THREE.Mesh(new THREE.BoxGeometry(9.08, 0.06, 0.28), curbMat);
  muretCap.position.set(-2.65, BASE_Y + 0.63, 5.55);
  root.add(muretCap);

  // Horizontal aluminum fence slats along the muret
  for (let s = 0; s < 3; s++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(8.92, 0.06, 0.035), fenceMat);
    slat.position.set(-2.65, BASE_Y + 0.76 + s * 0.13, 5.55);
    root.add(slat);
  }
  [-7.08, -4.15, -1.2, 1.78].forEach((px) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.52, 0.08), fenceMat);
    post.position.set(px, BASE_Y + 0.89, 5.55);
    root.add(post);
  });

  // Neatly trimmed subdivision garden hedge (*haie*) along left and back-right plot edges
  const hedgeMat = new THREE.MeshStandardMaterial({ color: 0x5c775c, roughness: 0.92 });
  const hedgeLeft = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.92, 6.2), hedgeMat);
  hedgeLeft.position.set(-7.15, BASE_Y + 0.48, -1.0);
  hedgeLeft.castShadow = true;
  hedgeLeft.receiveShadow = true;
  root.add(hedgeLeft);

  const hedgeBack = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.92, 0.62), hedgeMat);
  hedgeBack.position.set(-4.35, BASE_Y + 0.48, -4.7);
  hedgeBack.castShadow = true;
  hedgeBack.receiveShadow = true;
  root.add(hedgeBack);

  // Stylized light architectural trees framing the plot (never obstructing 3/4 view or PAC)
  const addScaleTree = (x: number, z: number, scale: number) => {
    const tGroup = new THREE.Group();
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06 * scale, 0.095 * scale, 1.15 * scale, 8),
      new THREE.MeshStandardMaterial({ color: 0x6b5642, roughness: 0.95 })
    );
    trunk.position.y = 0.57 * scale;
    trunk.castShadow = true;
    tGroup.add(trunk);

    const crownMat = new THREE.MeshStandardMaterial({
      color: 0x638264,
      roughness: 0.88,
    });
    const c1 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.72 * scale, 1), crownMat);
    c1.position.set(0, 1.48 * scale, 0);
    c1.scale.set(1.05, 0.88, 1.0);
    c1.castShadow = true;
    tGroup.add(c1);

    const c2 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.45 * scale, 1), crownMat);
    c2.position.set(0.36 * scale, 1.24 * scale, 0.16 * scale);
    c2.castShadow = true;
    tGroup.add(c2);

    tGroup.position.set(x, BASE_Y + 0.03, z);
    root.add(tGroup);
  };
  addScaleTree(-6.75, -3.55, 1.12);
  addScaleTree(6.8, -3.6, 1.02);
  addScaleTree(-6.85, 3.85, 0.78);

  // Soft radial contact shadow beneath plinth
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 256;
  shadowCanvas.height = 256;
  const shCtx = shadowCanvas.getContext('2d');
  if (shCtx) {
    const grad = shCtx.createRadialGradient(128, 128, 36, 128, 128, 124);
    grad.addColorStop(0, 'rgba(20, 26, 22, 0.2)');
    grad.addColorStop(0.65, 'rgba(20, 26, 22, 0.07)');
    grad.addColorStop(1, 'rgba(20, 26, 22, 0)');
    shCtx.fillStyle = grad;
    shCtx.fillRect(0, 0, 256, 256);
  }
  const contactShadowTex = new THREE.CanvasTexture(shadowCanvas);
  const contactShadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(22.2, 16.4),
    new THREE.MeshBasicMaterial({
      map: contactShadowTex,
      transparent: true,
      depthWrite: false,
    })
  );
  contactShadowPlane.rotation.x = -Math.PI * 0.5;
  contactShadowPlane.position.set(0.2, -0.015, 0.2);
  root.add(contactShadowPlane);

  // --- 1. Foundation plinth bands (soubassements) ---
  const mainBase = new THREE.Mesh(
    new THREE.BoxGeometry(MAIN_W + 0.1, 0.22, MAIN_D + 0.1),
    soubassementMat
  );
  mainBase.position.set(MAIN_CX, BASE_Y + 0.11, 0);
  registerMesh(mainBase, zoneEntries.facade, interactiveMeshes, false);
  root.add(mainBase);

  const garBase = new THREE.Mesh(
    new THREE.BoxGeometry(GAR_W + 0.06, 0.22, GAR_D + 0.08),
    soubassementMat
  );
  garBase.position.set(GAR_CX, BASE_Y + 0.11, 0);
  registerMesh(garBase, zoneEntries.facade, interactiveMeshes, false);
  root.add(garBase);

  // --- 2. EXTERIOR WALLS (Enduit gratté clair) ---
  // Main wing back wall (-Z)
  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(MAIN_W, WALL_H, WALL_T),
    facadeMat
  );
  backWall.position.set(MAIN_CX, floorTopY + WALL_H * 0.5, -MAIN_D * 0.5 + WALL_T * 0.5);
  registerMesh(backWall, zoneEntries.facade, interactiveMeshes);
  root.add(backWall);

  // Gable wall shape for main wing left (-X) and right (+X joining garage)
  const gableShape = new THREE.Shape();
  gableShape.moveTo(-MAIN_D * 0.5, 0);
  gableShape.lineTo(MAIN_D * 0.5, 0);
  gableShape.lineTo(MAIN_D * 0.5, WALL_H);
  gableShape.lineTo(0, ROOF_PEAK);
  gableShape.lineTo(-MAIN_D * 0.5, WALL_H);
  gableShape.closePath();

  const gableGeo = new THREE.ExtrudeGeometry(gableShape, {
    depth: WALL_T,
    bevelEnabled: false,
  });

  // Left gable (-X)
  const leftGable = new THREE.Mesh(gableGeo, facadeMat);
  leftGable.rotation.y = Math.PI * 0.5;
  leftGable.position.set(MAIN_MIN_X, floorTopY, 0);
  registerMesh(leftGable, zoneEntries.facade, interactiveMeshes);
  root.add(leftGable);

  // Right gable (+X, separates living wing from garage & rises above garage flat roof)
  const rightGable = new THREE.Mesh(gableGeo, facadeMat);
  rightGable.rotation.y = Math.PI * 0.5;
  rightGable.position.set(MAIN_MAX_X - WALL_T, floorTopY, 0);
  registerMesh(rightGable, zoneEntries.facade, interactiveMeshes);
  root.add(rightGable);

  // Main wing front wall (+Z) inside frontWallGroup for cutaway reveal!
  const frontWall = new THREE.Mesh(
    new THREE.BoxGeometry(MAIN_W, WALL_H, WALL_T),
    facadeMat
  );
  frontWall.position.set(MAIN_CX, floorTopY + WALL_H * 0.5, MAIN_D * 0.5 - WALL_T * 0.5);
  registerMesh(frontWall, zoneEntries.facade, interactiveMeshes);
  frontWallGroup.add(frontWall);

  // Warm wood cladding accent strip framing the front entry door (classic modern lotissement signature)
  const entryClad = new THREE.Mesh(
    new THREE.BoxGeometry(1.78, WALL_H - 0.16, 0.05),
    woodCladMat
  );
  entryClad.position.set(1.05, floorTopY + (WALL_H - 0.16) * 0.5, MAIN_D * 0.5 + 0.025);
  frontWallGroup.add(entryClad);

  // Garage walls (back, right exterior, and front with door in frontWallGroup)
  const garBackWall = new THREE.Mesh(
    new THREE.BoxGeometry(GAR_W, GAR_H + GAR_PARAPET_H, WALL_T),
    facadeMat
  );
  garBackWall.position.set(GAR_CX, floorTopY + (GAR_H + GAR_PARAPET_H) * 0.5, -GAR_D * 0.5 + WALL_T * 0.5);
  registerMesh(garBackWall, zoneEntries.facade, interactiveMeshes);
  root.add(garBackWall);

  const garRightWall = new THREE.Mesh(
    new THREE.BoxGeometry(WALL_T, GAR_H + GAR_PARAPET_H, GAR_D),
    facadeMat
  );
  garRightWall.position.set(GAR_MAX_X - WALL_T * 0.5, floorTopY + (GAR_H + GAR_PARAPET_H) * 0.5, 0);
  registerMesh(garRightWall, zoneEntries.facade, interactiveMeshes);
  root.add(garRightWall);

  const garFrontWall = new THREE.Mesh(
    new THREE.BoxGeometry(GAR_W, GAR_H + GAR_PARAPET_H, WALL_T),
    facadeMat
  );
  garFrontWall.position.set(GAR_CX, floorTopY + (GAR_H + GAR_PARAPET_H) * 0.5, GAR_D * 0.5 - WALL_T * 0.5);
  registerMesh(garFrontWall, zoneEntries.facade, interactiveMeshes);
  frontWallGroup.add(garFrontWall);

  root.add(frontWallGroup);

  // --- 3. EXTERIOR INSULATION BELT (ITE) — shown cleanly when hovered/selected ---
  const insT = 0.095;
  const insBack = new THREE.Mesh(
    new THREE.BoxGeometry(MAIN_W + insT * 2, WALL_H - 0.1, insT),
    insulationMat
  );
  insBack.position.set(MAIN_CX, floorTopY + WALL_H * 0.5, -MAIN_D * 0.5 - insT * 0.55);
  registerMesh(insBack, zoneEntries.isolation, interactiveMeshes);
  insulationGroup.add(insBack);

  const insLeft = new THREE.Mesh(
    new THREE.BoxGeometry(insT, WALL_H - 0.1, MAIN_D + insT * 2),
    insulationMat
  );
  insLeft.position.set(MAIN_MIN_X - insT * 0.55, floorTopY + WALL_H * 0.5, 0);
  registerMesh(insLeft, zoneEntries.isolation, interactiveMeshes);
  insulationGroup.add(insLeft);

  const insTrimMat = new THREE.MeshStandardMaterial({ color: 0xf4f5f2, roughness: 0.85 });
  const insEdgeFrontLeft = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, WALL_H - 0.1, 0.08),
    insTrimMat
  );
  insEdgeFrontLeft.position.set(MAIN_MIN_X - insT * 0.55, floorTopY + WALL_H * 0.5, MAIN_D * 0.5 + 0.04);
  insulationGroup.add(insEdgeFrontLeft);

  const insEdgeBackRight = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, WALL_H - 0.1, 0.11),
    insTrimMat
  );
  insEdgeBackRight.position.set(MAIN_MAX_X + 0.04, floorTopY + WALL_H * 0.5, -MAIN_D * 0.5 - insT * 0.55);
  insulationGroup.add(insEdgeBackRight);

  insulationGroup.visible = false;
  root.add(insulationGroup);

  // --- 4. MENUISERIE (Baie vitrée coulissante, volets roulants, porte d'entrée alu, porte garage sectionnelle) ---
  const addModernWindow = (
    parent: THREE.Object3D,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    rotY = 0,
    isFrosted = false,
    panes = 2
  ) => {
    const winGroup = new THREE.Group();
    winGroup.position.set(x, y, z);
    winGroup.rotation.y = rotY;

    // Flush anthracite aluminum sill
    const sill = new THREE.Mesh(new THREE.BoxGeometry(w + 0.12, 0.07, 0.18), menuiserieAluMat);
    sill.position.set(0, -h * 0.5 - 0.035, 0.05);
    registerMesh(sill, zoneEntries.menuiserie, interactiveMeshes, false);
    winGroup.add(sill);

    // Sleek outer frame
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.06, h + 0.06, 0.1),
      menuiserieAluMat
    );
    frame.position.set(0, 0, 0.02);
    registerMesh(frame, zoneEntries.menuiserie, interactiveMeshes, true);
    winGroup.add(frame);

    // Discreet roller-shutter box (*coffre de volet roulant*) integrated above window
    const shutterBox = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.08, 0.18, 0.13),
      menuiserieShutterBoxMat
    );
    shutterBox.position.set(0, h * 0.5 + 0.11, 0.04);
    registerMesh(shutterBox, zoneEntries.menuiserie, interactiveMeshes, false);
    winGroup.add(shutterBox);

    // Glazing
    const pane = new THREE.Mesh(
      new THREE.BoxGeometry(w - 0.1, h - 0.1, 0.03),
      isFrosted ? frostedGlassMat : glassMat
    );
    pane.position.set(0, 0, 0.065);
    winGroup.add(pane);

    // Vertical slim mullions
    for (let i = 1; i < panes; i++) {
      const mx = -w * 0.5 + (w * i) / panes;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.055, h - 0.06, 0.065), menuiserieAluMat);
      bar.position.set(mx, 0, 0.072);
      winGroup.add(bar);
    }

    parent.add(winGroup);
  };

  // Wide 3-panel sliding bay window (*baie vitrée coulissante 3 vantaux*) opening onto wood deck!
  addModernWindow(frontWallGroup, -2.55, floorTopY + 1.12, MAIN_D * 0.5, 3.18, 2.2, 0, false, 3);

  // Contemporary entrance door (anthracite with glazed vertical strip + stainless bar handle)
  const doorFrame = new THREE.Mesh(
    new THREE.BoxGeometry(1.18, 2.22, 0.14),
    menuiserieAluMat
  );
  doorFrame.position.set(1.05, floorTopY + 1.11, MAIN_D * 0.5 + 0.055);
  registerMesh(doorFrame, zoneEntries.menuiserie, interactiveMeshes, true);
  frontWallGroup.add(doorFrame);

  const doorLeaf = new THREE.Mesh(
    new THREE.BoxGeometry(1.02, 2.08, 0.08),
    menuiserieDoorMat
  );
  doorLeaf.position.set(1.05, floorTopY + 1.07, MAIN_D * 0.5 + 0.1);
  registerMesh(doorLeaf, zoneEntries.menuiserie, interactiveMeshes, false);
  frontWallGroup.add(doorLeaf);

  const doorGlassStrip = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 1.56, 0.03),
    frostedGlassMat
  );
  doorGlassStrip.position.set(0.84, floorTopY + 1.12, MAIN_D * 0.5 + 0.135);
  frontWallGroup.add(doorGlassStrip);

  const doorHandle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.018, 1.12, 10),
    stainlessMat
  );
  doorHandle.position.set(1.36, floorTopY + 1.08, MAIN_D * 0.5 + 0.18);
  frontWallGroup.add(doorHandle);

  // Ribbed anthracite sectional garage door (*porte de garage sectionnelle motorisée*)
  const garDoorFrame = new THREE.Mesh(
    new THREE.BoxGeometry(2.5, 2.22, 0.12),
    menuiserieAluMat
  );
  garDoorFrame.position.set(GAR_CX, floorTopY + 1.11, GAR_D * 0.5 + 0.02);
  registerMesh(garDoorFrame, zoneEntries.menuiserie, interactiveMeshes, true);
  frontWallGroup.add(garDoorFrame);

  for (let p = 0; p < 5; p++) {
    const slat = new THREE.Mesh(
      new THREE.BoxGeometry(2.36, 0.39, 0.06),
      menuiserieDoorMat
    );
    slat.position.set(GAR_CX, floorTopY + 0.23 + p * 0.43, GAR_D * 0.5 + 0.065);
    registerMesh(slat, zoneEntries.menuiserie, interactiveMeshes, false);
    frontWallGroup.add(slat);
  }
  // Small frosted garage side window strip on top section
  const garLightWindow = new THREE.Mesh(
    new THREE.BoxGeometry(2.05, 0.16, 0.03),
    frostedGlassMat
  );
  garLightWindow.position.set(GAR_CX, floorTopY + 1.96, GAR_D * 0.5 + 0.092);
  frontWallGroup.add(garLightWindow);

  // Left gable panoramic horizontal window
  addModernWindow(root, MAIN_MIN_X, floorTopY + 1.58, -0.35, 1.65, 0.9, -Math.PI * 0.5, false, 2);

  // Back facade windows (wide landscape kitchen window + living/dining + frosted bathroom)
  addModernWindow(root, -3.0, floorTopY + 1.58, -MAIN_D * 0.5, 1.78, 0.95, Math.PI, false, 2);
  addModernWindow(root, -0.75, floorTopY + 1.38, -MAIN_D * 0.5, 1.25, 1.4, Math.PI, false, 2);
  addModernWindow(root, 1.25, floorTopY + 1.76, -MAIN_D * 0.5, 0.96, 0.68, Math.PI, true, 1);

  // Small garage rear service window
  addModernWindow(root, GAR_CX, floorTopY + 1.66, -GAR_D * 0.5, 0.85, 0.68, Math.PI, true, 1);

  // --- 5. ROOF (Main 2-slope anthracite interlocking tile roof + garage flat roof membrane) ---
  const overhangX = 0.36;
  const overhangZ = 0.42;
  const rise = ROOF_PEAK - WALL_H;
  const slopeRun = MAIN_D * 0.5;
  const slopeAngle = Math.atan2(rise, slopeRun);
  const slopeLen = Math.hypot(rise, slopeRun) + overhangZ / Math.cos(slopeAngle);
  const roofThickness = 0.16;
  const roofLen = MAIN_W + overhangX * 2;

  const frontSlope = new THREE.Mesh(
    new THREE.BoxGeometry(roofLen, roofThickness, slopeLen),
    roofMat
  );
  frontSlope.position.set(
    MAIN_CX,
    floorTopY + ROOF_PEAK - Math.sin(slopeAngle) * (slopeLen * 0.5) + 0.08,
    Math.cos(slopeAngle) * (slopeLen * 0.5)
  );
  frontSlope.rotation.x = slopeAngle;
  registerMesh(frontSlope, zoneEntries.toiture, interactiveMeshes);
  roofGroup.add(frontSlope);

  const backSlope = new THREE.Mesh(
    new THREE.BoxGeometry(roofLen, roofThickness, slopeLen),
    roofMat
  );
  backSlope.position.set(
    MAIN_CX,
    floorTopY + ROOF_PEAK - Math.sin(slopeAngle) * (slopeLen * 0.5) + 0.08,
    -Math.cos(slopeAngle) * (slopeLen * 0.5)
  );
  backSlope.rotation.x = -slopeAngle;
  registerMesh(backSlope, zoneEntries.toiture, interactiveMeshes);
  roofGroup.add(backSlope);

  // Sleek ridge cap (faîtage anthracite)
  const ridgeCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.095, 0.095, roofLen + 0.04, 12),
    ridgeMat
  );
  ridgeCap.rotation.z = Math.PI * 0.5;
  ridgeCap.position.set(MAIN_CX, floorTopY + ROOF_PEAK + 0.13, 0);
  registerMesh(ridgeCap, zoneEntries.toiture, interactiveMeshes, false);
  roofGroup.add(ridgeCap);

  // Modern contemporary black insulated chimney flue (*conduit inox/noir*)
  const fluePipe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, 1.05, 16),
    ridgeMat
  );
  fluePipe.position.set(-3.35, floorTopY + ROOF_PEAK + 0.25, -0.55);
  registerMesh(fluePipe, zoneEntries.toiture, interactiveMeshes, false);
  roofGroup.add(fluePipe);

  const flueCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.12, 0.1, 16),
    ridgeMat
  );
  flueCap.position.set(-3.35, floorTopY + ROOF_PEAK + 0.82, -0.55);
  roofGroup.add(flueCap);

  // Sleek flush roof window (Velux-style) on front slope
  const veluxFrame = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 0.12, 0.92),
    ridgeMat
  );
  veluxFrame.position.set(-1.35, floorTopY + ROOF_PEAK - Math.sin(slopeAngle) * 1.48 + 0.16, Math.cos(slopeAngle) * 1.48);
  veluxFrame.rotation.x = slopeAngle;
  registerMesh(veluxFrame, zoneEntries.toiture, interactiveMeshes, false);
  roofGroup.add(veluxFrame);

  const veluxGlass = new THREE.Mesh(
    new THREE.BoxGeometry(0.94, 0.04, 0.76),
    glassMat
  );
  veluxGlass.position.set(-1.35, floorTopY + ROOF_PEAK - Math.sin(slopeAngle) * 1.48 + 0.22, Math.cos(slopeAngle) * 1.48);
  veluxGlass.rotation.x = slopeAngle;
  roofGroup.add(veluxGlass);

  // Garage flat roof membrane (*toit terrasse*)
  const garRoofSlab = new THREE.Mesh(
    new THREE.BoxGeometry(GAR_W - WALL_T, 0.16, GAR_D - WALL_T),
    flatRoofMat
  );
  garRoofSlab.position.set(GAR_CX - WALL_T * 0.5, floorTopY + GAR_H + 0.04, 0);
  registerMesh(garRoofSlab, zoneEntries.toiture, interactiveMeshes);
  roofGroup.add(garRoofSlab);

  // --- 6. HABILLAGE, GOUTTIÈRES, COUVERTINES & AUVENT ALUMINIUM ---
  const eavesY = floorTopY + ROOF_PEAK - Math.sin(slopeAngle) * slopeLen + 0.06;
  const eavesZ = Math.cos(slopeAngle) * slopeLen;

  [-1, 1].forEach((side) => {
    const fascia = new THREE.Mesh(
      new THREE.BoxGeometry(roofLen + 0.04, 0.2, 0.07),
      aluMat
    );
    fascia.position.set(MAIN_CX, eavesY + 0.05, side * (eavesZ - 0.05));
    registerMesh(fascia, zoneEntries.alu, interactiveMeshes);
    roofGroup.add(fascia);

    // Clean aluminum soffit
    const soffit = new THREE.Mesh(
      new THREE.BoxGeometry(roofLen, 0.04, overhangZ + 0.1),
      aluMat
    );
    soffit.position.set(
      MAIN_CX,
      floorTopY + WALL_H - 0.02,
      side * (MAIN_D * 0.5 + overhangZ * 0.5 - 0.04)
    );
    registerMesh(soffit, zoneEntries.alu, interactiveMeshes, false);
    roofGroup.add(soffit);

    // Modern rectangular aluminum gutter (*gouttière corniche alu*)
    const gutter = new THREE.Mesh(
      new THREE.BoxGeometry(roofLen + 0.1, 0.11, 0.13),
      aluMat
    );
    gutter.position.set(MAIN_CX, eavesY - 0.01, side * (eavesZ + 0.05));
    registerMesh(gutter, zoneEntries.alu, interactiveMeshes);
    roofGroup.add(gutter);

    // Downpipe at left corners of main wing
    const downpipe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.048, 0.048, eavesY - floorTopY + 0.12, 12),
      aluMat
    );
    downpipe.position.set(
      MAIN_MIN_X - 0.08,
      floorTopY + (eavesY - floorTopY) * 0.5,
      side * (MAIN_D * 0.5 + 0.09)
    );
    registerMesh(downpipe, zoneEntries.alu, interactiveMeshes);
    root.add(downpipe);

    const elbow = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.1, overhangZ + 0.05),
      aluMat
    );
    elbow.position.set(
      MAIN_MIN_X - 0.08,
      eavesY - 0.04,
      side * (MAIN_D * 0.5 + overhangZ * 0.5)
    );
    registerMesh(elbow, zoneEntries.alu, interactiveMeshes, false);
    roofGroup.add(elbow);
  });

  // Left & right gable bargeboard alu cladding
  [-1, 1].forEach((endSide) => {
    const bx = endSide < 0 ? MAIN_MIN_X - overhangX - 0.02 : MAIN_MAX_X + overhangX + 0.02;
    [-1, 1].forEach((slopeSide) => {
      const barge = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 0.22, slopeLen + 0.04),
        aluMat
      );
      barge.position.set(
        bx,
        floorTopY + ROOF_PEAK - Math.sin(slopeAngle) * (slopeLen * 0.5) + 0.06,
        slopeSide * Math.cos(slopeAngle) * (slopeLen * 0.5)
      );
      barge.rotation.x = slopeSide * slopeAngle;
      registerMesh(barge, zoneEntries.alu, interactiveMeshes);
      roofGroup.add(barge);
    });
  });

  // Flat-roof garage aluminum coping (*couvertines d'acrotère*)
  const garCopingY = floorTopY + GAR_H + GAR_PARAPET_H + 0.03;
  const copeFront = new THREE.Mesh(
    new THREE.BoxGeometry(GAR_W + 0.12, 0.075, WALL_T + 0.1),
    aluMat
  );
  copeFront.position.set(GAR_CX, garCopingY, GAR_D * 0.5 - WALL_T * 0.5);
  registerMesh(copeFront, zoneEntries.alu, interactiveMeshes);
  roofGroup.add(copeFront);

  const copeBack = new THREE.Mesh(
    new THREE.BoxGeometry(GAR_W + 0.12, 0.075, WALL_T + 0.1),
    aluMat
  );
  copeBack.position.set(GAR_CX, garCopingY, -GAR_D * 0.5 + WALL_T * 0.5);
  registerMesh(copeBack, zoneEntries.alu, interactiveMeshes);
  roofGroup.add(copeBack);

  const copeRight = new THREE.Mesh(
    new THREE.BoxGeometry(WALL_T + 0.1, 0.075, GAR_D + 0.12),
    aluMat
  );
  copeRight.position.set(GAR_MAX_X - WALL_T * 0.5, garCopingY, 0);
  registerMesh(copeRight, zoneEntries.alu, interactiveMeshes);
  roofGroup.add(copeRight);

  // Garage downpipe on front-right exterior corner
  const garDownpipe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.045, GAR_H + 0.14, 12),
    aluMat
  );
  garDownpipe.position.set(GAR_MAX_X + 0.07, floorTopY + GAR_H * 0.5, GAR_D * 0.5 + 0.06);
  registerMesh(garDownpipe, zoneEntries.alu, interactiveMeshes);
  root.add(garDownpipe);

  // Modern flat aluminum entrance canopy (*casquette d'entrée / auvent*)
  const porchCanopy = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 0.1, 1.05),
    aluMat
  );
  porchCanopy.position.set(1.05, floorTopY + 2.46, MAIN_D * 0.5 + 0.54);
  registerMesh(porchCanopy, zoneEntries.alu, interactiveMeshes);
  frontWallGroup.add(porchCanopy);

  root.add(roofGroup);

  // --- 7. POMPE À CHALEUR AIR-EAU (Mounted visibly on right exterior garage wall +X) ---
  const pacX = GAR_MAX_X + 0.44;
  const pacZ = -0.35;
  const pacPad = new THREE.Mesh(
    new THREE.BoxGeometry(0.86, 0.14, 1.42),
    pacPadMat
  );
  pacPad.position.set(pacX, BASE_Y + 0.07, pacZ);
  registerMesh(pacPad, zoneEntries['pompe-a-chaleur'], interactiveMeshes, false);
  root.add(pacPad);

  const pacBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 1.18, 1.12),
    hpBodyMat
  );
  pacBody.position.set(pacX, BASE_Y + 0.14 + 0.59, pacZ);
  registerMesh(pacBody, zoneEntries['pompe-a-chaleur'], interactiveMeshes);
  root.add(pacBody);

  const pacTop = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 0.06, 1.16),
    hpDarkMat
  );
  pacTop.position.set(pacX, BASE_Y + 1.35, pacZ);
  root.add(pacTop);

  const fanRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.32, 0.036, 10, 24),
    hpDarkMat
  );
  fanRing.rotation.y = Math.PI * 0.5;
  fanRing.position.set(pacX + 0.285, BASE_Y + 0.74, pacZ);
  root.add(fanRing);

  const fanBack = new THREE.Mesh(new THREE.CircleGeometry(0.3, 24), hpDarkMat);
  fanBack.rotation.y = Math.PI * 0.5;
  fanBack.position.set(pacX + 0.278, BASE_Y + 0.74, pacZ);
  root.add(fanBack);

  heatPumpFanGroup.position.set(pacX + 0.285, BASE_Y + 0.74, pacZ);
  for (let b = 0; b < 3; b++) {
    const blade = new THREE.Mesh(
      new THREE.BoxGeometry(0.015, 0.25, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x4b555c, roughness: 0.4, metalness: 0.6 })
    );
    blade.rotation.x = (b * Math.PI * 2) / 3;
    blade.position.y = Math.cos((b * Math.PI * 2) / 3) * 0.13;
    blade.position.z = Math.sin((b * Math.PI * 2) / 3) * 0.13;
    heatPumpFanGroup.add(blade);
  }
  root.add(heatPumpFanGroup);

  for (let p = 0; p < 2; p++) {
    const pipe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, 0.44, 8),
      pacCopperMat
    );
    pipe.rotation.z = Math.PI * 0.5;
    pipe.position.set(GAR_MAX_X + 0.18, BASE_Y + 0.52 + p * 0.12, pacZ - 0.18);
    root.add(pipe);
  }

  // --- 8. INTERIOR CUTAWAY (Bright modern open-plan layout + garage technical room) ---
  // 8a. SOLS (Pale oak parquet in living, ceramic tile in bath, smooth concrete in garage)
  const mainFloor = new THREE.Mesh(
    new THREE.BoxGeometry(MAIN_W - WALL_T * 2, 0.08, MAIN_D - WALL_T * 2),
    interiorFloorMat
  );
  mainFloor.position.set(MAIN_CX, floorTopY + 0.04, 0);
  registerMesh(mainFloor, zoneEntries.sols, interactiveMeshes);
  root.add(mainFloor);

  const bathFloor = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 0.09, 2.35),
    bathTileMat
  );
  bathFloor.position.set(1.12, floorTopY + 0.05, -1.28);
  registerMesh(bathFloor, zoneEntries.sols, interactiveMeshes, false);
  root.add(bathFloor);

  const garFloor = new THREE.Mesh(
    new THREE.BoxGeometry(GAR_W - WALL_T, 0.08, GAR_D - WALL_T * 2),
    garageFloorMat
  );
  garFloor.position.set(GAR_CX - WALL_T * 0.5, floorTopY + 0.04, 0);
  garFloor.receiveShadow = true;
  root.add(garFloor);

  // 8b. MURS INTÉRIEURS (Smooth painted BA13 partitions + soft botanical sage accent wall)
  const partWallMain = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, WALL_H - 0.25, 2.65),
    interiorWallMat
  );
  partWallMain.position.set(0.08, floorTopY + (WALL_H - 0.25) * 0.5 + 0.08, -1.14);
  registerMesh(partWallMain, zoneEntries.murs, interactiveMeshes);
  root.add(partWallMain);

  const partWallBath = new THREE.Mesh(
    new THREE.BoxGeometry(2.15, WALL_H - 0.25, 0.14),
    interiorWallMat
  );
  partWallBath.position.set(1.12, floorTopY + (WALL_H - 0.25) * 0.5 + 0.08, -0.05);
  registerMesh(partWallBath, zoneEntries.murs, interactiveMeshes);
  root.add(partWallBath);

  // Modern sage accent TV feature wall inside open-plan living room
  const tvAccentWall = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, WALL_H - 0.35, 2.2),
    accentWallMat
  );
  tvAccentWall.position.set(MAIN_MIN_X + WALL_T + 0.08, floorTopY + (WALL_H - 0.35) * 0.5 + 0.08, 0.65);
  registerMesh(tvAccentWall, zoneEntries.murs, interactiveMeshes, false);
  root.add(tvAccentWall);

  // Sleek low TV console + flat screen
  const tvConsole = new THREE.Mesh(
    new THREE.BoxGeometry(0.4, 0.42, 1.55),
    furnitureWoodMat
  );
  tvConsole.position.set(MAIN_MIN_X + WALL_T + 0.32, floorTopY + 0.29, 0.65);
  root.add(tvConsole);

  const tvScreen = new THREE.Mesh(
    new THREE.BoxGeometry(0.05, 0.72, 1.24),
    new THREE.MeshStandardMaterial({ color: 0x1e2428, roughness: 0.25, metalness: 0.5 })
  );
  tvScreen.position.set(MAIN_MIN_X + WALL_T + 0.2, floorTopY + 1.22, 0.65);
  root.add(tvScreen);

  // 8c. PLAFONDS (Clean contemporary suspended BA13 drywall tray + aluminum framing + LED spots)
  const ceilingStrip = new THREE.Mesh(
    new THREE.BoxGeometry(MAIN_W - WALL_T * 2 - 0.08, 0.07, (MAIN_D - WALL_T * 2) * 0.38),
    ceilingDrywallMat
  );
  ceilingStrip.position.set(MAIN_CX, floorTopY + WALL_H - 0.04, -1.22);
  registerMesh(ceilingStrip, zoneEntries.plafonds, interactiveMeshes);
  ceilingGroup.add(ceilingStrip);

  for (let i = -4.0; i <= 1.2; i += 1.7) {
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.09, MAIN_D - WALL_T * 2 - 0.12),
      ceilingFrameMat
    );
    rail.position.set(i, floorTopY + WALL_H - 0.08, 0);
    registerMesh(rail, zoneEntries.plafonds, interactiveMeshes, false);
    ceilingGroup.add(rail);
  }

  // Subtle recessed warm LED spot fixtures in ceiling strip
  const ledSpotMat = new THREE.MeshStandardMaterial({
    color: 0xfff0c8,
    emissive: new THREE.Color(0xf7d07d),
    emissiveIntensity: 0.35,
    roughness: 0.3,
  });
  [-3.8, -2.0, -0.4].forEach((sx) => {
    const spot = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 16), ledSpotMat);
    spot.position.set(sx, floorTopY + WALL_H - 0.09, -1.22);
    ceilingGroup.add(spot);
  });
  root.add(ceilingGroup);

  // 8d. CHAUFFAGE (Plancher chauffant hydraulique loops + modern vertical radiator + manifold)
  const loopPts = [
    new THREE.Vector3(-4.0, floorTopY + 0.1, -1.2),
    new THREE.Vector3(-0.7, floorTopY + 0.1, -1.2),
    new THREE.Vector3(-0.7, floorTopY + 0.1, -0.7),
    new THREE.Vector3(-3.8, floorTopY + 0.1, -0.7),
    new THREE.Vector3(-3.8, floorTopY + 0.1, -0.2),
    new THREE.Vector3(-0.7, floorTopY + 0.1, -0.2),
    new THREE.Vector3(-0.7, floorTopY + 0.1, 0.3),
    new THREE.Vector3(-3.8, floorTopY + 0.1, 0.3),
    new THREE.Vector3(-3.8, floorTopY + 0.1, 0.8),
    new THREE.Vector3(-0.7, floorTopY + 0.1, 0.8),
  ];
  const loopCurve = new THREE.CatmullRomCurve3(loopPts, false, 'catmullrom', 0.05);
  const loopMesh = new THREE.Mesh(
    new THREE.TubeGeometry(loopCurve, 64, 0.042, 8, false),
    heatingPipeMat
  );
  registerMesh(loopMesh, zoneEntries.chauffage, interactiveMeshes, false);
  root.add(loopMesh);

  // Slim modern vertical radiator in hallway
  const hallRadiator = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 1.48, 0.1),
    radiatorMat
  );
  hallRadiator.position.set(1.58, floorTopY + 0.92, 0.08);
  registerMesh(hallRadiator, zoneEntries.chauffage, interactiveMeshes);
  root.add(hallRadiator);

  // Underfloor heating collector manifold box
  const manifoldBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.56, 0.58),
    radiatorMat
  );
  manifoldBox.position.set(0.02, floorTopY + 0.54, -0.15);
  registerMesh(manifoldBox, zoneEntries.chauffage, interactiveMeshes, false);
  root.add(manifoldBox);

  // 8e. PLOMBERIE (Walk-in Italian shower, floating vanity, mirror, ballon thermodynamique in garage)
  const showerTray = new THREE.Mesh(
    new THREE.BoxGeometry(1.18, 0.1, 1.0),
    plumbingCeramicMat
  );
  showerTray.position.set(1.52, floorTopY + 0.13, -1.82);
  registerMesh(showerTray, zoneEntries.plomberie, interactiveMeshes);
  root.add(showerTray);

  const showerGlass = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.92, 0.96), glassMat);
  showerGlass.position.set(0.92, floorTopY + 1.06, -1.82);
  root.add(showerGlass);

  const showerCol = new THREE.Mesh(
    new THREE.CylinderGeometry(0.022, 0.022, 1.88, 8),
    plumbingPipeMat
  );
  showerCol.position.set(1.98, floorTopY + 1.12, -1.82);
  registerMesh(showerCol, zoneEntries.plomberie, interactiveMeshes, false);
  root.add(showerCol);

  const showerHead = new THREE.Mesh(
    new THREE.CylinderGeometry(0.13, 0.13, 0.03, 12),
    plumbingPipeMat
  );
  showerHead.position.set(1.74, floorTopY + 2.02, -1.82);
  registerMesh(showerHead, zoneEntries.plomberie, interactiveMeshes, false);
  root.add(showerHead);

  const vanity = new THREE.Mesh(
    new THREE.BoxGeometry(0.96, 0.58, 0.48),
    plumbingCeramicMat
  );
  vanity.position.set(0.68, floorTopY + 0.62, -2.06);
  registerMesh(vanity, zoneEntries.plomberie, interactiveMeshes);
  root.add(vanity);

  const mirror = new THREE.Mesh(
    new THREE.BoxGeometry(0.84, 0.72, 0.04),
    new THREE.MeshStandardMaterial({ color: 0xc2d2db, roughness: 0.14, metalness: 0.78 })
  );
  mirror.position.set(0.68, floorTopY + 1.48, -MAIN_D * 0.5 + WALL_T + 0.04);
  root.add(mirror);

  // Ballon thermodynamique installed neatly inside the garage technical corner
  const tank = new THREE.Mesh(
    new THREE.CylinderGeometry(0.29, 0.29, 1.72, 16),
    plumbingCeramicMat
  );
  tank.position.set(4.55, floorTopY + 0.94, -1.45);
  registerMesh(tank, zoneEntries.plomberie, interactiveMeshes);
  root.add(tank);

  for (let i = 0; i < 2; i++) {
    const riser = new THREE.Mesh(
      new THREE.CylinderGeometry(0.024, 0.024, 2.0, 8),
      plumbingPipeMat
    );
    riser.position.set(4.15 + i * 0.12, floorTopY + 1.08, -1.68);
    registerMesh(riser, zoneEntries.plomberie, interactiveMeshes, false);
    root.add(riser);
  }

  // 8f. ÉLECTRICITÉ (Tableau électrique NF C 15-100 on garage dividing wall + conduits)
  const panelBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.92, 0.62),
    electricPanelMat
  );
  panelBox.position.set(MAIN_MAX_X + 0.12, floorTopY + 1.46, -0.75);
  registerMesh(panelBox, zoneEntries.electricite, interactiveMeshes);
  root.add(panelBox);

  const breakerBar = new THREE.Mesh(
    new THREE.BoxGeometry(0.05, 0.12, 0.46),
    electricAccentMat
  );
  breakerBar.position.set(MAIN_MAX_X + 0.22, floorTopY + 1.62, -0.75);
  registerMesh(breakerBar, zoneEntries.electricite, interactiveMeshes, false);
  root.add(breakerBar);

  const conduit = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.032, 0.95, 8),
    electricAccentMat
  );
  conduit.position.set(MAIN_MAX_X + 0.12, floorTopY + 2.25, -0.75);
  registerMesh(conduit, zoneEntries.electricite, interactiveMeshes, false);
  root.add(conduit);

  // Subtle modern open-plan living furnishings (sofa, woven rug, coffee table, kitchen + island)
  const rug = new THREE.Mesh(
    new THREE.BoxGeometry(2.65, 0.025, 2.25),
    new THREE.MeshStandardMaterial({ color: 0xddd8ce, roughness: 0.98 })
  );
  rug.position.set(-2.5, floorTopY + 0.092, 0.78);
  rug.receiveShadow = true;
  root.add(rug);

  const sofaMat = new THREE.MeshStandardMaterial({ color: 0xd3d5cf, roughness: 0.95 });
  const sofaBase = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.42, 0.82), sofaMat);
  sofaBase.position.set(-2.2, floorTopY + 0.29, 1.32);
  sofaBase.castShadow = true;
  root.add(sofaBase);

  const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.4, 0.18), sofaMat);
  sofaBack.position.set(-2.2, floorTopY + 0.64, 1.64);
  sofaBack.castShadow = true;
  root.add(sofaBack);

  const coffeeTable = new THREE.Mesh(
    new THREE.BoxGeometry(1.05, 0.34, 0.58),
    furnitureWoodMat
  );
  coffeeTable.position.set(-2.2, floorTopY + 0.25, 0.3);
  coffeeTable.castShadow = true;
  root.add(coffeeTable);

  // Open-plan kitchen run + central island
  const kitCabMat = new THREE.MeshStandardMaterial({ color: 0xebebe6, roughness: 0.8 });
  const kitBack = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.86, 0.6), kitCabMat);
  kitBack.position.set(-2.6, floorTopY + 0.51, -MAIN_D * 0.5 + WALL_T + 0.32);
  kitBack.castShadow = true;
  root.add(kitBack);

  const kitBackTop = new THREE.Mesh(new THREE.BoxGeometry(2.64, 0.06, 0.64), furnitureWoodMat);
  kitBackTop.position.set(-2.6, floorTopY + 0.96, -MAIN_D * 0.5 + WALL_T + 0.32);
  root.add(kitBackTop);

  const island = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.88, 0.72), kitCabMat);
  island.position.set(-2.6, floorTopY + 0.52, -0.78);
  island.castShadow = true;
  root.add(island);

  const islandTop = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.06, 0.82), furnitureWoodMat);
  islandTop.position.set(-2.6, floorTopY + 0.98, -0.78);
  root.add(islandTop);

  // Exact 3D anchor positions for architect numbered pins
  const zoneAnchors: Record<HouseZoneId, THREE.Vector3> = {
    toiture: new THREE.Vector3(-1.35, floorTopY + 4.32, 1.15),
    alu: new THREE.Vector3(GAR_MAX_X + 0.08, floorTopY + GAR_H + 0.36, GAR_D * 0.5 + 0.05),
    facade: new THREE.Vector3(-4.75, floorTopY + 1.85, MAIN_D * 0.5 + 0.14),
    isolation: new THREE.Vector3(MAIN_MIN_X - 0.32, floorTopY + 1.65, 0.3),
    'pompe-a-chaleur': new THREE.Vector3(pacX + 0.12, BASE_Y + 1.62, pacZ),
    menuiserie: new THREE.Vector3(-2.55, floorTopY + 1.32, MAIN_D * 0.5 + 0.2),
    sols: new THREE.Vector3(-2.25, floorTopY + 0.35, 1.05),
    murs: new THREE.Vector3(0.08, floorTopY + 1.85, -1.2),
    plafonds: new THREE.Vector3(-2.0, floorTopY + WALL_H + 0.12, -1.1),
    chauffage: new THREE.Vector3(-2.1, floorTopY + 0.45, -0.45),
    plomberie: new THREE.Vector3(1.45, floorTopY + 1.48, -1.6),
    electricite: new THREE.Vector3(MAIN_MAX_X + 0.35, floorTopY + 1.72, -0.75),
  };

  const dispose = () => {
    const geometries = new Set<THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>();
    root.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) geometries.add(mesh.geometry);
        const m = mesh.material;
        if (Array.isArray(m)) m.forEach((item) => materials.add(item));
        else if (m) materials.add(m);
      }
      if ((obj as THREE.LineSegments).isLineSegments) {
        const line = obj as THREE.LineSegments;
        if (line.geometry) geometries.add(line.geometry);
        if (line.material) materials.add(line.material as THREE.Material);
      }
    });
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    contactShadowTex.dispose();
  };

  return {
    root,
    roofGroup,
    frontWallGroup,
    ceilingGroup,
    insulationGroup,
    heatPumpFanGroup,
    zoneEntries,
    zoneAnchors,
    interactiveMeshes,
    dispose,
  };
}
