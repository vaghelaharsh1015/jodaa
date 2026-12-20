import * as THREE from 'three';

/**
 * Generates a procedural woven knit bump texture for sneaker uppers.
 */
export function createKnitBumpTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);

  const step = 8;
  for (let y = 0; y < 256; y += step) {
    for (let x = 0; x < 256; x += step) {
      const offset = (y / step) % 2 === 0 ? 0 : step / 2;
      ctx.fillStyle = '#b8b8b8';
      ctx.beginPath();
      ctx.ellipse(x + offset, y + step / 2, step * 0.35, step * 0.22, 0.35, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#505050';
      ctx.beginPath();
      ctx.ellipse(x + offset + step / 2, y + step / 2, step * 0.25, step * 0.18, -0.35, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(8, 8);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a procedural carbon-fiber weave texture.
 */
export function createCarbonTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#18181b';
  ctx.fillRect(0, 0, 128, 128);

  const size = 16;
  for (let y = 0; y < 128; y += size) {
    for (let x = 0; x < 128; x += size) {
      const even = ((x + y) / size) % 2 === 0;
      ctx.fillStyle = even ? '#2c2c34' : '#111114';
      ctx.fillRect(x, y, size - 1, size - 1);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 4);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Evaluates the 25-second presentation timeline state at time `t` (0..25).
 * Works identically forward and backward when scrubbing.
 */
export function evaluateTimeline(t) {
  const clamped = Math.max(0, Math.min(25, t));

  // Default hero state
  let entryScale = 1;
  let entryY = 0;
  let rotY = -0.45;
  let rotX = 0.08;
  let camPos = [2.8, 1.35, 3.35];
  let explodeFactor = 0;
  let phaseLabel = 'Hero Presentation';

  const smoothstep = (edge0, edge1, x) => {
    const u = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return u * u * (3 - 2 * u);
  };

  if (clamped < 3) {
    // 0-3s: Shoe enters the scene
    const p = smoothstep(0, 3, clamped);
    entryScale = 0.55 + 0.45 * p;
    entryY = -0.9 * (1 - p);
    rotY = -1.6 + 1.15 * p;
    camPos = [3.4 - 0.6 * p, 1.7 - 0.35 * p, 4.0 - 0.65 * p];
    phaseLabel = '01 / Scene Entry';
  } else if (clamped < 6) {
    // 3-6s: Shoe rotates to show its side
    const p = smoothstep(3, 6, clamped);
    rotY = -0.45 + p * 0.45; // settles to 0 (pure side profile)
    rotX = 0.08 * (1 - p);
    camPos = [2.8 - 2.6 * p, 1.35 - 0.85 * p, 3.35 + 0.45 * p];
    phaseLabel = '02 / Lateral Profile';
  } else if (clamped < 9) {
    // 6-9s: Camera moves closer to show material details
    const p = smoothstep(6, 9, clamped);
    rotY = 0 + p * 0.32;
    rotX = 0.12 * p;
    camPos = [0.2 + 0.85 * p, 0.5 + 0.2 * p, 3.8 - 1.55 * p];
    phaseLabel = '03 / Material Macro';
  } else if (clamped < 12) {
    // 9-12s: Shoe rotates to show the back
    const p = smoothstep(9, 12, clamped);
    rotY = 0.32 + p * 1.35; // shows heel counter
    rotX = 0.12 - 0.04 * p;
    camPos = [1.05 + 1.65 * p, 0.7 + 0.55 * p, 2.25 + 1.0 * p];
    phaseLabel = '04 / Heel Architecture';
  } else if (clamped < 16) {
    // 12-16s: Exploded view activates
    const p = smoothstep(12, 16, clamped);
    rotY = 1.67 - p * 2.15; // swing back toward 3/4 view
    rotX = 0.08;
    camPos = [2.7 + 0.7 * p, 1.25 + 0.55 * p, 3.25 + 0.85 * p];
    explodeFactor = p;
    phaseLabel = '05 / Exploded Anatomy';
  } else if (clamped < 20) {
    // 16-20s: Shoe components reassemble
    const p = smoothstep(16, 20, clamped);
    rotY = -0.48 + p * 0.15;
    rotX = 0.08;
    camPos = [3.4 - 0.45 * p, 1.8 - 0.35 * p, 4.1 - 0.55 * p];
    explodeFactor = 1 - p;
    phaseLabel = '06 / Precision Reassembly';
  } else {
    // 20-25s: Shoe returns to hero position
    const p = smoothstep(20, 25, clamped);
    rotY = -0.33 - 0.12 * p;
    rotX = 0.08;
    camPos = [2.95 - 0.15 * p, 1.45 - 0.1 * p, 3.55 - 0.2 * p];
    explodeFactor = 0;
    phaseLabel = '07 / Hero Reset';
  }

  return {
    entryScale,
    entryY,
    rotY,
    rotX,
    camPos,
    explodeFactor,
    phaseLabel,
  };
}
