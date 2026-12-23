import * as THREE from "three";

function seededRandom(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function createSurface(base, seed, kind) {
  const size = 1024;
  const rand = seededRandom(seed);
  const colorCanvas = document.createElement("canvas");
  const bumpCanvas = document.createElement("canvas");
  colorCanvas.width = colorCanvas.height = bumpCanvas.width = bumpCanvas.height = size;
  const color = colorCanvas.getContext("2d");
  const bump = bumpCanvas.getContext("2d");
  color.fillStyle = base;
  color.fillRect(0, 0, size, size);
  bump.fillStyle = "#858585";
  bump.fillRect(0, 0, size, size);

  // Fine material grain: deterministic so every launch has the same art direction.
  const grainCount = kind === "asphalt" ? 56000 : 38000;
  for (let i = 0; i < grainCount; i++) {
    const x = rand() * size, y = rand() * size;
    const r = kind === "asphalt" ? 0.4 + rand() * 2.2 : 0.6 + rand() * 3.2;
    const light = rand() > 0.52;
    const alpha = 0.025 + rand() * (kind === "plaster" ? 0.12 : 0.085);
    color.fillStyle = light ? `rgba(255,244,222,${alpha})` : `rgba(12,13,14,${alpha * 1.35})`;
    color.beginPath(); color.arc(x, y, r, 0, Math.PI * 2); color.fill();
    const gray = Math.round(105 + rand() * 95);
    bump.fillStyle = `rgba(${gray},${gray},${gray},0.12)`;
    bump.fillRect(x, y, r * 2, r * 2);
  }

  if (kind === "plaster") {
    // Hairline cracks and long rain-worn streaks.
    for (let i = 0; i < 170; i++) {
      const x = rand() * size, y = rand() * size, len = 12 + rand() * 150;
      color.strokeStyle = `rgba(42,34,27,${0.035 + rand() * 0.09})`;
      color.lineWidth = 0.5 + rand() * 1.5;
      color.beginPath(); color.moveTo(x, y);
      color.lineTo(x + (rand() - 0.5) * 16, y + len); color.stroke();
      bump.strokeStyle = "rgba(35,35,35,0.22)";
      bump.lineWidth = 1; bump.beginPath(); bump.moveTo(x, y);
      bump.lineTo(x + (rand() - 0.5) * 16, y + len); bump.stroke();
    }
  } else if (kind === "asphalt") {
    // Aggregate flecks and faint tyre scuffs.
    for (let i = 0; i < 240; i++) {
      const x = rand() * size, y = rand() * size;
      color.strokeStyle = `rgba(190,184,170,${0.018 + rand() * 0.045})`;
      color.lineWidth = 1 + rand() * 4;
      color.beginPath(); color.moveTo(x, y); color.lineTo(x + 8 + rand() * 45, y + (rand() - .5) * 3); color.stroke();
    }
  } else {
    // Subtle stone pores and worn edges.
    for (let i = 0; i < 900; i++) {
      const x = rand() * size, y = rand() * size;
      color.fillStyle = `rgba(48,39,29,${0.025 + rand() * .07})`;
      color.fillRect(x, y, 1 + rand() * 7, 1 + rand() * 4);
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  map.anisotropy = bumpMap.anisotropy = 8;
  map.generateMipmaps = bumpMap.generateMipmaps = true;
  map.minFilter = bumpMap.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = bumpMap.magFilter = THREE.LinearFilter;
  return { map, bumpMap };
}

export function createDistrictMaterials() {
  const plaster = createSurface("#b7a38a", 19, "plaster");
  const asphalt = createSurface("#292c2e", 71, "asphalt");
  const stone = createSurface("#a99b88", 103, "stone");

  return {
    asphalt: new THREE.MeshStandardMaterial({ color: 0xffffff, map: asphalt.map, bumpMap: asphalt.bumpMap, bumpScale: 0.045, roughness: 0.94, roughnessMap: asphalt.bumpMap }),
    stone: new THREE.MeshStandardMaterial({ color: 0xffffff, map: stone.map, bumpMap: stone.bumpMap, bumpScale: 0.075, roughness: 0.92, roughnessMap: stone.bumpMap }),
    plaster: new THREE.MeshStandardMaterial({ color: 0xffffff, map: plaster.map, bumpMap: plaster.bumpMap, bumpScale: 0.065, roughness: 0.91, roughnessMap: plaster.bumpMap }),
    dark: new THREE.MeshStandardMaterial({ color: 0x333a3d, roughness: 0.82 }),
    teal: new THREE.MeshStandardMaterial({ color: 0x385c5b, map: plaster.map, bumpMap: plaster.bumpMap, bumpScale: 0.05, roughness: 0.88 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xb28a4f, metalness: 0.52, roughness: 0.42 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x293d49, metalness: 0.28, roughness: 0.19, clearcoat: 0.8, clearcoatRoughness: 0.12 })
  };
}
