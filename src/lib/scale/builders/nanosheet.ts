import type { Built } from '../types';
import { smoothstep, t } from '../zoom';
import { THREE, boxOn, phys, std, setFade } from './kit';

// TCAD reference geometry (nm), doi:10.3390/mi13071080 §2.1.
// The contact shapes, oxide thickness and colours are illustrative.
export const NS = { gate: 12, width: 20, thickness: 5, gap: 12, pitch: 44 };

export function buildNanosheet(): Built {
  const root = new THREE.Group();
  const gate = phys({ color: 0xe49849, metalness: 0.72, roughness: 0.32 });
  const oxide = std({ color: 0x174389, roughness: 0.38 });
  const silicon = phys({ color: 0x2ad9d7, clearcoat: 0.5, roughness: 0.27 });
  const epi = std({ color: 0x345882, metalness: 0.32, roughness: 0.4 });
  const contact = std({ color: 0xa2b4d2, metalness: 0.83, roughness: 0.26 });
  const base = std({ color: 0x172b44, roughness: 0.48 });
  const { gate: length, thickness, width, gap, pitch } = NS;
  const step = thickness + gap;
  const channelLength = length + 10;
  const insulator = 1.5;
  const halfHeight = step + thickness / 2 + insulator + 5;

  // Longitudinal section. Remove the front half of the metal and oxide
  // to expose all three continuous Si channels. The rear wall joins the gate.
  root.add(boxOn(length, 2 * halfHeight, 4, gate, 0, -halfHeight, -width / 2 - insulator - 2, 0.35));
  for (const y of [-step, 0, step]) {
    root.add(boxOn(channelLength, thickness, width, silicon, 0, y - thickness / 2, 0, 0.75));
    for (const sign of [-1, 1]) {
      const centre = y + sign * (thickness + insulator) / 2;
      root.add(boxOn(length, insulator, width / 2, oxide, 0, centre - insulator / 2, -width / 4, 0.16));
    }
    root.add(boxOn(length, thickness + 2 * insulator, insulator, oxide, 0, y - thickness / 2 - insulator, -width / 2 - insulator / 2, 0.16));
  }
  for (const sign of [-1, 1]) {
    for (const [centre, h] of [[step / 2, gap - 2 * insulator], [halfHeight - 2.5, 5]]) {
      root.add(boxOn(length, h, width / 2 + insulator, gate, 0, sign * centre - h / 2, -width / 4 - insulator / 2, 0.35));
    }
    const x = sign * (pitch + channelLength) / 4;
    root.add(boxOn((pitch - channelLength) / 2, 44, 24, epi, x, -22, 0, 2));
    root.add(boxOn(9, 8, 18, contact, x, 22, 0, 0.7));
  }
  root.add(boxOn(50, 5, 36, base, 0, -halfHeight - 5, 0, 0.8));
  root.add(boxOn(50, 4, 36, epi, 0, -halfHeight - 9, 0, 0.6));

  return {
    root,
    labels: [
      { pos: [0, step, width / 2], text: t('Si-Dicke', 'Si thickness'), size: thickness * 1e-9, zMax: -6.86, zMin: -7.52 },
      { pos: [0, -step / 2, 0], text: t('Gatelänge', 'Gate length'), size: length * 1e-9, zMax: -6.86, zMin: -7.64 },
      { pos: [-16, 5, 12], text: t('Source', 'Source'), zMax: -6.86, zMin: -7.37 },
      { pos: [16, 5, 12], text: t('Drain', 'Drain'), zMax: -6.86, zMin: -7.37 },
    ],
    update(f) {
      // Reveal the centre of the middle sheet before the atomic model takes over.
      setFade(silicon, smoothstep(-8.04, -7.62, f.z));
    },
  };
}
