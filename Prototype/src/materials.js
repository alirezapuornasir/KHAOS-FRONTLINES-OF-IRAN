import * as THREE from "three";

function makeSurfaceTexture(base, seed, roughness = 1) {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  let value = seed >>> 0;
  const rand = () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };

  for (let i = 0; i < 18000; i++) {
    const shade = Math.floor(rand() * 48);
    const alpha = 0.025 + rand() * 0.11;
    ctx.fillStyle = rand() > 0.5
      ? `rgba(255,244,220,${alpha})`
      : `rgba(20,18,16,${alpha * roughness})`;
    const w = 1 + rand() * 5;
    const h = 1 + rand() * 5;
    ctx.fillRect(rand() * size, rand() * size, w, h);
  }

  // Subtle worn vertical streaks on plaster and masonry.
  for (let i = 0; i < 42; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const length = 8 + rand() * 90;
    ctx.strokeStyle = `rgba(45,37,29,${0.025 + rand() * 0.07})`;
    ctx.lineWidth = 1 + rand() * 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rand() - 0.5) * 5, y + length);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 4;
  return texture;
}

export function createDistrictMaterials() {
  const plasterMap = makeSurfaceTexture("#b7a38a", 19, 1.15);
  const asphaltMap = makeSurfaceTexture("#292c2e", 71, 1.5);
  const stoneMap = makeSurfaceTexture("#a99b88", 103, 0.9);

  return {
    asphalt: new THREE.MeshStandardMaterial({ color: 0xffffff, map: asphaltMap, roughness: 0.96 }),
    stone: new THREE.MeshStandardMaterial({ color: 0xffffff, map: stoneMap, roughness: 0.94 }),
    plaster: new THREE.MeshStandardMaterial({ color: 0xffffff, map: plasterMap, roughness: 0.92 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x333a3d, roughness: 0.82 }),
    teal: new THREE.MeshStandardMaterial({ color: 0x385c5b, map: plasterMap, roughness: 0.88 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xb28a4f, metalness: 0.48, roughness: 0.48 }),
    glass: new THREE.MeshStandardMaterial({ color: 0x293d49, metalness: 0.3, roughness: 0.24 })
  };
}
