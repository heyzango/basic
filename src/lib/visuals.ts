/**
 * Interactive "basic shape" images. Each variant is a list of shapes placed in % of the frame.
 * depth = how far a shape leans toward the pointer (handled in CSS via --px/--py, set by Base.astro).
 */
const INK = '#151618', PAPER = '#F5F5F3', G1 = '#E4E4E0', G2 = '#DCDCD7', G3 = '#BDBDB7', G4 = '#8F8F8A', G5 = '#3A3A3B', G6 = '#2B2B2C';

export type Shape = {
  type: 'rect' | 'circ' | 'tri' | 'line' | 'outline';
  x: number; y: number; w: number; h?: number;   // h omitted = square
  color: string; depth: number; rotate?: number;
};
export type Variant = { bg: string; fg: string; shapes: Shape[] };

const s = (type: Shape['type'], x: number, y: number, w: number, h: number | undefined, color: string, depth: number, rotate = 0): Shape =>
  ({ type, x, y, w, h, color, depth, rotate });

export const visuals: Record<string, Variant> = {
  studio: { bg: G2, fg: '#646464', shapes: [s('rect', 12, 30, 22, undefined, INK, 1.2), s('circ', 39, 30, 22, undefined, PAPER, 0.7), s('tri', 66, 30, 22, undefined, G4, 1.6), s('rect', 12, 78, 76, 0.4, INK, 0.3)] },
  aes: { bg: G2, fg: '#646464', shapes: [s('circ', 66, 10, 22, undefined, PAPER, 0.6), s('rect', 12, 62, 9, 26, G3, 0.8), s('rect', 24, 52, 9, 36, G4, 1), s('rect', 36, 40, 9, 48, G5, 1.2), s('rect', 48, 26, 9, 62, INK, 1.4), s('rect', 8, 88, 84, 0.4, INK, 0.2)] },
  iforest: { bg: G1, fg: '#646464', shapes: [s('circ', 8, 18, 18, undefined, G4, 0.6), s('circ', 28, 10, 24, undefined, INK, 1.2), s('circ', 52, 16, 16, undefined, G3, 0.8), s('circ', 70, 8, 22, undefined, G5, 1), s('circ', 14, 50, 14, undefined, G3, 1.4), s('circ', 36, 46, 20, undefined, G4, 0.9), s('circ', 60, 48, 14, undefined, INK, 1.6), s('circ', 78, 44, 12, undefined, G3, 0.7), s('rect', 8, 84, 84, 0.4, INK, 0.2)] },
  fragmatic: { bg: INK, fg: 'rgba(242,242,239,.6)', shapes: [s('rect', 10, 14, 50, 60, G6, 0.4), s('rect', 14, 20, 20, 4, G4, 0.6), s('rect', 14, 30, 42, 14, G5, 0.8), s('rect', 14, 50, 42, 18, G5, 0.8), s('rect', 54, 36, 34, 44, PAPER, 1.4), s('rect', 58, 42, 18, 3, G3, 1.6), s('rect', 58, 50, 26, 12, G2, 1.6), s('circ', 74, 14, 10, undefined, PAPER, 1.8)] },
  archies: { bg: PAPER, fg: '#646464', shapes: [s('line', 24, 34, 30, undefined, G3, 0.5, 18), s('line', 24, 34, 26, undefined, G3, 0.5, 62), s('line', 52, 44, 26, undefined, G3, 0.7, -24), s('line', 38, 58, 36, undefined, G3, 0.6, 4), s('circ', 20, 28, 9, undefined, INK, 1.2), s('circ', 49, 40, 13, undefined, INK, 1), s('circ', 74, 30, 8, undefined, G4, 1.4), s('circ', 34, 56, 8, undefined, G4, 1.6), s('circ', 72, 58, 10, undefined, G5, 0.9), s('circ', 58, 72, 6, undefined, G3, 1.8)] },
  brand: { bg: G2, fg: '#646464', shapes: [s('rect', 30, 18, 40, undefined, INK, 0.8), s('circ', 42, 34, 16, undefined, PAPER, 1.6), s('tri', 70, 60, 14, undefined, G4, 1.2), s('rect', 12, 70, 10, undefined, G3, 1)] },
  web: { bg: G1, fg: '#646464', shapes: [s('rect', 10, 12, 80, 8, INK, 0.4), s('rect', 10, 26, 50, 34, G4, 0.8), s('rect', 64, 26, 26, 16, G3, 1), s('rect', 64, 46, 26, 14, G3, 1.2), s('rect', 10, 66, 24, 18, G3, 1.4), s('rect', 38, 66, 24, 18, G5, 1.6), s('rect', 66, 66, 24, 18, G3, 1.4)] },
  product: { bg: INK, fg: 'rgba(242,242,239,.6)', shapes: [s('rect', 30, 10, 40, 80, G6, 0.4), s('rect', 34, 16, 32, 10, G5, 0.8), s('rect', 34, 30, 32, 30, PAPER, 1.4), s('circ', 44, 36, 12, undefined, G3, 1.8), s('rect', 34, 64, 15, 18, G5, 1), s('rect', 51, 64, 15, 18, G4, 1.2)] },
  frame: { bg: G1, fg: '#646464', shapes: [s('outline', 26, 22, 48, undefined, INK, 0.8), s('circ', 46, 44, 8, undefined, INK, 1.6)] },
  shape: { bg: G1, fg: '#646464', shapes: [s('rect', 22, 24, 32, undefined, INK, 0.8), s('circ', 46, 36, 32, undefined, G4, 1.4)] },
  build: { bg: G1, fg: '#646464', shapes: [s('rect', 20, 20, 18, undefined, INK, 0.6), s('rect', 41, 20, 18, undefined, G4, 1), s('rect', 62, 20, 18, undefined, G3, 1.4), s('rect', 20, 52, 18, undefined, G3, 1.2), s('rect', 41, 52, 18, undefined, INK, 1.6), s('rect', 62, 52, 18, undefined, G4, 0.8)] },
  launch: { bg: G1, fg: '#646464', shapes: [s('tri', 30, 22, 40, undefined, INK, 1.2), s('rect', 12, 80, 76, 0.4, INK, 0.2), s('circ', 72, 12, 10, undefined, G4, 1.8)] },
};

export function shapeStyle(sh: Shape): string {
  const size = sh.type === 'line' ? `width:${sh.w}%;height:2px;` : `width:${sh.w}%;` + (sh.h ? `height:${sh.h}%;` : 'aspect-ratio:1;');
  const fill = sh.type === 'outline' ? `box-shadow:inset 0 0 0 3px ${sh.color};` : `background:${sh.color};`;
  return `left:${sh.x}%;top:${sh.y}%;${size}${fill}--d:${sh.depth};--r:${sh.rotate ?? 0}deg;`;
}
