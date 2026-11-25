// Generative guilloché: the fine interlaced linework printed on certificates and banknotes.
// Every pattern is deterministic for a given seed, so a document type always carries the same
// "fingerprint". Output is plain SVG path data so it renders identically in React, in static
// HTML (report, deck) and in print.

export interface RosetteOptions {
  seed: string;
  cx: number;
  cy: number;
  radius: number;
  rings?: number;
  samples?: number;
}

export interface BandOptions {
  seed: string;
  width: number;
  height: number;
  lines?: number;
  samples?: number;
}

export interface GuillocheParams {
  petals: number;
  envelope: number;
  envelopeDepth: number;
  amplitude: number;
  phaseStep: number;
  ringStep: number;
  bands: number[];
}

function hashString(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// Mulberry32: small, fast, good enough for visual variety.
export function createRandom(seed: string): () => number {
  let state = hashString(seed);
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick(random: () => number, values: number[]): number {
  return values[Math.floor(random() * values.length)] ?? values[0] ?? 0;
}

export function paramsFor(seed: string): GuillocheParams {
  const random = createRandom(seed);
  return {
    petals: pick(random, [16, 18, 20, 22, 24, 26]),
    envelope: pick(random, [3, 4, 5, 6, 8]),
    envelopeDepth: 0.25 + random() * 0.3,
    amplitude: 0.05 + random() * 0.03,
    phaseStep: (Math.PI * 2) / 22,
    ringStep: 0.0006 + random() * 0.0006,
    bands: [0.4 + random() * 0.05, 0.64 + random() * 0.05, 0.9 + random() * 0.04],
  };
}

function round(value: number): string {
  return (Math.round(value * 10) / 10).toString();
}

// Braided bands of phase-shifted polar curves. Neighbouring curves cross at regular intervals,
// producing the woven lattice of engraved security printing, with no texture images.
export function rosettePaths(options: RosetteOptions): string[] {
  const params = paramsFor(options.seed);
  const rings = options.rings ?? 22;
  const samples = options.samples ?? 720;
  const paths: string[] = [];
  for (const band of params.bands) {
    for (let ring = 0; ring < rings; ring += 1) {
      const base = options.radius * (band + (ring - rings / 2) * params.ringStep);
      const phase = ring * params.phaseStep;
      let d = "";
      for (let i = 0; i <= samples; i += 1) {
        const theta = (i / samples) * Math.PI * 2;
        const swell = 1 + params.envelopeDepth * Math.sin(params.envelope * theta);
        const r = base * (1 + params.amplitude * swell * Math.sin(params.petals * theta + phase));
        const x = options.cx + r * Math.cos(theta);
        const y = options.cy + r * Math.sin(theta);
        d += `${i === 0 ? "M" : "L"}${round(x)} ${round(y)}`;
      }
      paths.push(`${d}Z`);
    }
  }
  return paths;
}

// Horizontal interlaced waves whose amplitude swells and narrows, like a banknote border.
export function bandPaths(options: BandOptions): string[] {
  const params = paramsFor(`${options.seed}:band`);
  const lines = options.lines ?? 14;
  const samples = options.samples ?? 220;
  const paths: string[] = [];
  const mid = options.height / 2;
  for (let line = 0; line < lines; line += 1) {
    const phase = (line / lines) * Math.PI * 2;
    let d = "";
    for (let i = 0; i <= samples; i += 1) {
      const t = i / samples;
      const x = t * options.width;
      const envelope = 0.55 + 0.45 * Math.sin(t * Math.PI * 2 * 1.5 + params.phaseStep);
      const y =
        mid +
        envelope * options.height * 0.4 * Math.sin(t * Math.PI * 2 * (params.petals / 4) + phase);
      d += `${i === 0 ? "M" : "L"}${round(x)} ${round(y)}`;
    }
    paths.push(d);
  }
  return paths;
}

export interface GuillocheSvgOptions {
  seed: string;
  width: number;
  height: number;
  stroke: string;
  opacity?: number;
  strokeWidth?: number;
  variant?: "rosette" | "band" | "card";
}

// Static SVG string, used by the docs pipeline, the OG image and the favicon.
export function guillocheSvg(options: GuillocheSvgOptions): string {
  const variant = options.variant ?? "card";
  const strokeWidth = options.strokeWidth ?? 0.6;
  const opacity = options.opacity ?? 0.35;
  let paths: string[] = [];
  if (variant === "rosette") {
    const r = Math.min(options.width, options.height) / 2;
    paths = rosettePaths({ seed: options.seed, cx: options.width / 2, cy: options.height / 2, radius: r * 0.98 });
  } else if (variant === "band") {
    paths = bandPaths({ seed: options.seed, width: options.width, height: options.height });
  } else {
    paths = rosettePaths({ seed: options.seed, cx: options.width * 0.9, cy: options.height * 0.62, radius: options.height * 1.05 });
  }
  const body = paths.map(toPathElement).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${options.width} ${options.height}" width="${options.width}" height="${options.height}" fill="none" stroke="${options.stroke}" stroke-width="${strokeWidth}" stroke-opacity="${opacity}">${body}</svg>`;
}

function toPathElement(d: string): string {
  return `<path d="${d}"/>`;
}
