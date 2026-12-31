import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Layers,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import { createAuvergneTextures } from '../three/auvergneTextures';
import {
  buildAuvergneHouse,
  HouseAssembly,
  HouseZoneId,
  ViewMode3D,
} from '../three/buildAuvergneHouse';

interface ZoneMeta {
  id: HouseZoneId;
  label: string;
  shortLabel: string;
  mode: ViewMode3D;
  detail: string;
}

const ZONE_ORDER: HouseZoneId[] = [
  'toiture',
  'alu',
  'facade',
  'isolation',
  'pompe-a-chaleur',
  'menuiserie',
  'sols',
  'murs',
  'plafonds',
  'chauffage',
  'plomberie',
  'electricite',
];

const ZONE_META: Record<HouseZoneId, ZoneMeta> = {
  toiture: {
    id: 'toiture',
    label: 'Toiture & charpente',
    shortLabel: 'Toiture',
    mode: 'exterieur',
    detail:
      'Tuiles plates anthracite, ardoise ou tuile canal, toit plat de garage, fenêtre de toit, conduit poujoulat et réfection complète de charpente.',
  },
  alu: {
    id: 'alu',
    label: 'Habillage & gouttières alu',
    shortLabel: 'Alu & gouttières',
    mode: 'exterieur',
    detail:
      'Bandeaux de rive, sous-faces ventilées, gouttières rectangulaires, couvertines d’acrotère de toit plat et auvent d’entrée en aluminium laqué.',
  },
  facade: {
    id: 'facade',
    label: 'Façade & ravalement',
    shortLabel: 'Façade',
    mode: 'exterieur',
    detail:
      'Enduit gratté ou taloché, ravalement de pavillon, reprise de soubassement gris et nettoyage complet des murs et murets de lotissement.',
  },
  isolation: {
    id: 'isolation',
    label: 'Isolation thermique',
    shortLabel: 'Isolation',
    mode: 'exterieur',
    detail:
      'Isolation thermique par l’extérieur (ITE fibre de bois ou polystyrène graphité), combles perdus et rampants pour améliorer votre DPE.',
  },
  'pompe-a-chaleur': {
    id: 'pompe-a-chaleur',
    label: 'Pompe à chaleur / énergie',
    shortLabel: 'PAC & énergie',
    mode: 'exterieur',
    detail:
      'Dimensionnement et pose de pompe à chaleur air-eau ou air-air adaptée au climat auvergnat, raccordements frigorifiques et mise en service RGE.',
  },
  menuiserie: {
    id: 'menuiserie',
    label: 'Menuiserie & fermetures',
    shortLabel: 'Menuiserie',
    mode: 'exterieur',
    detail:
      'Baies vitrées coulissantes alu RAL 7016, fenêtres avec volets roulants, porte d’entrée contemporaine et porte de garage sectionnelle motorisée.',
  },
  sols: {
    id: 'sols',
    label: 'Sols',
    shortLabel: 'Sols',
    mode: 'interieur',
    detail:
      'Reprise de chape, parquet chêne clair contrecollé ou massif et carrelage grand format grès cérame pour pièces de vie et salles d’eau.',
  },
  murs: {
    id: 'murs',
    label: 'Murs',
    shortLabel: 'Murs',
    mode: 'interieur',
    detail:
      'Cloisons et doublages isolants BA13, bandes à joints soignées, peintures mates durables et murs d’accent contemporains.',
  },
  plafonds: {
    id: 'plafonds',
    label: 'Plafonds',
    shortLabel: 'Plafonds',
    mode: 'interieur',
    detail:
      'Faux plafonds acoustiques ou isolants sur ossature métallique, caissons de séjour et intégration de spots LED encastrés.',
  },
  chauffage: {
    id: 'chauffage',
    label: 'Chauffage',
    shortLabel: 'Chauffage',
    mode: 'interieur',
    detail:
      'Plancher chauffant hydraulique, collecteur et régulation pièce par pièce, radiateurs basse température pour un confort homogène.',
  },
  plomberie: {
    id: 'plomberie',
    label: 'Plomberie',
    shortLabel: 'Plomberie',
    mode: 'interieur',
    detail:
      'Salle d’eau avec douche à l’italienne, meuble vasque suspendu, ballon thermodynamique au garage et réseaux cuivre ou multicouche.',
  },
  electricite: {
    id: 'electricite',
    label: 'Électricité',
    shortLabel: 'Électricité',
    mode: 'interieur',
    detail:
      'Installation complète NF C 15-100, tableau de répartition au garage, gaines encastrées, circuits dédiés PAC et points lumineux intérieurs/extérieurs.',
  },
};

const EXTERIOR_ZONES = ZONE_ORDER.filter((id) => ZONE_META[id].mode === 'exterieur');
const INTERIOR_ZONES = ZONE_ORDER.filter((id) => ZONE_META[id].mode === 'interieur');

const CAM_PRESETS = {
  exterieur: {
    pos: new THREE.Vector3(12.2, 6.4, 13.6),
    target: new THREE.Vector3(0.2, 1.55, 0.2),
  },
  pac: {
    pos: new THREE.Vector3(12.4, 4.1, 4.2),
    target: new THREE.Vector3(4.8, 1.1, -0.2),
  },
  isolation: {
    pos: new THREE.Vector3(-12.2, 4.8, 7.8),
    target: new THREE.Vector3(-3.2, 1.55, 0.0),
  },
  arriere: {
    pos: new THREE.Vector3(-8.6, 5.8, -13.2),
    target: new THREE.Vector3(0.1, 1.55, 0.0),
  },
  interieur: {
    pos: new THREE.Vector3(7.4, 10.6, 12.2),
    target: new THREE.Vector3(0.1, 1.15, -0.2),
  },
  plan: {
    pos: new THREE.Vector3(0.2, 16.4, 2.5),
    target: new THREE.Vector3(0.2, 0.9, -0.1),
  },
};

