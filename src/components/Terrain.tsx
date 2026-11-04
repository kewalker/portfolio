import React, { useEffect, useRef, useState } from 'react';

const SIZE = 256;
const smooth = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// Coordinate hashing makes every sample repeatable for a given seed.
function noise(x: number, y: number, seed: number): number {
  const hash = (a: number, b: number) => {
    let n = Math.imul(a, 374761393) ^ Math.imul(b, 668265263) ^ seed;
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
  };
  const ix = Math.floor(x), iy = Math.floor(y);
  return mix(mix(hash(ix, iy), hash(ix + 1, iy), smooth(x - ix)),
    mix(hash(ix, iy + 1), hash(ix + 1, iy + 1), smooth(x - ix)), smooth(y - iy));
}

export default function Terrain() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [seed, setSeed] = useState('little-island');
  const [sea, setSea] = useState(42);
  const [roughness, setRoughness] = useState(50);

  useEffect(() => {
    const ctx = canvas.current?.getContext('2d');
    if (!ctx) return;
    let seedNumber = 0;
    for (let i = 0; i < seed.length; i++) seedNumber = Math.imul(seedNumber, 31) + seed.charCodeAt(i) | 0;
    const pixels = ctx.createImageData(SIZE, SIZE);
    const water = sea / 100;
    for (let y = 0; y < SIZE; y++) {
      for (let x = 0; x < SIZE; x++) {
        let height = 0, amplitude = 1, total = 0;
        for (let octave = 0; octave < 5; octave++) {
          const scale = 3 * 2 ** octave / SIZE;
          height += noise(x * scale, y * scale, seedNumber + octave * 1013) * amplitude;
          total += amplitude;
          amplitude *= 0.25 + roughness / 150;
        }
        const distance = Math.hypot((x / (SIZE - 1) - 0.5) * 2, (y / (SIZE - 1) - 0.5) * 2);
        height = height / total + 0.22 - distance ** 2 * 0.62;
        const land = height - water;
        const color = land < -0.16 ? [21, 49, 77] : land < -0.05 ? [28, 79, 110]
          : land < 0 ? [49, 130, 151] : land < 0.035 ? [218, 202, 149]
          : land < 0.15 ? [109, 151, 82] : land < 0.28 ? [58, 105, 67]
          : land < 0.38 ? [114, 117, 101] : [224, 229, 218];
        const index = (y * SIZE + x) * 4;
        pixels.data.set([...color, 255], index);
      }
    }
    ctx.putImageData(pixels, 0, 0);
  }, [seed, sea, roughness]);

  return <div className="terrain-demo">
    <canvas ref={canvas} width={SIZE} height={SIZE} role="img" aria-label={`Generated island map for seed ${seed}, sea level ${sea} percent and roughness ${roughness} percent`} />
    <div className="terrain-controls">
      <label>Island seed<input value={seed} maxLength={80} onChange={event => setSeed(event.target.value)} /></label>
      <label>Sea level <span>{sea}%</span><input type="range" min="15" max="70" value={sea} onChange={event => setSea(Number(event.target.value))} /></label>
      <label>Roughness <span>{roughness}%</span><input type="range" min="0" max="100" value={roughness} onChange={event => setRoughness(Number(event.target.value))} /></label>
      <button className="primary-link" onClick={() => setSeed(Math.random().toString(36).slice(2, 10))}>New island ↻</button>
      <p>Five layers of smooth noise create the terrain. A falloff toward the edges makes it an island. The same seed and settings always recreate the same map.</p>
      <div className="terrain-legend"><span>🌊 Water</span><span>🏖 Sand</span><span>🌲 Forest</span><span>⛰ Peaks</span></div>
    </div>
  </div>;
}
