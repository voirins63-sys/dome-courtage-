import * as THREE from 'three';

export interface ProceduralTextureSet {
  /** Modern off-white scraped mineral render (enduit gratté de lotissement) */
  volvicAlbedo: THREE.CanvasTexture;
  volvicBump: THREE.CanvasTexture;
  /** Anthracite interlocking flat roof tiles (tuiles plates modernes) */
  slateAlbedo: THREE.CanvasTexture;
  slateBump: THREE.CanvasTexture;
  /** Pale Scandinavian/French oak wide parquet for living areas */
  oakFloorAlbedo: THREE.CanvasTexture;
  /** Warm natural oak slats (terrace, accent cladding, interior counter) */
  oakWoodAlbedo: THREE.CanvasTexture;
  /** Smooth matte interior BA13 painted plaster */
  limePlasterAlbedo: THREE.CanvasTexture;
  /** Crisp architectural plinth drafting grid */
  plinthGridAlbedo: THREE.CanvasTexture;
  /** Exterior thermal insulation (ITE) panel texture */
  insulationAlbedo: THREE.CanvasTexture;
  /** Manicured soft sage-olive subdivision lawn */
  lawnAlbedo: THREE.CanvasTexture;
  /** Light gravel / coated driveway (enrobé / graviers clairs) */
  drivewayAlbedo: THREE.CanvasTexture;
  dispose: () => void;
}

