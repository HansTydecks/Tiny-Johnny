import { describe, expect, it } from 'vitest';
import { LEVELS } from './levels';
import { STOPS } from './ui';
import { diamond } from './builders/lattice';
import { NS } from './builders/nanosheet';
import { HDD_FLY } from './builders/layout';
import { fadeIn } from './zoom';

describe('CPU-Mikroskop', () => {
  it('zeigt bei jedem Direkteinstieg eine sichtbare Ebene im gültigen Zoombereich', () => {
    for (const [i, stop] of STOPS.entries()) {
      if (i) expect(stop.span).toBeLessThan(STOPS[i - 1].span);
      const level = LEVELS.find(l => l.id === stop.id)!;
      const z = Math.log10(stop.span);
      expect(z).toBeGreaterThanOrEqual(level.floor);
      expect(fadeIn(z, level.zIn, 0.3)).toBe(1);
      for (const child of LEVELS.filter(l => l.parent === stop.id)) {
        expect(z).toBeGreaterThan(child.zIn);
      }
    }
  });

  it('verwendet die Geometrie aus Micromachines 13 (2022), 1080, Abschnitt 2.1', () => {
    expect(NS).toEqual({ gate: 12, width: 20, thickness: 5, gap: 12, pitch: 44 });
  });

  it('hat vier nächste Si-Nachbarn mit tetraedrischen Bindungswinkeln', () => {
    const points = diamond({ x: [-1, 1], y: [-1, 1], z: [-1, 1] })
      .map(a => a.p).filter(p => p.length() > 0 && p.length() < 0.25);
    expect(points).toHaveLength(4);
    for (const [i, p] of points.entries()) {
      expect(p.length()).toBeCloseTo(0.23517, 4);
      for (const q of points.slice(i + 1)) expect(p.angleTo(q) * 180 / Math.PI).toBeCloseTo(109.47, 2);
    }
  });

  it('rechnet 3 nm Flughöhe in Millimeter um', () => {
    expect(HDD_FLY * 1e6).toBeCloseTo(3);
  });
});