type CamPresetKey = keyof typeof CAM_PRESETS;

interface HouseConfigurator3DProps {
  onApplySelection: (lotIds: string[]) => void;
}

function detectSoftwareGl(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererStr = ext
      ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '')
      : '';
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererStr);
  } catch {
    return true;
  }
}

export function HouseConfigurator3D({
  onApplySelection,
}: HouseConfigurator3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  const [viewMode, setViewMode] = useState<ViewMode3D>('exterieur');
  const [selectedLots, setSelectedLots] = useState<HouseZoneId[]>([]);
  const [hoveredZone, setHoveredZone] = useState<HouseZoneId | null>(null);
  const [focusedZone, setFocusedZone] = useState<HouseZoneId>('toiture');
  const [dockOpen, setDockOpen] = useState(true);
  const [showPins, setShowPins] = useState(true);
  const [webglError, setWebglError] = useState(false);

  // Direct DOM refs for 3D-projected architect pins (zero React re-renders per frame)
  const pinElsRef = useRef<Partial<Record<HouseZoneId, HTMLButtonElement | null>>>({});

  // Refs synced with React state so Three.js scene never rebuilds on selection
  const viewModeRef = useRef<ViewMode3D>(viewMode);
  const selectedRef = useRef<Set<HouseZoneId>>(new Set(selectedLots));
  const hoveredRef = useRef<HouseZoneId | null>(hoveredZone);
  const showPinsRef = useRef<boolean>(showPins);

  const cameraPresetRef = useRef<{
    pos: THREE.Vector3;
    target: THREE.Vector3;
    active: boolean;
  }>({
    pos: CAM_PRESETS.exterieur.pos.clone(),
    target: CAM_PRESETS.exterieur.target.clone(),
    active: false,
  });

  const requestRenderRef = useRef<() => void>(() => {});

  const getResponsiveCamPos = useCallback((basePos: THREE.Vector3, target: THREE.Vector3) => {
    const el = mountRef.current;
    const aspect = el && el.clientHeight > 0 ? el.clientWidth / el.clientHeight : 1.5;
    if (aspect >= 1.15) return basePos.clone();
    const factor = Math.min(1.58, 1.18 / Math.max(aspect, 0.72));
    return basePos.clone().sub(target).multiplyScalar(factor).add(target);
  }, []);

  useEffect(() => {
    viewModeRef.current = viewMode;
    const preset = CAM_PRESETS[viewMode];
    cameraPresetRef.current.pos.copy(getResponsiveCamPos(preset.pos, preset.target));
    cameraPresetRef.current.target.copy(preset.target);
    cameraPresetRef.current.active = true;
    hoveredRef.current = null;
    setHoveredZone(null);
    requestRenderRef.current();
  }, [viewMode, getResponsiveCamPos]);

  useEffect(() => {
    selectedRef.current = new Set(selectedLots);
    requestRenderRef.current();
  }, [selectedLots]);

  useEffect(() => {
    hoveredRef.current = hoveredZone;
    requestRenderRef.current();
  }, [hoveredZone]);

  useEffect(() => {
    showPinsRef.current = showPins;
    requestRenderRef.current();
  }, [showPins]);

  const goToPreset = useCallback((key: CamPresetKey) => {
    const preset = CAM_PRESETS[key];
    cameraPresetRef.current.pos.copy(getResponsiveCamPos(preset.pos, preset.target));
    cameraPresetRef.current.target.copy(preset.target);
    cameraPresetRef.current.active = true;
    requestRenderRef.current();
  }, [getResponsiveCamPos]);

  const toggleZone = useCallback((id: HouseZoneId, nudgeCamera = false) => {
    setFocusedZone(id);
    setSelectedLots((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    if (nudgeCamera && id === 'pompe-a-chaleur') {
      goToPreset('pac');
    } else if (nudgeCamera && id === 'isolation') {
      goToPreset('isolation');
    }
  }, [goToPreset]);

  const toggleZoneRef = useRef(toggleZone);
  useEffect(() => {
    toggleZoneRef.current = toggleZone;
  }, [toggleZone]);

  const handleResetView = useCallback(() => {
    goToPreset(viewModeRef.current);
  }, [goToPreset]);

  const handleSwitchMode = useCallback((mode: ViewMode3D) => {
    setViewMode(mode);
    setFocusedZone(mode === 'exterieur' ? 'toiture' : 'sols');
  }, []);

  const handleClearSelection = useCallback(() => {
    setSelectedLots([]);
  }, []);

  const handleApply = useCallback(() => {
    onApplySelection(selectedLots);
  }, [onApplySelection, selectedLots]);

  const activeZones = useMemo(
    () => (viewMode === 'exterieur' ? EXTERIOR_ZONES : INTERIOR_ZONES),
    [viewMode]
  );

  const exteriorCount = useMemo(
    () => selectedLots.filter((id) => ZONE_META[id].mode === 'exterieur').length,
    [selectedLots]
  );
  const interiorCount = useMemo(
    () => selectedLots.filter((id) => ZONE_META[id].mode === 'interieur').length,
    [selectedLots]
  );

  const displayedZoneMeta = ZONE_META[hoveredZone ?? focusedZone];

  // Three.js scene lifecycle
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: isSoftwareGl ? 'default' : 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);

    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.setSize(width, height, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.style.touchAction = 'none';
    canvas.setAttribute('aria-label', 'Maquette 3D interactive d’une maison de lotissement contemporaine');
    container.appendChild(canvas);

    // Scene & architectural drafting atmosphere
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xedf2ea);
    scene.fog = new THREE.Fog(0xedf2ea, 22, 46);

    // Neutral studio IBL environment on every device
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Camera & OrbitControls (auto-pulled back on narrow portrait mobile screens)
    const initAspect = width / height;
    const camera = new THREE.PerspectiveCamera(36, initAspect, 0.25, 100);
    if (initAspect < 1.15) {
      const factor = Math.min(1.58, 1.18 / Math.max(initAspect, 0.72));
      camera.position
        .copy(CAM_PRESETS.exterieur.pos)
        .sub(CAM_PRESETS.exterieur.target)
        .multiplyScalar(factor)
        .add(CAM_PRESETS.exterieur.target);
    } else {
      camera.position.copy(CAM_PRESETS.exterieur.pos);
    }

    const controls = new OrbitControls(camera, canvas);
    controls.target.copy(CAM_PRESETS.exterieur.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.minDistance = 8.0;
    controls.maxDistance = 34.0;
    controls.minPolarAngle = 0.18;
    controls.maxPolarAngle = Math.PI * 0.485;
    controls.update();

    // Lighting rig: bright natural morning daylight key + soft sage-sky hemisphere + subtle rear rim
    const hemiLight = new THREE.HemisphereLight(0xf5f9f2, 0x828c7a, 0.96);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff6e8, 1.85);
    keyLight.position.set(12, 16, 10);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(2048, 2048);
      keyLight.shadow.camera.near = 4;
      keyLight.shadow.camera.far = 42;
      keyLight.shadow.camera.left = -12.5;
      keyLight.shadow.camera.right = 12.5;
      keyLight.shadow.camera.top = 12.5;
      keyLight.shadow.camera.bottom = -12.5;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.025;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe6eff7, 0.55);
    rimLight.position.set(-10, 8, -12);
    scene.add(rimLight);

    // Build procedural Auvergne house
    const maxAnisotropy = isSoftwareGl
      ? 1
      : Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
    const textures = createAuvergneTextures(maxAnisotropy);
    const house: HouseAssembly = buildAuvergneHouse(textures, isSoftwareGl);
    scene.add(house.root);

    // Pre-allocated math helpers
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const highlightEmissive = new THREE.Color(0x2a6b4a);
    const baseEmissiveCol = new THREE.Color();
    const projVec = new THREE.Vector3();

    // Animated transition state
    let roofLift = 0;
    let frontSlide = 0;
    let ceilingLift = 0;
    let insScale = 0.992;
    let lastTime = performance.now();

    // Demand-driven scheduler with software GL fence backoff
    let rafId = 0;
    let pending = false;
    let disposed = false;
    let fenceTimer: number | null = null;

    const afterDraw = (callback: () => void) => {
      if (!isSoftwareGl) {
        callback();
        return;
      }
      const gl = renderer.getContext();
      if ('fenceSync' in gl) {
        const gl2 = gl as WebGL2RenderingContext;
        const sync = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl2.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl2.deleteSync(sync);
            return;
          }
          if (!sync) {
            fenceTimer = window.setTimeout(callback, 80);
            return;
          }
          const status = gl2.getSyncParameter(sync, gl2.SYNC_STATUS);
          if (status === gl2.SIGNALED || status === gl2.ALREADY_SIGNALED) {
            gl2.deleteSync(sync);
            fenceTimer = window.setTimeout(callback, 80);
          } else {
            fenceTimer = window.setTimeout(poll, 24);
          }
        };
        fenceTimer = window.setTimeout(poll, 24);
      } else {
        fenceTimer = window.setTimeout(callback, 80);
      }
    };

    const applyZoneVisuals = (dt: number): boolean => {
      let needsMore = false;
      const mode = viewModeRef.current;
      const selected = selectedRef.current;
      const hovered = hoveredRef.current;
      const dampFactor = isSoftwareGl ? 10 : 7.5;

      // Cutaway transitions
      const targetRoof = mode === 'interieur' ? 5.6 : 0;
      const targetFront = mode === 'interieur' ? 2.65 : 0;
      const targetCeiling = mode === 'interieur' ? 0.58 : 0;

      if (Math.abs(roofLift - targetRoof) > 0.01) {
        roofLift = THREE.MathUtils.damp(roofLift, targetRoof, dampFactor, dt);
        needsMore = true;
      } else {
        roofLift = targetRoof;
      }

      if (Math.abs(frontSlide - targetFront) > 0.01) {
        frontSlide = THREE.MathUtils.damp(frontSlide, targetFront, dampFactor, dt);
        needsMore = true;
      } else {
        frontSlide = targetFront;
      }

      if (Math.abs(ceilingLift - targetCeiling) > 0.008) {
        ceilingLift = THREE.MathUtils.damp(ceilingLift, targetCeiling, dampFactor, dt);
        needsMore = true;
      } else {
        ceilingLift = targetCeiling;
      }

      house.roofGroup.position.y = roofLift;
      house.roofGroup.visible = mode === 'exterieur' || roofLift < 3.4;

      house.frontWallGroup.position.z = frontSlide;
      house.frontWallGroup.visible = mode === 'exterieur' || frontSlide < 1.25;

      house.ceilingGroup.position.y = ceilingLift;

      // Insulation envelope shows cleanly when selected or hovered in exterior mode
      const showInsulation =
        mode === 'exterieur' &&
        (selected.has('isolation') || hovered === 'isolation');
      const targetInsScale = showInsulation ? 1.012 : 0.992;
      if (showInsulation) {
        house.insulationGroup.visible = true;
      }
      if (Math.abs(insScale - targetInsScale) > 0.001) {
        insScale = THREE.MathUtils.damp(insScale, targetInsScale, 9, dt);
        needsMore = true;
      } else {
        insScale = targetInsScale;
        if (!showInsulation) {
          house.insulationGroup.visible = false;
        }
      }
      house.insulationGroup.scale.set(insScale, 1, insScale);

      // Gentle fan motion when PAC is selected or hovered on hardware WebGL
      if (!isSoftwareGl && mode === 'exterieur' && (selected.has('pompe-a-chaleur') || hovered === 'pompe-a-chaleur')) {
        house.heatPumpFanGroup.rotation.x += dt * 4.2;
        needsMore = true;
      }

      // Highlight emissive & outline edge feedback per zone
      ZONE_ORDER.forEach((zoneId) => {
        const entry = house.zoneEntries[zoneId];
        const isSelected = selected.has(zoneId);
        const isHovered = hovered === zoneId;
        const isModeMatch = entry.mode === mode;

        const targetEmissiveIntensity =
          isModeMatch && isSelected
            ? 0.36
            : isModeMatch && isHovered
              ? 0.22
              : 0;
        const targetOutlineOpacity =
          isModeMatch && isSelected
            ? 0.9
            : isModeMatch && isHovered
              ? 0.58
              : 0;

        entry.materials.forEach((mat, i) => {
          const baseHex = entry.baseEmissive[i] ?? 0;
          if (targetEmissiveIntensity > 0) {
            mat.emissive.copy(highlightEmissive);
            const cur = mat.emissiveIntensity;
            const next = THREE.MathUtils.damp(cur, targetEmissiveIntensity, 10, dt);
            mat.emissiveIntensity = Math.abs(next - targetEmissiveIntensity) < 0.005
              ? targetEmissiveIntensity
              : next;
            if (mat.emissiveIntensity !== targetEmissiveIntensity) needsMore = true;
          } else if (mat.emissiveIntensity > 0.005) {
            const next = THREE.MathUtils.damp(mat.emissiveIntensity, 0, 10, dt);
            mat.emissiveIntensity = next < 0.005 ? 0 : next;
            if (mat.emissiveIntensity === 0) {
              baseEmissiveCol.setHex(baseHex);
              mat.emissive.copy(baseEmissiveCol);
            } else {
              needsMore = true;
            }
          } else {
            mat.emissiveIntensity = 0;
            baseEmissiveCol.setHex(baseHex);
            mat.emissive.copy(baseEmissiveCol);
          }
        });

        entry.outlineLines.forEach((line) => {
          const lMat = line.material as THREE.LineBasicMaterial;
          if (Math.abs(lMat.opacity - targetOutlineOpacity) > 0.01) {
            lMat.opacity = THREE.MathUtils.damp(
              lMat.opacity,
              targetOutlineOpacity,
              10,
              dt
            );
            needsMore = true;
          } else {
            lMat.opacity = targetOutlineOpacity;
          }
          line.visible = lMat.opacity > 0.01;
        });
      });

      return needsMore;
    };

    const drawFrame = () => {
      pending = false;
      if (disposed) return;

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.06);
      lastTime = now;

      let needsMore = false;

      // Camera preset transition
      if (cameraPresetRef.current.active) {
        const camDamp = isSoftwareGl ? 10 : 6.2;
        camera.position.x = THREE.MathUtils.damp(
          camera.position.x,
          cameraPresetRef.current.pos.x,
          camDamp,
          dt
        );
        camera.position.y = THREE.MathUtils.damp(
          camera.position.y,
          cameraPresetRef.current.pos.y,
          camDamp,
          dt
        );
        camera.position.z = THREE.MathUtils.damp(
          camera.position.z,
          cameraPresetRef.current.pos.z,
          camDamp,
          dt
        );
        controls.target.x = THREE.MathUtils.damp(
          controls.target.x,
          cameraPresetRef.current.target.x,
          camDamp,
          dt
        );
        controls.target.y = THREE.MathUtils.damp(
          controls.target.y,
          cameraPresetRef.current.target.y,
          camDamp,
          dt
        );
        controls.target.z = THREE.MathUtils.damp(
          controls.target.z,
          cameraPresetRef.current.target.z,
          camDamp,
          dt
        );

        const posDist = camera.position.distanceTo(cameraPresetRef.current.pos);
        const tgtDist = controls.target.distanceTo(cameraPresetRef.current.target);
        if (posDist < 0.04 && tgtDist < 0.04) {
          camera.position.copy(cameraPresetRef.current.pos);
          controls.target.copy(cameraPresetRef.current.target);
          cameraPresetRef.current.active = false;
        } else {
          needsMore = true;
        }
      }

      if (controls.update()) {
        needsMore = true;
      }

      if (applyZoneVisuals(dt)) {
        needsMore = true;
      }

      renderer.render(scene, camera);

      // Update projected 3D architect pins directly via DOM transforms (zero React re-renders)
      const cw = container.clientWidth;
      const ch = container.clientHeight;
      const mode = viewModeRef.current;
      const pinsVisible = showPinsRef.current;

      ZONE_ORDER.forEach((zoneId) => {
        const el = pinElsRef.current[zoneId];
        if (!el) return;
        const entryMode = ZONE_META[zoneId].mode;
        if (!pinsVisible || entryMode !== mode) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          return;
        }
        const anchor = house.zoneAnchors[zoneId];
        projVec.copy(anchor);
        if (zoneId === 'plafonds') {
          projVec.y += ceilingLift;
        }
        projVec.project(camera);

        if (projVec.z < -1 || projVec.z > 1) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          return;
        }
        const rawSx = (projVec.x * 0.5 + 0.5) * cw;
        const rawSy = (-projVec.y * 0.5 + 0.5) * ch;
        const sx = Math.min(Math.max(rawSx, 18), cw - 18);
        const sy = Math.min(Math.max(rawSy, 52), ch - 26);
        el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%)`;
        el.style.opacity = '1';
        el.style.pointerEvents = 'auto';
      });

      if (needsMore && !disposed) {
        afterDraw(scheduleRender);
      }
    };

    const scheduleRender = () => {
      if (disposed || pending) return;
      pending = true;
      rafId = window.requestAnimationFrame(drawFrame);
    };

    requestRenderRef.current = scheduleRender;

    // Cancel camera preset transition as soon as user drags or zooms
    const onControlStart = () => {
      cameraPresetRef.current.active = false;
    };
    const onControlChange = () => {
      scheduleRender();
    };
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('change', onControlChange);

    // Raycasting helpers filtered by active view mode
    const pickZone = (clientX: number, clientY: number): HouseZoneId | null => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return null;
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      const activeMode = viewModeRef.current;
      const candidates = house.interactiveMeshes.filter((mesh) => {
        if (mesh.userData.zoneMode !== activeMode) return false;
        if (activeMode === 'exterieur') {
          if (mesh.userData.zoneId === 'isolation' && !house.insulationGroup.visible) {
            return false;
          }
        }
        // Check ancestor visibility
        let obj: THREE.Object3D | null = mesh;
        while (obj) {
          if (!obj.visible) return false;
          obj = obj.parent;
        }
        return true;
      });

      const hits = raycaster.intersectObjects(candidates, false);
      if (hits.length > 0) {
        const hitZone = hits[0].object.userData.zoneId as HouseZoneId | undefined;
        return hitZone ?? null;
      }
      return null;
    };

    let lastMoveCheck = 0;
    let pointerDownX = 0;
    let pointerDownY = 0;
    let isPointerDown = false;

    const onPointerMove = (e: PointerEvent) => {
      if (isPointerDown) return;
      const now = performance.now();
      if (now - lastMoveCheck < 45) return;
      lastMoveCheck = now;

      const hit = pickZone(e.clientX, e.clientY);
      canvas.style.cursor = hit ? 'pointer' : 'grab';
      if (hit !== hoveredRef.current) {
        hoveredRef.current = hit;
        setHoveredZone(hit);
        scheduleRender();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      isPointerDown = true;
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
      canvas.style.cursor = 'grabbing';
    };

    const onPointerUp = (e: PointerEvent) => {
      isPointerDown = false;
      const dist = Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY);
      const hit = pickZone(e.clientX, e.clientY);
      canvas.style.cursor = hit ? 'pointer' : 'grab';
      if (dist < 6 && hit) {
        toggleZoneRef.current(hit, false);
      }
    };

    const onPointerLeave = () => {
      isPointerDown = false;
      canvas.style.cursor = 'grab';
      if (hoveredRef.current !== null) {
        hoveredRef.current = null;
        setHoveredZone(null);
        scheduleRender();
      }
    };

    canvas.style.cursor = 'grab';
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointerleave', onPointerLeave);

    // WebGL context loss resilience
    const onContextLost = (e: Event) => {
      e.preventDefault();
      window.cancelAnimationFrame(rafId);
      if (fenceTimer !== null) window.clearTimeout(fenceTimer);
      pending = false;
      setWebglError(true);
    };
    const onContextRestored = () => {
      setWebglError(false);
      scheduleRender();
    };
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    // Resize observer
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(Math.floor(entry.contentRect.width), 280);
        const h = Math.max(Math.floor(entry.contentRect.height), 280);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
        scheduleRender();
      }
    });
    resizeObserver.observe(container);

    // Initial render
    scheduleRender();

    return () => {
      disposed = true;
      requestRenderRef.current = () => {};
      window.cancelAnimationFrame(rafId);
      if (fenceTimer !== null) window.clearTimeout(fenceTimer);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('change', onControlChange);
      controls.dispose();
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      house.dispose();
      textures.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <section
      id="maquette-3d"
      className="py-10 sm:py-14 bg-[#F9FAF7]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
          <div>
            <p className="text-xs font-semibold tracking-wide uppercase text-[#2A6B4A] mb-1.5">
              Sélecteur 3D de projet
            </p>
            <h2 className="font-display text-[clamp(1.55rem,2.8vw,2.2rem)] leading-tight font-bold tracking-[-0.02em] text-[#182C22]">
              Composez vos travaux sur votre maison de lotissement.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#4D5F55]">
            <span className="inline-flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-sm bg-[#2A6B4A] text-white text-[11px] font-semibold tabular-nums shrink-0">
                1
              </span>
              Choisissez vos lots (ext. ou int.)
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-sm bg-[#182C22] text-white text-[11px] font-semibold tabular-nums shrink-0">
                2
              </span>
              Envoyez pour devis gratuit
            </span>
          </div>
        </div>

        {/* 3D Architectural Viewport */}
        <div className="relative w-full h-[340px] sm:h-[470px] lg:h-[520px] bg-[#EDF2EA] border border-[#DCE3D8] rounded-t-2xl shadow-[0_12px_36px_rgba(24,44,34,0.08)] overflow-hidden select-none">
          {/* Isolated WebGL mount container */}
          <div ref={mountRef} className="absolute inset-0" />

          {/* Interactive 3D-projected architect pins (updated via refs, no backdrop-blur) */}
          {!webglError && (
            <div className="absolute inset-0 z-[5] pointer-events-none overflow-hidden">
              {activeZones.map((zoneId, idx) => {
                const isSelected = selectedLots.includes(zoneId);
                const isHovered = hoveredZone === zoneId;
                const meta = ZONE_META[zoneId];
                return (
                  <button
                    key={zoneId}
                    ref={(node) => {
                      pinElsRef.current[zoneId] = node;
                    }}
                    type="button"
                    aria-label={`${meta.label}${isSelected ? ' (sélectionné)' : ''}`}
                    aria-pressed={isSelected}
                    onMouseEnter={() => setHoveredZone(zoneId)}
                    onMouseLeave={() => setHoveredZone(null)}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleZone(zoneId, true);
                    }}
                    style={{ opacity: 0, pointerEvents: 'none', willChange: 'transform, opacity' }}
                    className={`group touch-manipulation absolute top-0 left-0 flex items-center justify-center w-7 h-7 sm:w-7 sm:h-7 rounded-full border-2 text-[11px] font-semibold tabular-nums shadow-sm transition-colors duration-150 ${
                      isSelected
                        ? 'bg-[#2A6B4A] border-white text-white scale-110'
                        : isHovered
                          ? 'bg-[#182C22] border-white text-white scale-110'
                          : 'bg-white border-[#2A6B4A] text-[#182C22] hover:bg-[#182C22] hover:border-white hover:text-white'
                    }`}
                  >
                    {isSelected ? (
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <span>{idx + 1}</span>
                    )}
                    <span
                      className={`hidden sm:block pointer-events-none absolute left-full ml-2 px-2 py-1 text-[11px] font-medium whitespace-nowrap rounded-sm border shadow-sm transition-opacity duration-150 ${
                        isHovered ? 'opacity-100' : 'opacity-0 group-focus-visible:opacity-100'
                      } ${
                        isSelected
                          ? 'bg-[#2A6B4A] border-[#2A6B4A] text-white'
                          : 'bg-[#182C22] border-[#182C22] text-white'
                      }`}
                    >
                      {meta.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {webglError && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center bg-[#EDF2EA]">
              <Layers className="w-8 h-8 text-[#2A6B4A] mb-3" aria-hidden="true" />
              <p className="font-display text-xl font-semibold text-[#182C22]">
                Vue 3D temporairement indisponible
              </p>
              <p className="mt-2 text-sm text-[#4D5F55] max-w-md">
                Votre navigateur ne permet pas l’affichage WebGL pour le moment.
                Vous pouvez tout de même sélectionner vos postes de travaux
                ci-dessous et les envoyer directement dans le formulaire de devis.
              </p>
            </div>
          )}

          {/* Top-left crisp architectural status readout (no backdrop-blur) */}
          <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 max-w-[calc(100%-6.25rem)] md:max-w-[calc(100%-22rem)] pointer-events-none">
            <div className="bg-[#F9FAF7]/95 border border-[#DCE3D8] rounded-sm px-3 py-2 shadow-sm">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-[#2A6B4A]">
                {viewMode === 'exterieur' ? 'Vue extérieure' : 'Coupe intérieure'}
              </p>
              <p className="text-xs font-medium text-[#182C22] truncate">
                {hoveredZone
                  ? `${ZONE_META[hoveredZone].label} · ${
                      selectedLots.includes(hoveredZone)
                        ? 'Cliquer pour retirer'
                        : 'Cliquer pour ajouter'
                    }`
                  : 'Cliquez sur un repère numéroté ou sur la maison'}
              </p>
            </div>
          </div>

          {/* Top-right architect camera presets & controls */}
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 flex items-center gap-1.5">
            <div className="hidden md:flex items-center bg-[#F9FAF7]/95 border border-[#DCE3D8] rounded-sm shadow-sm overflow-hidden">
              {viewMode === 'exterieur' ? (
                <>
                  <button
                    type="button"
                    onClick={() => goToPreset('exterieur')}
                    className="px-2.5 py-1.5 text-[11px] font-medium text-[#182C22] hover:bg-[#E3EAE0] border-r border-[#DCE3D8] transition-colors whitespace-nowrap"
                  >
                    3/4
                  </button>
                  <button
                    type="button"
                    onClick={() => goToPreset('pac')}
                    className="px-2.5 py-1.5 text-[11px] font-medium text-[#182C22] hover:bg-[#E3EAE0] border-r border-[#DCE3D8] transition-colors whitespace-nowrap"
                  >
                    PAC
                  </button>
                  <button
                    type="button"
                    onClick={() => goToPreset('isolation')}
                    className="px-2.5 py-1.5 text-[11px] font-medium text-[#182C22] hover:bg-[#E3EAE0] border-r border-[#DCE3D8] transition-colors whitespace-nowrap"
                  >
                    Pignon ITE
                  </button>
                  <button
                    type="button"
                    onClick={() => goToPreset('arriere')}
                    className="px-2.5 py-1.5 text-[11px] font-medium text-[#182C22] hover:bg-[#E3EAE0] transition-colors whitespace-nowrap"
                  >
                    Arrière
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => goToPreset('interieur')}
                    className="px-2.5 py-1.5 text-[11px] font-medium text-[#182C22] hover:bg-[#E3EAE0] border-r border-[#DCE3D8] transition-colors whitespace-nowrap"
                  >
                    Coupe
                  </button>
                  <button
                    type="button"
                    onClick={() => goToPreset('plan')}
                    className="px-2.5 py-1.5 text-[11px] font-medium text-[#182C22] hover:bg-[#E3EAE0] transition-colors whitespace-nowrap"
                  >
                    Plan
                  </button>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowPins((prev) => !prev)}
              aria-pressed={showPins}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium border rounded-sm shadow-sm transition-colors whitespace-nowrap shrink-0 ${
                showPins
                  ? 'bg-[#2A6B4A] border-[#2A6B4A] text-white'
                  : 'bg-[#F9FAF7]/95 border-[#DCE3D8] text-[#182C22] hover:bg-white'
              }`}
              title={showPins ? 'Masquer les repères numérotés' : 'Afficher les repères numérotés'}
            >
              {showPins ? (
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">Repères</span>
            </button>

            <button
              type="button"
              onClick={handleResetView}
              className="inline-flex items-center justify-center p-1.5 text-[#182C22] bg-[#F9FAF7]/95 hover:bg-white border border-[#DCE3D8] rounded-sm shadow-sm transition-colors shrink-0"
              aria-label="Recentrer la vue"
              title="Recentrer la vue"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#2A6B4A]" aria-hidden="true" />
            </button>
          </div>

          {/* Subtle mobile touch hint */}
          <div className="sm:hidden absolute bottom-2 left-2 z-10 pointer-events-none">
            <span className="inline-block bg-[#F9FAF7]/92 border border-[#DCE3D8] rounded-sm px-2 py-0.5 text-[10px] font-medium text-[#4D5F55]">
              1 doigt : tourner · 2 doigts : zoomer
            </span>
          </div>

          {/* Desktop/Tablet bottom collapsible architectural dock (hidden on narrow mobile to keep house unobstructed) */}
          <div className="hidden sm:flex absolute bottom-4 left-4 right-4 z-10 flex-col items-center pointer-events-none">
            <button
              type="button"
              onClick={() => setDockOpen((prev) => !prev)}
              aria-expanded={dockOpen}
              className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#182C22] bg-[#F9FAF7]/95 hover:bg-white border border-[#DCE3D8] border-b-0 rounded-t-sm transition-colors whitespace-nowrap"
            >
              {dockOpen ? (
                <>
                  <ChevronDown className="w-3.5 h-3.5 text-[#4D5F55]" aria-hidden="true" />
                  <span>Masquer</span>
                </>
              ) : (
                <>
                  <ChevronUp className="w-3.5 h-3.5 text-[#4D5F55]" aria-hidden="true" />
                  <span>Afficher les lots</span>
                </>
              )}
            </button>

            {dockOpen && (
              <div className="pointer-events-auto w-full max-w-[920px] bg-[#F9FAF7]/96 border border-[#DCE3D8] rounded-sm shadow-sm p-3 flex flex-col gap-2.5">
                {/* Mode switcher */}
                <div className="flex items-center justify-center gap-1.5 border-b border-[#DCE3D8]/80 pb-2.5">
                  <button
                    type="button"
                    aria-pressed={viewMode === 'exterieur'}
                    onClick={() => handleSwitchMode('exterieur')}
                    className={`inline-flex items-center gap-2 px-4 py-1.5 text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                      viewMode === 'exterieur'
                        ? 'bg-[#2A6B4A] text-white'
                        : 'bg-[#EEF2EB] text-[#182C22] hover:bg-[#E3EAE0]'
                    }`}
                  >
                    <span>Extérieur</span>
                    {exteriorCount > 0 && (
                      <span
                        className={`tabular-nums text-[11px] font-semibold px-1.5 py-0.5 rounded-sm ${
                          viewMode === 'exterieur'
                            ? 'bg-white/20 text-white'
                            : 'bg-[#2A6B4A]/12 text-[#2A6B4A]'
                        }`}
                      >
                        {exteriorCount}
                      </span>
                    )}
                  </button>

                  <button
                    type="button"
                    aria-pressed={viewMode === 'interieur'}
                    onClick={() => handleSwitchMode('interieur')}
                    className={`inline-flex items-center gap-2 px-4 py-1.5 text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                      viewMode === 'interieur'
                        ? 'bg-[#2A6B4A] text-white'
                        : 'bg-[#EEF2EB] text-[#182C22] hover:bg-[#E3EAE0]'
                    }`}
                  >
                    <span>Intérieur (coupe)</span>
                    {interiorCount > 0 && (
                      <span
                        className={`tabular-nums text-[11px] font-semibold px-1.5 py-0.5 rounded-sm ${
                          viewMode === 'interieur'
                            ? 'bg-white/20 text-white'
                            : 'bg-[#2A6B4A]/12 text-[#2A6B4A]'
                        }`}
                      >
                        {interiorCount}
                      </span>
                    )}
                  </button>
                </div>

                {/* Zone quick-select row */}
                <div className="flex items-center lg:justify-center gap-1.5 overflow-x-auto pb-0.5">
                  {activeZones.map((zoneId, idx) => {
                    const meta = ZONE_META[zoneId];
                    const isSelected = selectedLots.includes(zoneId);
                    return (
                      <button
                        key={zoneId}
                        type="button"
                        aria-pressed={isSelected}
                        onMouseEnter={() => setHoveredZone(zoneId)}
                        onMouseLeave={() => setHoveredZone(null)}
                        onClick={() => toggleZone(zoneId, true)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 ${
                          isSelected
                            ? 'bg-[#2A6B4A] border-[#2A6B4A] text-white'
                            : 'bg-white border-[#DCE3D8] text-[#182C22] hover:border-[#2A6B4A]/60 hover:bg-[#EEF2EB]'
                        }`}
                      >
                        {isSelected ? (
                          <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        ) : (
                          <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#EEF2EB] text-[10px] font-semibold text-[#2A6B4A] tabular-nums shrink-0">
                            {idx + 1}
                          </span>
                        )}
                        <span>{meta.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Dedicated mobile touch control deck right below the 3D house */}
        <div className="sm:hidden border-x border-b border-[#DCE3D8] bg-[#EEF2EB]/70 p-3 flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              aria-pressed={viewMode === 'exterieur'}
              onClick={() => handleSwitchMode('exterieur')}
              className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium rounded-sm transition-colors ${
                viewMode === 'exterieur'
                  ? 'bg-[#2A6B4A] text-white'
                  : 'bg-white text-[#182C22] border border-[#DCE3D8]'
              }`}
            >
              <span>Extérieur</span>
              {exteriorCount > 0 && (
                <span
                  className={`tabular-nums text-[11px] font-semibold px-1.5 py-0.5 rounded-sm ${
                    viewMode === 'exterieur'
                      ? 'bg-white/20 text-white'
                      : 'bg-[#2A6B4A]/12 text-[#2A6B4A]'
                  }`}
                >
                  {exteriorCount}
                </span>
              )}
            </button>

            <button
              type="button"
              aria-pressed={viewMode === 'interieur'}
              onClick={() => handleSwitchMode('interieur')}
              className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium rounded-sm transition-colors ${
                viewMode === 'interieur'
                  ? 'bg-[#2A6B4A] text-white'
                  : 'bg-white text-[#182C22] border border-[#DCE3D8]'
              }`}
            >
              <span>Intérieur</span>
              {interiorCount > 0 && (
                <span
                  className={`tabular-nums text-[11px] font-semibold px-1.5 py-0.5 rounded-sm ${
                    viewMode === 'interieur'
                      ? 'bg-white/20 text-white'
                      : 'bg-[#2A6B4A]/12 text-[#2A6B4A]'
                  }`}
                >
                  {interiorCount}
                </span>
              )}
            </button>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {viewMode === 'exterieur' ? (
              <>
                <button
                  type="button"
                  onClick={() => goToPreset('exterieur')}
                  className="px-3 py-1.5 text-xs font-medium bg-white border border-[#DCE3D8] rounded-sm text-[#182C22] whitespace-nowrap shrink-0"
                >
                  Vue 3/4
                </button>
                <button
                  type="button"
                  onClick={() => goToPreset('pac')}
                  className="px-3 py-1.5 text-xs font-medium bg-white border border-[#DCE3D8] rounded-sm text-[#182C22] whitespace-nowrap shrink-0"
                >
                  Pignon PAC
                </button>
                <button
                  type="button"
                  onClick={() => goToPreset('isolation')}
                  className="px-3 py-1.5 text-xs font-medium bg-white border border-[#DCE3D8] rounded-sm text-[#182C22] whitespace-nowrap shrink-0"
                >
                  Isolation ITE
                </button>
                <button
                  type="button"
                  onClick={() => goToPreset('arriere')}
                  className="px-3 py-1.5 text-xs font-medium bg-white border border-[#DCE3D8] rounded-sm text-[#182C22] whitespace-nowrap shrink-0"
                >
                  Arrière
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => goToPreset('interieur')}
                  className="px-3 py-1.5 text-xs font-medium bg-white border border-[#DCE3D8] rounded-sm text-[#182C22] whitespace-nowrap shrink-0"
                >
                  Coupe 3/4
                </button>
                <button
                  type="button"
                  onClick={() => goToPreset('plan')}
                  className="px-3 py-1.5 text-xs font-medium bg-white border border-[#DCE3D8] rounded-sm text-[#182C22] whitespace-nowrap shrink-0"
                >
                  Vue plan
                </button>
              </>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2">
            {activeZones.map((zoneId, idx) => {
              const meta = ZONE_META[zoneId];
              const isSelected = selectedLots.includes(zoneId);
              return (
                <button
                  key={zoneId}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => toggleZone(zoneId, true)}
                  className={`min-h-[44px] flex items-center gap-2 px-3 py-2 text-left text-xs font-medium rounded-sm border transition-colors ${
                    isSelected
                      ? 'bg-[#2A6B4A] border-[#2A6B4A] text-white'
                      : 'bg-white border-[#DCE3D8] text-[#182C22]'
                  }`}
                >
                  {isSelected ? (
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#EEF2EB] text-[10px] font-semibold text-[#2A6B4A] tabular-nums shrink-0">
                      {idx + 1}
                    </span>
                  )}
                  <span className="leading-tight">{meta.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean architectural summary bar outside the WebGL viewport */}
        <div className="border-x border-b border-[#DCE3D8] bg-white rounded-b-2xl shadow-[0_8px_28px_rgba(24,44,34,0.05)] px-4 sm:px-6 py-4 sm:py-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Focused / hovered zone detail */}
          <div className="lg:col-span-5 lg:pr-6 lg:border-r lg:border-[#DCE3D8]/80 pb-4 lg:pb-0 border-b lg:border-b-0 border-[#DCE3D8]/80">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#2A6B4A]">
              {displayedZoneMeta.mode === 'exterieur'
                ? 'Lot extérieur'
                : 'Lot intérieur'}
            </p>
            <h3 className="mt-1 font-display text-lg sm:text-xl font-semibold text-[#182C22]">
              {displayedZoneMeta.label}
            </h3>
            <p className="mt-1.5 text-sm text-[#4D5F55] leading-relaxed">
              {displayedZoneMeta.detail}
            </p>
          </div>

          {/* Combined selection + CTA */}
          <div className="lg:col-span-7 flex flex-col gap-3.5">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#182C22] tabular-nums">
                Votre sélection ({selectedLots.length})
              </p>
              {selectedLots.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearSelection}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#4D5F55] hover:text-[#182C22] transition-colors whitespace-nowrap py-1"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Tout effacer</span>
                </button>
              )}
            </div>

            {selectedLots.length === 0 ? (
              <p className="text-sm text-[#4D5F55]">
                Aucun poste sélectionné. Touchez les repères sur la maison ou
                les boutons ci-dessus pour composer votre projet.
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {selectedLots.map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => toggleZone(id, false)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#EEF2EB] hover:bg-[#E3EAE0] text-[#182C22] border border-[#DCE3D8] rounded-sm transition-colors"
                    title={`Retirer ${ZONE_META[id].label}`}
                  >
                    <span>{ZONE_META[id].label}</span>
                    <X className="w-3.5 h-3.5 text-[#4D5F55] shrink-0" aria-hidden="true" />
                  </button>
                ))}
              </div>
            )}

            <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-3">
              <button
                type="button"
                onClick={handleApply}
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#2A6B4A] hover:bg-[#1F5338] rounded-xl shadow-[0_8px_20px_rgba(42,107,74,0.22)] transition-all shrink-0"
              >
                <span>
                  {selectedLots.length > 0
                    ? `Recevoir mon devis gratuit (${selectedLots.length})`
                    : 'Aller au formulaire de devis'}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
              <span className="text-xs text-[#4D5F55] text-center sm:text-left">
                Vos choix seront automatiquement cochés dans le formulaire.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