function makeSeededRand(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function configureTexture(
  canvas: HTMLCanvasElement,
  repeatX: number,
  repeatY: number,
  isColor: boolean,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = maxAnisotropy;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createAuvergneTextures(maxAnisotropy: number): ProceduralTextureSet {
  const rand = makeSeededRand(63420);

  // 1. Enduit gratté ton pierre claire / lin (signature facade of French lotissement houses)
  const renderCanvas = document.createElement('canvas');
  renderCanvas.width = 512;
  renderCanvas.height = 512;
  const rCtx = renderCanvas.getContext('2d')!;

  const renderBumpCanvas = document.createElement('canvas');
  renderBumpCanvas.width = 512;
  renderBumpCanvas.height = 512;
  const rbCtx = renderBumpCanvas.getContext('2d')!;

  rCtx.fillStyle = '#ece9e1';
  rCtx.fillRect(0, 0, 512, 512);
  rbCtx.fillStyle = '#808080';
  rbCtx.fillRect(0, 0, 512, 512);

  // Subtle fine mineral stucco grain
  for (let i = 0; i < 6500; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const size = 1 + rand() * 2.6;
    const v = Math.floor(220 + rand() * 28);
    const warm = Math.floor((rand() - 0.35) * 8);
    rCtx.fillStyle = `rgba(${v + warm}, ${v + warm - 3}, ${v - 10}, 0.42)`;
    rCtx.fillRect(x, y, size, size);

    const bv = Math.floor(108 + rand() * 44);
    rbCtx.fillStyle = `rgba(${bv}, ${bv}, ${bv}, 0.5)`;
    rbCtx.fillRect(x, y, size, size);
  }

  // Faint horizontal troweled plaster variation
  for (let y = 0; y < 512; y += 32) {
    rCtx.fillStyle = rand() > 0.5 ? 'rgba(255,255,252,0.08)' : 'rgba(180,175,164,0.07)';
    rCtx.fillRect(0, y, 512, 16 + rand() * 14);
  }

  // 2. Tuiles plates modernes gris anthracite (interlocking concrete/clay lotissement tiles)
  const tileCanvas = document.createElement('canvas');
  tileCanvas.width = 512;
  tileCanvas.height = 512;
  const tCtx = tileCanvas.getContext('2d')!;

  const tileBumpCanvas = document.createElement('canvas');
  tileBumpCanvas.width = 512;
  tileBumpCanvas.height = 512;
  const tbCtx = tileBumpCanvas.getContext('2d')!;

  tCtx.fillStyle = '#2d343b';
  tCtx.fillRect(0, 0, 512, 512);
  tbCtx.fillStyle = '#484848';
  tbCtx.fillRect(0, 0, 512, 512);

  const tRows = 14;
  const tCols = 11;
  const thH = 512 / tRows;
  const thW = 512 / tCols;
  for (let r = 0; r < tRows; r++) {
    const offset = (r % 2) * (thW * 0.5);
    for (let c = -1; c <= tCols; c++) {
      const tx = c * thW + offset;
      const ty = r * thH;
      const base = Math.floor(54 + rand() * 18);
      tCtx.fillStyle = `rgb(${base}, ${base + 4}, ${base + 9})`;
      tCtx.fillRect(tx + 1, ty + 1, thW - 2, thH - 2);

      // Subtle vertical interlocking flute highlight
      tCtx.fillStyle = 'rgba(165, 178, 190, 0.08)';
      tCtx.fillRect(tx + 4, ty + 2, thW * 0.34, thH - 5);

      // Crisp horizontal overlap shadow
      tCtx.fillStyle = 'rgba(18, 22, 26, 0.72)';
      tCtx.fillRect(tx, ty + thH - 3.2, thW, 3.2);

      // Vertical joint seam
      tCtx.fillStyle = 'rgba(20, 24, 28, 0.52)';
      tCtx.fillRect(tx, ty, 1.5, thH);

      const bv = Math.floor(165 + rand() * 45);
      tbCtx.fillStyle = `rgb(${bv}, ${bv}, ${bv})`;
      tbCtx.fillRect(tx + 1.5, ty + 1, thW - 3, thH - 4);
    }
  }

  // 3. Parquet chêne clair moderne (contemporary bright oak interior flooring)
  const floorCanvas = document.createElement('canvas');
  floorCanvas.width = 512;
  floorCanvas.height = 512;
  const fCtx = floorCanvas.getContext('2d')!;
  fCtx.fillStyle = '#c8b08c';
  fCtx.fillRect(0, 0, 512, 512);

  const plankRows = 10;
  const pH = 512 / plankRows;
  for (let r = 0; r < plankRows; r++) {
    let x = -rand() * 120;
    const y = r * pH;
    while (x < 560) {
      const pw = 160 + rand() * 150;
      const rCol = Math.floor(198 + rand() * 22);
      const gCol = Math.floor(173 + rand() * 19);
      const bCol = Math.floor(136 + rand() * 18);
      fCtx.fillStyle = `rgb(${rCol}, ${gCol}, ${bCol})`;
      fCtx.fillRect(x, y, pw - 1.5, pH - 1.5);

      for (let g = 0; g < 8; g++) {
        fCtx.fillStyle = `rgba(128, 98, 62, ${0.04 + rand() * 0.06})`;
        fCtx.fillRect(x, y + rand() * (pH - 2), pw - 2, 1 + rand() * 1.4);
      }

      fCtx.fillStyle = 'rgba(110, 84, 52, 0.28)';
      fCtx.fillRect(x + pw - 1.5, y, 1.5, pH);
      fCtx.fillRect(x, y + pH - 1.5, pw, 1.5);
      x += pw;
    }
  }

  // 4. Lames bois naturel (terrasse bois & bardage accent contemporain)
  const oakCanvas = document.createElement('canvas');
  oakCanvas.width = 256;
  oakCanvas.height = 256;
  const oCtx = oakCanvas.getContext('2d')!;
  oCtx.fillStyle = '#a88358';
  oCtx.fillRect(0, 0, 256, 256);
  const deckBoards = 8;
  for (let i = 0; i < deckBoards; i++) {
    const py = (i * 256) / deckBoards;
    const v = Math.floor((rand() - 0.5) * 18);
    oCtx.fillStyle = `rgb(${176 + v}, ${138 + v}, ${96 + v})`;
    oCtx.fillRect(0, py + 1.5, 256, 256 / deckBoards - 3);
    // Fine deck board groove
    for (let g = 0; g < 5; g++) {
      oCtx.fillStyle = `rgba(92, 62, 30, ${0.06 + rand() * 0.06})`;
      oCtx.fillRect(0, py + 3 + rand() * (256 / deckBoards - 6), 256, 1.1);
    }
    oCtx.fillStyle = 'rgba(54, 38, 22, 0.45)';
    oCtx.fillRect(0, py, 256, 1.8);
  }

  // 5. Smooth matte interior BA13 painted plaster
  const plasterCanvas = document.createElement('canvas');
  plasterCanvas.width = 256;
  plasterCanvas.height = 256;
  const pCtx = plasterCanvas.getContext('2d')!;
  pCtx.fillStyle = '#f4f4f1';
  pCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 240; i++) {
    const val = Math.floor(240 + rand() * 11);
    pCtx.fillStyle = `rgba(${val}, ${val}, ${val - 2}, 0.25)`;
    pCtx.fillRect(rand() * 256, rand() * 256, 10 + rand() * 18, 6 + rand() * 14);
  }

  // 6. Architectural maquette plinth grid (clean modern sage-linen base)
  const gridCanvas = document.createElement('canvas');
  gridCanvas.width = 512;
  gridCanvas.height = 512;
  const gCtx = gridCanvas.getContext('2d')!;
  gCtx.fillStyle = '#e5ebe2';
  gCtx.fillRect(0, 0, 512, 512);
  gCtx.strokeStyle = 'rgba(24, 44, 34, 0.08)';
  gCtx.lineWidth = 1;
  for (let i = 0; i <= 512; i += 64) {
    gCtx.beginPath();
    gCtx.moveTo(i, 0);
    gCtx.lineTo(i, 512);
    gCtx.stroke();
    gCtx.beginPath();
    gCtx.moveTo(0, i);
    gCtx.lineTo(512, i);
    gCtx.stroke();
  }

  // 7. Wood-fiber thermal insulation texture (ITE panels)
  const insCanvas = document.createElement('canvas');
  insCanvas.width = 256;
  insCanvas.height = 256;
  const iCtx = insCanvas.getContext('2d')!;
  iCtx.fillStyle = '#c8aa7a';
  iCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 64) {
    for (let x = 0; x < 256; x += 64) {
      iCtx.strokeStyle = 'rgba(110, 82, 42, 0.35)';
      iCtx.lineWidth = 2;
      iCtx.strokeRect(x + 1, y + 1, 62, 62);
      for (let k = 0; k < 20; k++) {
        iCtx.fillStyle = `rgba(155, 118, 68, ${0.14 + rand() * 0.18})`;
        iCtx.fillRect(x + rand() * 60, y + rand() * 60, 4 + rand() * 8, 1.5);
      }
    }
  }

  // 8. Soft manicured subdivision lawn (harmonized with Moderne & Nature palette)
  const lawnCanvas = document.createElement('canvas');
  lawnCanvas.width = 512;
  lawnCanvas.height = 512;
  const lCtx = lawnCanvas.getContext('2d')!;
  lCtx.fillStyle = '#a7bc96';
  lCtx.fillRect(0, 0, 512, 512);
  // Very subtle architectural mowing bands
  for (let x = 0; x < 512; x += 64) {
    lCtx.fillStyle = (x / 64) % 2 === 0 ? 'rgba(255,255,245,0.06)' : 'rgba(42,74,48,0.045)';
    lCtx.fillRect(x, 0, 64, 512);
  }
  for (let i = 0; i < 4500; i++) {
    const gx = rand() * 512;
    const gy = rand() * 512;
    const delta = Math.floor((rand() - 0.5) * 26);
    lCtx.fillStyle = `rgba(${152 + delta}, ${176 + delta}, ${134 + delta}, 0.32)`;
    lCtx.fillRect(gx, gy, 2, 2 + rand() * 3);
  }

  // 9. Light gravel / mineral driveway (allée de garage de lotissement)
  const driveCanvas = document.createElement('canvas');
  driveCanvas.width = 512;
  driveCanvas.height = 512;
  const dCtx = driveCanvas.getContext('2d')!;
  dCtx.fillStyle = '#d3d5cf';
  dCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 4200; i++) {
    const dx = rand() * 512;
    const dy = rand() * 512;
    const v = Math.floor(182 + rand() * 52);
    dCtx.fillStyle = `rgba(${v}, ${v + 1}, ${v - 2}, 0.5)`;
    dCtx.fillRect(dx, dy, 2 + rand() * 3, 2 + rand() * 3);
  }

  const volvicAlbedo = configureTexture(renderCanvas, 2.5, 1.5, true, maxAnisotropy);
  const volvicBump = configureTexture(renderBumpCanvas, 2.5, 1.5, false, maxAnisotropy);
  const slateAlbedo = configureTexture(tileCanvas, 3.0, 2.0, true, maxAnisotropy);
  const slateBump = configureTexture(tileBumpCanvas, 3.0, 2.0, false, maxAnisotropy);
  const oakFloorAlbedo = configureTexture(floorCanvas, 2.4, 2.0, true, maxAnisotropy);
  const oakWoodAlbedo = configureTexture(oakCanvas, 2.0, 1.5, true, maxAnisotropy);
  const limePlasterAlbedo = configureTexture(plasterCanvas, 2, 1, true, maxAnisotropy);
  const plinthGridAlbedo = configureTexture(gridCanvas, 4, 4, true, maxAnisotropy);
  const insulationAlbedo = configureTexture(insCanvas, 3, 1.5, true, maxAnisotropy);
  const lawnAlbedo = configureTexture(lawnCanvas, 2.5, 2.0, true, maxAnisotropy);
  const drivewayAlbedo = configureTexture(driveCanvas, 2.0, 2.0, true, maxAnisotropy);

  return {
    volvicAlbedo,
    volvicBump,
    slateAlbedo,
    slateBump,
    oakFloorAlbedo,
    oakWoodAlbedo,
    limePlasterAlbedo,
    plinthGridAlbedo,
    insulationAlbedo,
    lawnAlbedo,
    drivewayAlbedo,
    dispose: () => {
      volvicAlbedo.dispose();
      volvicBump.dispose();
      slateAlbedo.dispose();
      slateBump.dispose();
      oakFloorAlbedo.dispose();
      oakWoodAlbedo.dispose();
      limePlasterAlbedo.dispose();
      plinthGridAlbedo.dispose();
      insulationAlbedo.dispose();
      lawnAlbedo.dispose();
      drivewayAlbedo.dispose();
    },
  };
}
