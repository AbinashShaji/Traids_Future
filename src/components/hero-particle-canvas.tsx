/**
 * FILE: src/components/hero-particle-canvas.tsx
 *
 * Triads Future — Solid-to-Particle Per-Letter Interactive Hero Engine
 *
 * - Keeps the headline rendering as native, sharp solid CSS typography when idle.
 * - Pre-renders crisp HiDPI word sprites & samples per-letter pixel targets using live
 *   DOM Range glyph bounds (preserving authentic font kerning and zero layout shift).
 * - On fine-pointer hover/swipe over specific letters, hides only the active word's DOM text,
 *   draws remaining undisturbed letters cleanly from the HiDPI word sprite, and bursts the
 *   touched letter(s) into widely dispersed, organic particles driven by one unified dt loop.
 * - Smoothly reconstructs each letter back to crisp solid typography once the cursor moves away,
 *   cancels rendering when settled, and cleanly transitions the 3rd-line rotating word.
 */
"use client";

import * as React from "react";

export interface ParticleStaticWordSpec {
  id: string;
  text: string;
  color: string;
}

interface GlyphBox {
  left: number;
  top: number;
  right: number;
  bottom: number;
  cx: number;
  cy: number;
  cutLeft: number;
  cutRight: number;
}

interface BuiltGlyph {
  box: GlyphBox;
  /** Local slice start/end inside parent word particle buffer */
  pStart: number;
  pEnd: number;
  hovered: boolean;
  broken: boolean;
  returning: boolean;
  returnElapsed: number;
  solidOpacity: number;
}

interface BuiltWord {
  id: string;
  isRotating: boolean;
  color: string;
  spanEl: HTMLSpanElement | null;
  sprite: HTMLCanvasElement;
  spriteLeft: number;
  spriteTop: number;
  spriteWidth: number;
  spriteHeight: number;
  glyphs: BuiltGlyph[];
  pStart: number;
  pEnd: number;
  hasBroken: boolean;
  /** Draws 1 final solid sprite frame right as DOM HTML unmasks so zero gap can occur */
  commitClearFrames: number;
}

interface VariantGlyphSample {
  box: GlyphBox;
  points: Array<{ x: number; y: number }>;
}

interface BuiltWordVariant {
  word: string;
  sprite: HTMLCanvasElement;
  spriteLeft: number;
  spriteTop: number;
  spriteWidth: number;
  spriteHeight: number;
  glyphSamples: VariantGlyphSample[];
  totalPoints: number;
}

interface BuiltScene {
  width: number;
  height: number;
  padX: number;
  padY: number;
  dpr: number;
  fontSizePx: number;
  stepCss: number;
  staticWords: BuiltWord[];
  rotatingVariants: BuiltWordVariant[];
  rotatingSlotWord: BuiltWord;
  staticPoints: Array<{ x: number; y: number; color: string; wordIdx: number }>;
  wordParticleBudget: number;
}

export const HERO_SHAKE_CONFIG = {
  /** Linear acceleration threshold (m/s^2, gravity removed) catching slight intentional wrist shakes */
  accelerationThreshold: 3.6,
  /** Secondary single-impulse threshold when opposing directional reversal isn't present */
  singleImpulseThreshold: 6.2,
  /** Upper linear acceleration reference (m/s^2) mapping to max intensity 1.0 */
  maxAccelerationReference: 26.0,
  /** Distinct acceleration peaks required inside pattern window so walking/handling won't trigger */
  requiredPeaks: 2,
  /** Time window (ms) for deliberate peaks to constitute a shake */
  patternWindowMs: 480,
  /** Sliding window (ms) over which shake intensity is computed */
  intensityWindowMs: 340,
  /** Minimum gap (ms) separating distinct peak readings */
  minPeakIntervalMs: 55,
  /** Cooldown (ms) between consecutive shake bursts */
  cooldownMs: 320,
  /** Acceleration below this magnitude (m/s^2) counts toward stillness */
  stillThreshold: 1.55,
  /** Consecutive stillness duration (ms) before headline reconstructs */
  stillHoldMs: 280,
  /** Maximum scatter duration (ms) failsafe before forcing reconstruction */
  maxScatterDurationMs: 2400,
} as const;

interface HeroParticleCanvasProps {
  active: boolean;
  heroReady: boolean;
  allowCursorRepel: boolean;
  allowShakeScatter: boolean;
  sectionRef: React.RefObject<HTMLElement | null>;
  headlineRef: React.RefObject<HTMLHeadingElement | null>;
  staticTokenRefs: React.MutableRefObject<(HTMLSpanElement | null)[]>;
  staticWords: readonly ParticleStaticWordSpec[];
  rotatingSlotRef: React.RefObject<HTMLSpanElement | null>;
  rotatingWordSpanRef: React.RefObject<HTMLSpanElement | null>;
  rotatingVariantMeasureRefs: React.MutableRefObject<(HTMLSpanElement | null)[]>;
  rotatingWords: readonly string[];
  rotatingWordColor: string;
  onRotatingWordChange: (word: string) => void;
  onBeforeSample?: () => void;
  onAssemblyComplete?: () => void;
}

const clamp = (v: number, min: number, max: number) =>
  v < min ? min : v > max ? max : v;

function hash01(seed: number): number {
  let t = (seed + 0x6d2b79f5) | 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

type SpacingContext2D = CanvasRenderingContext2D & { letterSpacing?: string };

function setContextLetterSpacing(
  ctx: CanvasRenderingContext2D,
  letterSpacingPx: number
) {
  const ext = ctx as SpacingContext2D;
  if (typeof ext.letterSpacing === "string") {
    ext.letterSpacing = `${letterSpacingPx}px`;
  }
}

function measureTextWidth(
  ctx: CanvasRenderingContext2D,
  text: string,
  letterSpacingPx: number
): number {
  const ext = ctx as SpacingContext2D;
  if (typeof ext.letterSpacing === "string") {
    ext.letterSpacing = `${letterSpacingPx}px`;
    return ext.measureText(text).width;
  }
  let total = 0;
  for (let i = 0; i < text.length; i++) {
    total += ctx.measureText(text[i]).width + (i < text.length - 1 ? letterSpacingPx : 0);
  }
  return total;
}

function fillTextSpacing(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  letterSpacingPx: number
) {
  const ext = ctx as SpacingContext2D;
  if (typeof ext.letterSpacing === "string") {
    ext.letterSpacing = `${letterSpacingPx}px`;
    ext.fillText(text, x, y);
    return;
  }
  let cursorX = x;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    ctx.fillText(ch, cursorX, y);
    cursorX += ctx.measureText(ch).width + (i < text.length - 1 ? letterSpacingPx : 0);
  }
}

/** Minimum squared distance from point (px, py) to segment (ax, ay)->(bx, by) */
function distSqPointToSegment(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number
): number {
  const abx = bx - ax;
  const aby = by - ay;
  const lenSq = abx * abx + aby * aby;
  if (lenSq <= 0.0001) {
    const dx = px - ax;
    const dy = py - ay;
    return dx * dx + dy * dy;
  }
  const t = clamp(((px - ax) * abx + (py - ay) * aby) / lenSq, 0, 1);
  const cx = ax + abx * t;
  const cy = ay + aby * t;
  const dx = px - cx;
  const dy = py - cy;
  return dx * dx + dy * dy;
}

/** Distance from segment (ax,ay)->(bx,by) to axis-aligned rect padded by `pad` */
function segmentIntersectsPaddedRect(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  left: number,
  top: number,
  right: number,
  bottom: number,
  pad: number
): boolean {
  const minX = Math.min(ax, bx);
  const maxX = Math.max(ax, bx);
  const minY = Math.min(ay, by);
  const maxY = Math.max(ay, by);

  if (
    maxX < left - pad ||
    minX > right + pad ||
    maxY < top - pad ||
    minY > bottom + pad
  ) {
    return false;
  }

  // Test center and clamped sample points along segment for exact rounded hitbox feel
  const cx = (left + right) * 0.5;
  const cy = (top + bottom) * 0.5;
  const steps = 4;
  for (let s = 0; s <= steps; s++) {
    const u = s / steps;
    const sx = ax + (bx - ax) * u;
    const sy = ay + (by - ay) * u;
    const clampedX = clamp(sx, left, right);
    const clampedY = clamp(sy, top, bottom);
    const dx = sx - clampedX;
    const dy = sy - clampedY;
    if (dx * dx + dy * dy <= pad * pad) return true;
  }

  return (
    distSqPointToSegment(cx, cy, ax, ay, bx, by) <=
    Math.pow(Math.max(right - left, bottom - top) * 0.5 + pad, 2)
  );
}

/** Measure exact DOM Range boxes for each character inside a word span */
function measureDomCharBoxes(
  wordEl: HTMLElement,
  anchorLeftCss: number,
  anchorTopCss: number,
  h1Left: number,
  h1Top: number,
  padX: number,
  padY: number,
  targetWordLeftOffset?: number
): GlyphBox[] {
  const wordRect = wordEl.getBoundingClientRect();
  const textNode = wordEl.firstChild;
  const text = wordEl.textContent || "";
  if (!textNode || textNode.nodeType !== Node.TEXT_NODE || text.length === 0) {
    return [];
  }

  const rawRects: Array<{ left: number; top: number; right: number; bottom: number }> = [];
  const range = document.createRange();

  for (let i = 0; i < text.length; i++) {
    range.setStart(textNode, i);
    range.setEnd(textNode, i + 1);
    const r = range.getBoundingClientRect();
    rawRects.push({
      left: r.left - wordRect.left + anchorLeftCss - h1Left + padX,
      top: r.top - wordRect.top + anchorTopCss - h1Top + padY,
      right: r.right - wordRect.left + anchorLeftCss - h1Left + padX,
      bottom: r.bottom - wordRect.top + anchorTopCss - h1Top + padY,
    });
  }

  range.detach?.();

  const shiftX = targetWordLeftOffset ?? 0;
  const boxes: GlyphBox[] = [];
  for (let i = 0; i < rawRects.length; i++) {
    const cur = rawRects[i];
    const prev = i > 0 ? rawRects[i - 1] : null;
    const next = i < rawRects.length - 1 ? rawRects[i + 1] : null;
    const left = cur.left + shiftX;
    const right = cur.right + shiftX;
    const prevRight = prev ? prev.right + shiftX : left - 6;
    const nextLeft = next ? next.left + shiftX : right + 6;

    boxes.push({
      left,
      top: cur.top,
      right,
      bottom: cur.bottom,
      cx: (left + right) * 0.5,
      cy: (cur.top + cur.bottom) * 0.5,
      cutLeft: prev ? (prevRight + left) * 0.5 : left - 6,
      cutRight: next ? (right + nextLeft) * 0.5 : right + 6,
    });
  }
  return boxes;
}

/** Rasterize a word sprite at exact DPR and sample per-glyph pixel points from it */
function buildWordSpriteAndSamples(
  text: string,
  color: string,
  wordLeft: number,
  wordTop: number,
  wordWidth: number,
  wordHeight: number,
  boxes: GlyphBox[],
  fontCss: string,
  fontSizePx: number,
  letterSpacingPx: number,
  ascent: number,
  descent: number,
  stepCss: number,
  dpr: number
): {
  sprite: HTMLCanvasElement;
  spriteLeft: number;
  spriteTop: number;
  spriteWidth: number;
  spriteHeight: number;
  glyphPoints: Array<Array<{ x: number; y: number }>>;
} {
  const margin = Math.ceil(Math.max(8, fontSizePx * 0.14));
  const spriteLeft = Math.floor(wordLeft - margin);
  const spriteTop = Math.floor(wordTop - margin);
  const spriteWidth = Math.max(4, Math.ceil(wordWidth + margin * 2));
  const spriteHeight = Math.max(4, Math.ceil(wordHeight + margin * 2));

  const sprite = document.createElement("canvas");
  sprite.width = Math.max(1, Math.round(spriteWidth * dpr));
  sprite.height = Math.max(1, Math.round(spriteHeight * dpr));

  const ctx = sprite.getContext("2d", { willReadFrequently: true });
  const glyphPoints: Array<Array<{ x: number; y: number }>> = boxes.map(() => []);

  if (!ctx) {
    return { sprite, spriteLeft, spriteTop, spriteWidth, spriteHeight, glyphPoints };
  }

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.font = fontCss;
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "left";
  ctx.fillStyle = color;
  setContextLetterSpacing(ctx, letterSpacingPx);

  const measuredW = measureTextWidth(ctx, text, letterSpacingPx);
  const localDrawX = wordLeft - spriteLeft;
  const baselineY =
    wordTop - spriteTop + wordHeight * 0.5 + (ascent - descent) * 0.5;

  // Preserve exact DOM kerning width with micro-scale compensation if subpixel fonts differ slightly
  const fitScaleX =
    measuredW > 0 && wordWidth > 0
      ? clamp(wordWidth / measuredW, 0.96, 1.04)
      : 1;

  ctx.save();
  ctx.translate(localDrawX, baselineY);
  ctx.scale(fitScaleX, 1);
  fillTextSpacing(ctx, text, 0, 0, letterSpacingPx);
  ctx.restore();

  const img = ctx.getImageData(0, 0, sprite.width, sprite.height);
  const data = img.data;
  const imgW = sprite.width;
  const imgH = sprite.height;

  for (let yCss = spriteTop; yCss < spriteTop + spriteHeight; yCss += stepCss) {
    const py = Math.round((yCss - spriteTop) * dpr);
    if (py < 0 || py >= imgH) continue;
    const rowOffset = py * imgW;

    for (let xCss = spriteLeft; xCss < spriteLeft + spriteWidth; xCss += stepCss) {
      const px = Math.round((xCss - spriteLeft) * dpr);
      if (px < 0 || px >= imgW) continue;
      const alpha = data[(rowOffset + px) * 4 + 3];
      if (alpha < 115) continue;

      // Assign sampled pixel strictly to its owning glyph horizontal slice
      let owner = -1;
      for (let g = 0; g < boxes.length; g++) {
        if (xCss >= boxes[g].cutLeft && xCss <= boxes[g].cutRight) {
          owner = g;
          break;
        }
      }
      if (owner === -1 && boxes.length > 0) {
        owner = xCss < boxes[0].cx ? 0 : boxes.length - 1;
      }
      if (owner !== -1) {
        glyphPoints[owner].push({ x: xCss, y: yCss });
      }
    }
  }

  return { sprite, spriteLeft, spriteTop, spriteWidth, spriteHeight, glyphPoints };
}

function buildHeadlineScene(
  h1El: HTMLHeadingElement,
  staticTokenRefs: (HTMLSpanElement | null)[],
  staticWords: readonly ParticleStaticWordSpec[],
  rotatingSlotEl: HTMLSpanElement,
  rotatingWordSpanEl: HTMLSpanElement,
  rotatingVariantMeasureRefs: (HTMLSpanElement | null)[],
  rotatingWords: readonly string[],
  rotatingWordColor: string
): BuiltScene | null {
  const h1Rect = h1El.getBoundingClientRect();
  if (h1Rect.width <= 4 || h1Rect.height <= 4) return null;

  const cs = window.getComputedStyle(h1El);
  const fontSizePx = parseFloat(cs.fontSize) || 64;
  const fontWeight = cs.fontWeight || "400";
  const fontFamily = cs.fontFamily || "Evil Empire, sans-serif";
  const letterSpacingPx =
    cs.letterSpacing && cs.letterSpacing !== "normal"
      ? parseFloat(cs.letterSpacing) || 0
      : 0.03 * fontSizePx;
  const fontCss = `${fontWeight} ${fontSizePx}px ${fontFamily}`;

  const isMobileDensity = window.innerWidth < 768;
  const hwCores =
    typeof navigator !== "undefined" && typeof navigator.hardwareConcurrency === "number"
      ? navigator.hardwareConcurrency
      : 6;
  const deviceMem =
    typeof navigator !== "undefined" &&
    "deviceMemory" in navigator &&
    typeof (navigator as Navigator & { deviceMemory?: number }).deviceMemory === "number"
      ? (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 6
      : 6;
  const isLowEndMobile = isMobileDensity && (hwCores <= 4 || deviceMem <= 4);

  const padX = isMobileDensity
    ? clamp(Math.round(window.innerWidth * 0.08), 24, 56)
    : clamp(Math.round(window.innerWidth * 0.14), 90, 240);
  const padY = isMobileDensity
    ? clamp(Math.round(window.innerHeight * 0.08), 32, 72)
    : clamp(Math.round(window.innerHeight * 0.16), 96, 210);
  const width = Math.ceil(h1Rect.width + padX * 2);
  const height = Math.ceil(h1Rect.height + padY * 2);
  const dpr = isMobileDensity
    ? Math.min(window.devicePixelRatio || 1, isLowEndMobile ? 1.25 : 1.5)
    : Math.min(window.devicePixelRatio || 1, 2);

  // Calibrated particle density: adapt step size on mobile for smooth FPS while preserving desktop look
  const stepCss = isMobileDensity
    ? clamp(
        fontSizePx / (isLowEndMobile ? 13 : 16),
        isLowEndMobile ? 3.2 : 2.65,
        isLowEndMobile ? 4.4 : 3.8
      )
    : clamp(fontSizePx / 26, 1.38, 3.05);

  const probeCanvas = document.createElement("canvas");
  const probeCtx = probeCanvas.getContext("2d");
  if (!probeCtx) return null;
  probeCtx.font = fontCss;
  const metrics = probeCtx.measureText("Hg");
  const ascent = metrics.fontBoundingBoxAscent || fontSizePx * 0.88;
  const descent = metrics.fontBoundingBoxDescent || fontSizePx * 0.22;

  const builtStaticWords: BuiltWord[] = [];
  const staticPoints: Array<{ x: number; y: number; color: string; wordIdx: number }> = [];

  for (let w = 0; w < staticWords.length; w++) {
    const spec = staticWords[w];
    const span = staticTokenRefs[w];
    if (!span) continue;

    const rect = span.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) continue;

    const boxes = measureDomCharBoxes(
      span,
      rect.left,
      rect.top,
      h1Rect.left,
      h1Rect.top,
      padX,
      padY
    );

    const { sprite, spriteLeft, spriteTop, spriteWidth, spriteHeight, glyphPoints } =
      buildWordSpriteAndSamples(
        spec.text,
        spec.color,
        rect.left - h1Rect.left + padX,
        rect.top - h1Rect.top + padY,
        rect.width,
        rect.height,
        boxes,
        fontCss,
        fontSizePx,
        letterSpacingPx,
        ascent,
        descent,
        stepCss,
        dpr
      );

    const wordStart = staticPoints.length;
    const glyphs: BuiltGlyph[] = [];

    for (let g = 0; g < boxes.length; g++) {
      const gStart = staticPoints.length;
      const pts = glyphPoints[g];
      for (let p = 0; p < pts.length; p++) {
        staticPoints.push({
          x: pts[p].x,
          y: pts[p].y,
          color: spec.color,
          wordIdx: w,
        });
      }
      glyphs.push({
        box: boxes[g],
        pStart: gStart,
        pEnd: staticPoints.length,
        hovered: false,
        broken: false,
        returning: false,
        returnElapsed: 0,
        solidOpacity: 1,
      });
    }

    builtStaticWords.push({
      id: spec.id,
      isRotating: false,
      color: spec.color,
      spanEl: span,
      sprite,
      spriteLeft,
      spriteTop,
      spriteWidth,
      spriteHeight,
      glyphs,
      pStart: wordStart,
      pEnd: staticPoints.length,
      hasBroken: false,
      commitClearFrames: 0,
    });
  }

  // Sample all 4 rotating words cleanly at exact stableSlot position using the rotating span's own font
  const rotCs = window.getComputedStyle(rotatingWordSpanEl);
  const rotFontStyle = rotCs.fontStyle && rotCs.fontStyle !== "normal" ? `${rotCs.fontStyle} ` : "";
  const rotFontSizePx = parseFloat(rotCs.fontSize) || fontSizePx;
  const rotFontWeight = rotCs.fontWeight || fontWeight;
  const rotFontFamily = rotCs.fontFamily || fontFamily;
  const rotLetterSpacingPx =
    rotCs.letterSpacing && rotCs.letterSpacing !== "normal"
      ? parseFloat(rotCs.letterSpacing) || 0
      : 0;
  const rotFontCss = `${rotFontStyle}${rotFontWeight} ${rotFontSizePx}px ${rotFontFamily}`;
  probeCtx.font = rotFontCss;
  const rotMetrics = probeCtx.measureText("Hg");
  const rotAscent =
    rotMetrics.fontBoundingBoxAscent ||
    rotMetrics.actualBoundingBoxAscent ||
    rotFontSizePx * 0.8;
  const rotDescent =
    rotMetrics.fontBoundingBoxDescent ||
    rotMetrics.actualBoundingBoxDescent ||
    rotFontSizePx * 0.2;

  const slotRect = rotatingSlotEl.getBoundingClientRect();
  const slotLocalTop = slotRect.top - h1Rect.top + padY;

  const rotatingVariants: BuiltWordVariant[] = [];
  let wordParticleBudget = 0;

  for (let i = 0; i < rotatingWords.length; i++) {
    const word = rotatingWords[i];
    const measureEl = rotatingVariantMeasureRefs[i];
    const measureRect = measureEl
      ? measureEl.getBoundingClientRect()
      : slotRect;

    const wordW = measureEl ? measureRect.width : slotRect.width;
    const wordH = measureEl ? measureRect.height : slotRect.height;

    // Match exact flex alignment of rotatingSlotEl (centered on mobile, left-aligned on md+)
    const variantAnchorLeftViewport = isMobileDensity
      ? slotRect.left + Math.max(0, (slotRect.width - wordW) * 0.5)
      : slotRect.left;
    const variantLocalLeft = variantAnchorLeftViewport - h1Rect.left + padX;

    const boxes = measureEl
      ? measureDomCharBoxes(
          measureEl,
          variantAnchorLeftViewport,
          slotRect.top,
          h1Rect.left,
          h1Rect.top,
          padX,
          padY
        )
      : [];

    const { sprite, spriteLeft, spriteTop, spriteWidth, spriteHeight, glyphPoints } =
      buildWordSpriteAndSamples(
        word,
        rotatingWordColor,
        variantLocalLeft,
        slotLocalTop,
        wordW,
        wordH,
        boxes,
        rotFontCss,
        rotFontSizePx,
        rotLetterSpacingPx,
        rotAscent,
        rotDescent,
        stepCss,
        dpr
      );

    let variantCount = 0;
    const glyphSamples: VariantGlyphSample[] = [];
    for (let g = 0; g < boxes.length; g++) {
      variantCount += glyphPoints[g].length;
      glyphSamples.push({
        box: boxes[g],
        points: glyphPoints[g],
      });
    }

    if (variantCount > wordParticleBudget) wordParticleBudget = variantCount;
    rotatingVariants.push({
      word,
      sprite,
      spriteLeft,
      spriteTop,
      spriteWidth,
      spriteHeight,
      glyphSamples,
      totalPoints: variantCount,
    });
  }

  const initialVariant = rotatingVariants[0];
  const initialGlyphs: BuiltGlyph[] = [];
  let cursor = 0;
  if (initialVariant) {
    for (let g = 0; g < initialVariant.glyphSamples.length; g++) {
      const len = initialVariant.glyphSamples[g].points.length;
      initialGlyphs.push({
        box: initialVariant.glyphSamples[g].box,
        pStart: staticPoints.length + cursor,
        pEnd: staticPoints.length + cursor + len,
        hovered: false,
        broken: false,
        returning: false,
        returnElapsed: 0,
        solidOpacity: 1,
      });
      cursor += len;
    }
  }

  const rotatingSlotWord: BuiltWord = {
    id: "rotating-word",
    isRotating: true,
    color: rotatingWordColor,
    spanEl: rotatingWordSpanEl,
    sprite: initialVariant?.sprite ?? document.createElement("canvas"),
    spriteLeft: initialVariant?.spriteLeft ?? slotRect.left - h1Rect.left + padX,
    spriteTop: initialVariant?.spriteTop ?? slotLocalTop,
    spriteWidth: initialVariant?.spriteWidth ?? 1,
    spriteHeight: initialVariant?.spriteHeight ?? 1,
    glyphs: initialGlyphs,
    pStart: staticPoints.length,
    pEnd: staticPoints.length + wordParticleBudget,
    hasBroken: false,
    commitClearFrames: 0,
  };

  return {
    width,
    height,
    padX,
    padY,
    dpr,
    fontSizePx,
    stepCss,
    staticWords: builtStaticWords,
    rotatingVariants,
    rotatingSlotWord,
    staticPoints,
    wordParticleBudget,
  };
}

export const HeroParticleCanvas: React.FC<HeroParticleCanvasProps> = ({
  active,
  heroReady,
  allowCursorRepel,
  allowShakeScatter,
  sectionRef,
  headlineRef,
  staticTokenRefs,
  staticWords,
  rotatingSlotRef,
  rotatingWordSpanRef,
  rotatingVariantMeasureRefs,
  rotatingWords,
  rotatingWordColor,
  onRotatingWordChange,
  onBeforeSample,
  onAssemblyComplete,
}) => {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  const allowCursorRef = React.useRef(allowCursorRepel);
  const allowShakeRef = React.useRef(allowShakeScatter);
  const heroReadyRef = React.useRef(heroReady);
  const hasCompletedIntroRef = React.useRef(false);
  const onWordChangeRef = React.useRef(onRotatingWordChange);
  const onBeforeSampleRef = React.useRef(onBeforeSample);
  const onAssemblyCompleteRef = React.useRef(onAssemblyComplete);
  const startIntroRef = React.useRef<(() => void) | null>(null);
  const startRotateCycleRef = React.useRef<(() => void) | null>(null);
  const shakeImpulseHandlerRef = React.useRef<
    ((ax: number, ay: number, normalizedIntensity: number, still: boolean) => void) | null
  >(null);

  React.useEffect(() => {
    allowCursorRef.current = allowCursorRepel;
    allowShakeRef.current = allowShakeScatter;
    onWordChangeRef.current = onRotatingWordChange;
    onBeforeSampleRef.current = onBeforeSample;
    onAssemblyCompleteRef.current = onAssemblyComplete;
  }, [
    allowCursorRepel,
    allowShakeScatter,
    onRotatingWordChange,
    onBeforeSample,
    onAssemblyComplete,
  ]);

  React.useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    const h1El = headlineRef.current;
    const sectionEl = sectionRef.current;
    const slotEl = rotatingSlotRef.current;
    const rotWordSpanEl = rotatingWordSpanRef.current;
    if (!canvas || !h1El || !sectionEl || !slotEl || !rotWordSpanEl) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let disposed = false;
    let rafId: number | null = null;
    let lastTickMs = 0;
    let isInViewport = true;
    let currentWordIdx = 0;
    let wordHoldTimer: ReturnType<typeof setTimeout> | null = null;
    let resizeDebounceTimer: ReturnType<typeof setTimeout> | null = null;

    let scene: BuiltScene | null = null;
    let words: BuiltWord[] = [];
    let totalCount = 0;

    // Flat typed particle physics arrays
    let posX = new Float32Array(0);
    let posY = new Float32Array(0);
    let velX = new Float32Array(0);
    let velY = new Float32Array(0);
    let targetX = new Float32Array(0);
    let targetY = new Float32Array(0);
    let pAlpha = new Float32Array(0);
    let pTargetAlpha = new Float32Array(0);
    let pBaseSize = new Float32Array(0);
    let pColor: string[] = [];
    let pMorphStartX = new Float32Array(0);
    let pMorphStartY = new Float32Array(0);
    let pMorphOutDx = new Float32Array(0);
    let pMorphOutDy = new Float32Array(0);

    // Precomputed per-particle jitter/variation (avoids hashing inside 60 FPS hot loops)
    let pRadiusFactor = new Float32Array(0);
    let pReturnK = new Float32Array(0);
    let pReturnCurl = new Float32Array(0);

    // Cinematic entrance assembly arrays (scattered -> spiral converge -> crisp typography lock)
    let pIntroStartX = new Float32Array(0);
    let pIntroStartY = new Float32Array(0);
    let pIntroDelay = new Float32Array(0);
    let pIntroCurl = new Float32Array(0);
    let introPhase: "waiting" | "assembling" | "done" = hasCompletedIntroRef.current
      ? "done"
      : "waiting";
    let introElapsed = 0;
    const INTRO_FLIGHT_DURATION = 1.18;
    const INTRO_MAX_STAGGER = 0.38;
    const INTRO_TOTAL_DURATION = INTRO_FLIGHT_DURATION + INTRO_MAX_STAGGER;

    // Unified rotating word transition state (single dt loop, zero GSAP race)
    let wordMorphState: "idle" | "out" | "in" = "idle";
    let wordMorphElapsed = 0;
    const MORPH_OUT_DURATION = 0.48;
    const MORPH_IN_DURATION = 0.72;

    // Mobile full-headline shake physics state
    let shakePhase: "idle" | "scattering" | "returning" = "idle";
    let shakeStartedMs = 0;
    let lastHighMotionMs = 0;
    let targetShakeIntensity = 0;
    let smoothedShakeIntensity = 0;

    // Pointer tracking with segment swipe interpolation
    let pointerActive = false;
    let hasPrevPointer = false;
    let prevPointerX = -9999;
    let prevPointerY = -9999;
    let currPointerX = -9999;
    let currPointerY = -9999;
    let pointerVelX = 0;
    let pointerVelY = 0;

    const clearDomWordMask = (w: BuiltWord) => {
      if (w.spanEl && w.spanEl.style.visibility === "hidden") {
        w.spanEl.style.visibility = "";
      }
      if (w.spanEl && w.spanEl.style.color === "transparent") {
        w.spanEl.style.color = "";
      }
    };

    const setDomWordMasked = (w: BuiltWord, masked: boolean) => {
      if (!w.spanEl) return;
      const desired = masked ? "hidden" : "";
      if (w.spanEl.style.visibility !== desired) {
        w.spanEl.style.visibility = desired;
      }
      if (w.spanEl.style.color === "transparent") {
        w.spanEl.style.color = "";
      }
    };

    const restoreAllDomColors = () => {
      for (let i = 0; i < words.length; i++) {
        clearDomWordMask(words[i]);
      }
    };

    const assignVariantTargets = (variantIdx: number, resetToSettled: boolean) => {
      if (!scene) return;
      const variant = scene.rotatingVariants[variantIdx];
      const rotWord = scene.rotatingSlotWord;
      if (!variant) return;

      rotWord.sprite = variant.sprite;
      rotWord.spriteLeft = variant.spriteLeft;
      rotWord.spriteTop = variant.spriteTop;
      rotWord.spriteWidth = variant.spriteWidth;
      rotWord.spriteHeight = variant.spriteHeight;

      const rotStart = scene.staticPoints.length;
      const budget = scene.wordParticleBudget;
      const newGlyphs: BuiltGlyph[] = [];
      const flatNewTargets: Array<{ x: number; y: number }> = [];

      let cursor = 0;
      for (let g = 0; g < variant.glyphSamples.length; g++) {
        const sample = variant.glyphSamples[g];
        const gStart = rotStart + cursor;
        for (let p = 0; p < sample.points.length; p++) {
          flatNewTargets.push(sample.points[p]);
          cursor++;
        }
        newGlyphs.push({
          box: sample.box,
          pStart: gStart,
          pEnd: rotStart + cursor,
          hovered: false,
          broken: !resetToSettled,
          returning: !resetToSettled,
          returnElapsed: 0,
          solidOpacity: resetToSettled ? 1 : 0,
        });
      }

      rotWord.glyphs = newGlyphs;
      const activeTotal = flatNewTargets.length;

      for (let k = 0; k < budget; k++) {
        const idx = rotStart + k;
        const pt =
          activeTotal > 0
            ? flatNewTargets[k < activeTotal ? k : k % activeTotal]
            : { x: variant.spriteLeft, y: variant.spriteTop };

        targetX[idx] = pt.x;
        targetY[idx] = pt.y;
        pTargetAlpha[idx] = k < activeTotal ? 1 : 0;
        pColor[idx] = rotatingWordColor;

        if (resetToSettled) {
          posX[idx] = pt.x;
          posY[idx] = pt.y;
          velX[idx] = 0;
          velY[idx] = 0;
          pAlpha[idx] = 0;
        }
      }
    };

    const applyBuiltScene = (built: BuiltScene) => {
      restoreAllDomColors();
      scene = built;
      words = [...built.staticWords, built.rotatingSlotWord];
      totalCount = built.staticPoints.length + built.wordParticleBudget;

      canvas.style.left = `${-built.padX}px`;
      canvas.style.top = `${-built.padY}px`;
      canvas.style.width = `${built.width}px`;
      canvas.style.height = `${built.height}px`;
      canvas.width = Math.max(1, Math.round(built.width * built.dpr));
      canvas.height = Math.max(1, Math.round(built.height * built.dpr));

      posX = new Float32Array(totalCount);
      posY = new Float32Array(totalCount);
      velX = new Float32Array(totalCount);
      velY = new Float32Array(totalCount);
      targetX = new Float32Array(totalCount);
      targetY = new Float32Array(totalCount);
      pAlpha = new Float32Array(totalCount);
      pTargetAlpha = new Float32Array(totalCount);
      pBaseSize = new Float32Array(totalCount);
      pColor = new Array(totalCount);
      pRadiusFactor = new Float32Array(totalCount);
      pReturnK = new Float32Array(totalCount);
      pReturnCurl = new Float32Array(totalCount);

      for (let i = 0; i < totalCount; i++) {
        pRadiusFactor[i] = 0.68 + hash01(i * 17 + 9) * 0.56;
        pReturnK[i] = 0.072 * (0.88 + hash01(i * 7 + 1) * 0.32);
        pReturnCurl[i] = (hash01(i * 5 + 2) - 0.5) * 0.016;
      }

      pMorphStartX = new Float32Array(built.wordParticleBudget);
      pMorphStartY = new Float32Array(built.wordParticleBudget);
      pMorphOutDx = new Float32Array(built.wordParticleBudget);
      pMorphOutDy = new Float32Array(built.wordParticleBudget);

      pIntroStartX = new Float32Array(totalCount);
      pIntroStartY = new Float32Array(totalCount);
      pIntroDelay = new Float32Array(totalCount);
      pIntroCurl = new Float32Array(totalCount);

      for (let i = 0; i < built.staticPoints.length; i++) {
        const pt = built.staticPoints[i];
        posX[i] = pt.x;
        posY[i] = pt.y;
        targetX[i] = pt.x;
        targetY[i] = pt.y;
        pAlpha[i] = 0;
        pTargetAlpha[i] = 1;
        pColor[i] = pt.color;
        const sizeRand = hash01(i * 13 + 7);
        pBaseSize[i] = built.stepCss * (0.62 + sizeRand * 0.72);
      }

      for (let w = 0; w < built.wordParticleBudget; w++) {
        const idx = built.staticPoints.length + w;
        const sizeRand = hash01(idx * 17 + 3);
        pBaseSize[idx] = built.stepCss * (0.62 + sizeRand * 0.72);
        pColor[idx] = rotatingWordColor;
      }

      wordMorphState = "idle";
      assignVariantTargets(currentWordIdx, true);

      if (!hasCompletedIntroRef.current) {
        const cx = built.width * 0.5;
        const cy = built.height * 0.5;
        const baseScatter = clamp(built.fontSizePx * 1.18, 72, 235);
        const maxCurl = clamp(built.fontSizePx * 0.52, 22, 64);

        for (let i = 0; i < totalCount; i++) {
          if (pTargetAlpha[i] <= 0) {
            pIntroStartX[i] = targetX[i];
            pIntroStartY[i] = targetY[i];
            pIntroDelay[i] = 0;
            pIntroCurl[i] = 0;
            continue;
          }
          const rx = targetX[i] - cx;
          const ry = targetY[i] - cy;
          const angle = Math.atan2(ry, rx) + (hash01(i * 19 + 11) - 0.5) * 1.5;
          const dist = baseScatter * (0.42 + hash01(i * 23 + 5) * 0.94);
          pIntroStartX[i] = targetX[i] + Math.cos(angle) * dist;
          pIntroStartY[i] = targetY[i] + Math.sin(angle) * dist * 0.76;

          const yNorm = clamp(targetY[i] / Math.max(1, built.height), 0, 1);
          const xNorm = clamp(targetX[i] / Math.max(1, built.width), 0, 1);
          pIntroDelay[i] = clamp(
            yNorm * 0.22 + xNorm * 0.1 + hash01(i * 29 + 3) * 0.06,
            0,
            INTRO_MAX_STAGGER
          );
          pIntroCurl[i] = (hash01(i * 31 + 17) - 0.5) * maxCurl;

          posX[i] = pIntroStartX[i];
          posY[i] = pIntroStartY[i];
          pAlpha[i] = 0.24 + hash01(i * 37 + 9) * 0.5;
        }

        for (let wIdx = 0; wIdx < words.length; wIdx++) {
          setDomWordMasked(words[wIdx], true);
        }
        introPhase = "waiting";
        introElapsed = 0;
      }

      ctx.setTransform(built.dpr, 0, 0, built.dpr, 0, 0);
      ctx.clearRect(0, 0, built.width, built.height);

      // Paint initial scattered cloud cleanly while waiting for preloader handoff
      if (introPhase === "waiting" && !hasCompletedIntroRef.current) {
        for (let wIdx = 0; wIdx < words.length; wIdx++) {
          const word = words[wIdx];
          ctx.fillStyle = word.color;
          for (let i = word.pStart; i < word.pEnd; i++) {
            const alpha = pAlpha[i];
            if (pTargetAlpha[i] <= 0 || alpha <= 0.02) continue;
            const r = pBaseSize[i] * 0.56;
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.arc(posX[i], posY[i], r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;
      }
    };

    const wakeLoop = () => {
      if (disposed || !scene || !isInViewport || document.hidden) return;
      if (rafId === null) {
        lastTickMs = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    /** Trigger physical wide disintegration impulse on a touched glyph */
    const shatterGlyph = (glyph: BuiltGlyph, wordColor: string) => {
      if (!scene) return;
      const spreadScale = clamp(scene.fontSizePx * 0.14, 7.5, 16);
      const cx = glyph.box.cx;
      const cy = glyph.box.cy;
      const fromCursorX = cx - currPointerX;
      const fromCursorY = cy - currPointerY;
      const curDist = Math.hypot(fromCursorX, fromCursorY) || 1;
      const pushDirX = fromCursorX / curDist;
      const pushDirY = fromCursorY / curDist;

      const wasIdle = !glyph.broken;
      glyph.broken = true;
      glyph.returning = false;
      glyph.returnElapsed = 0;
      glyph.solidOpacity = 0;

      for (let i = glyph.pStart; i < glyph.pEnd; i++) {
        if (wasIdle) {
          posX[i] = targetX[i];
          posY[i] = targetY[i];
        }
        pAlpha[i] = 1;
        pColor[i] = wordColor;

        const r1 = hash01(i * 19 + Math.round(currPointerX));
        const r2 = hash01(i * 23 + Math.round(currPointerY));
        const r3 = hash01(i * 29 + 5);

        const gDx = targetX[i] - cx;
        const gDy = targetY[i] - cy;
        const gLen = Math.hypot(gDx, gDy) || 1;

        // Blend radial glyph explosion + cursor away push + wide angle perturbation
        const baseAngle = Math.atan2(
          pushDirY * 0.55 + (gDy / gLen) * 0.45,
          pushDirX * 0.55 + (gDx / gLen) * 0.45
        );
        const angle = baseAngle + (r1 - 0.5) * 2.15;
        const impulseMag = spreadScale * (0.48 + r2 * 1.35);

        const wakeScale = 0.25 + r3 * 0.38;
        velX[i] += Math.cos(angle) * impulseMag + pointerVelX * wakeScale;
        velY[i] += Math.sin(angle) * impulseMag + pointerVelY * wakeScale;
      }
    };

    /** Scatter all 3 headline lines proportionally to normalized shake intensity [0.12..1.0] */
    const triggerHeadlineShakeScatter = (
      ax: number,
      ay: number,
      intensity: number
    ) => {
      if (!scene || !allowShakeRef.current) return;

      const clampedIntensity = clamp(intensity, 0.12, 1.0);
      const isAlreadyScattering = shakePhase === "scattering";

      // Smoothly ramp intensity when escalating mid-shake rather than jumping abruptly
      targetShakeIntensity = isAlreadyScattering
        ? Math.max(targetShakeIntensity, clampedIntensity)
        : clampedIntensity;
      if (!isAlreadyScattering) {
        smoothedShakeIntensity = clamp(clampedIntensity * 0.78, 0.1, 0.9);
      }

      const hCx = scene.width * 0.5;
      const hCy = scene.height * 0.5;

      // Perceptual intensity mapping: slight (~0.14) -> subtle puff, moderate (~0.4) -> medium scatter, strong (0.8+) -> wide burst
      const intensityCurve = Math.pow(clampedIntensity, 1.05);
      const minScale = clamp(Math.max(scene.width, scene.height) * 0.0065, 2.0, 4.2);
      const maxScale = clamp(Math.max(scene.width, scene.height) * 0.044, 13.5, 23.0);
      const speedRange = minScale + (maxScale - minScale) * intensityCurve;

      const biasLen = Math.hypot(ax, ay) || 1;
      const biasStrength = 0.22 + 2.9 * intensityCurve;
      const biasX = (ax / biasLen) * biasStrength;
      const biasY = (ay / biasLen) * biasStrength;

      const wasMidMorph = wordMorphState !== "idle";
      if (wasMidMorph) {
        wordMorphState = "idle";
        wordMorphElapsed = 0;
        if (wordHoldTimer) clearTimeout(wordHoldTimer);
      }

      shakePhase = "scattering";
      const now = performance.now();
      if (!isAlreadyScattering) {
        shakeStartedMs = now;
      }
      lastHighMotionMs = now;

      for (let wIdx = 0; wIdx < words.length; wIdx++) {
        const word = words[wIdx];
        word.hasBroken = true;
        word.commitClearFrames = 0;
        setDomWordMasked(word, true);

        for (let gIdx = 0; gIdx < word.glyphs.length; gIdx++) {
          const gl = word.glyphs[gIdx];
          const wasIdle = !gl.broken && !wasMidMorph;
          gl.broken = true;
          gl.hovered = false;
          gl.returning = false;
          gl.returnElapsed = 0;
          gl.solidOpacity = 0;

          for (let i = gl.pStart; i < gl.pEnd; i++) {
            if (wasIdle) {
              posX[i] = targetX[i];
              posY[i] = targetY[i];
            }
            pAlpha[i] = pTargetAlpha[i] > 0 ? 1 : 0;
            if (pAlpha[i] <= 0) continue;

            const r1 = hash01(i * 31 + Math.round(now));
            const r2 = hash01(i * 37 + Math.round(clampedIntensity * 100));
            const r3 = hash01(i * 43 + 11);

            const dxCenter = targetX[i] - hCx;
            const dyCenter = targetY[i] - hCy;
            const centerLen = Math.hypot(dxCenter, dyCenter) || 1;

            const spreadAngle =
              Math.atan2(dyCenter / centerLen, dxCenter / centerLen) +
              (r1 - 0.5) * (2.2 + clampedIntensity * 1.8);
            const speed = speedRange * (0.4 + r2 * 1.2);

            // Blend smoothly on repeated shakes instead of velocity resets
            const carry = isAlreadyScattering ? 0.65 : 0.25;
            const impulseFactor = isAlreadyScattering ? 0.72 : 1.0;

            velX[i] = clamp(
              velX[i] * carry +
                (Math.cos(spreadAngle) * speed + biasX * (0.45 + r3)) *
                  impulseFactor,
              -25,
              25
            );
            velY[i] = clamp(
              velY[i] * carry +
                (Math.sin(spreadAngle) * speed + biasY * (0.45 + r3)) *
                  impulseFactor,
              -23,
              23
            );
          }
        }
      }

      if (wasMidMorph) {
        scheduleWordHoldTimer();
      }
      wakeLoop();
    };

    const scheduleWordHoldTimer = () => {
      if (wordHoldTimer) clearTimeout(wordHoldTimer);
      if (disposed || !scene || rotatingWords.length < 2) return;

      wordHoldTimer = setTimeout(() => {
        if (disposed || !scene || !heroReadyRef.current) return;
        if (!isInViewport || document.hidden) {
          scheduleWordHoldTimer();
          return;
        }

        const rotWord = scene.rotatingSlotWord;
        const rotStart = scene.staticPoints.length;
        const budget = scene.wordParticleBudget;

        // If mobile shake scatter is active, update rotating targets seamlessly without stopping scatter
        if (shakePhase === "scattering") {
          const nextIdx = (currentWordIdx + 1) % rotatingWords.length;
          currentWordIdx = nextIdx;
          onWordChangeRef.current(rotatingWords[nextIdx]);
          assignVariantTargets(nextIdx, false);
          for (let g = 0; g < rotWord.glyphs.length; g++) {
            rotWord.glyphs[g].broken = true;
            rotWord.glyphs[g].returning = false;
            rotWord.glyphs[g].solidOpacity = 0;
          }
          rotWord.hasBroken = true;
          setDomWordMasked(rotWord, true);
          scheduleWordHoldTimer();
          return;
        }

        setDomWordMasked(rotWord, true);
        rotWord.hasBroken = true;

        for (let g = 0; g < rotWord.glyphs.length; g++) {
          const gl = rotWord.glyphs[g];
          if (!gl.broken) {
            for (let i = gl.pStart; i < gl.pEnd; i++) {
              posX[i] = targetX[i];
              posY[i] = targetY[i];
              velX[i] = 0;
              velY[i] = 0;
              pAlpha[i] = 1;
            }
          }
          gl.broken = true;
          gl.hovered = false;
          gl.returning = false;
          gl.solidOpacity = 0;
        }

        for (let w = 0; w < budget; w++) {
          const idx = rotStart + w;
          pMorphStartX[w] = posX[idx];
          pMorphStartY[w] = posY[idx];
          const r1 = hash01(idx * 37 + currentWordIdx * 13 + 1);
          const r2 = hash01(idx * 41 + currentWordIdx * 17 + 2);
          const angle = r1 * Math.PI * 2;
          const dist = (18 + r2 * 38) * clamp(scene.fontSizePx / 90, 0.7, 1.25);
          pMorphOutDx[w] = Math.cos(angle) * dist;
          pMorphOutDy[w] = Math.sin(angle) * dist * 0.75 - 10;
        }

        wordMorphState = "out";
        wordMorphElapsed = 0;
        wakeLoop();
      }, 3000);
    };

    const tick = (nowMs: number) => {
      rafId = null;
      if (disposed || !scene) return;

      const dt = Math.min(0.033, Math.max(0.004, (nowMs - lastTickMs) / 1000));
      lastTickMs = nowMs;
      const dt60 = dt * 60;
      const springDamping = Math.pow(0.76, dt60);
      const letterPad = clamp(scene.fontSizePx * 0.14, 8, 16);
      const keepAwayRadius = clamp(scene.fontSizePx * 0.9, 64, 118);
      const keepAwaySq = keepAwayRadius * keepAwayRadius;

      let anyActiveAnimation = false;

      // 0. Cinematic entrance assembly (scattered -> orbital converge -> crisp lock)
      if (introPhase === "assembling") {
        introElapsed += dt;
        anyActiveAnimation = true;

        for (let i = 0; i < totalCount; i++) {
          if (pTargetAlpha[i] <= 0) {
            pAlpha[i] = 0;
            continue;
          }
          const t = clamp(
            (introElapsed - pIntroDelay[i]) / INTRO_FLIGHT_DURATION,
            0,
            1
          );
          const e = 1 - Math.pow(1 - t, 4);
          const sx = pIntroStartX[i];
          const sy = pIntroStartY[i];
          const dx = targetX[i] - sx;
          const dy = targetY[i] - sy;
          const len = Math.sqrt(dx * dx + dy * dy);
          const px = len > 0.001 ? -dy / len : 0;
          const py = len > 0.001 ? dx / len : 0;
          const arc = Math.sin(t * Math.PI) * (1 - t) * pIntroCurl[i];

          posX[i] = sx + dx * e + px * arc;
          posY[i] = sy + dy * e + py * arc;
          pAlpha[i] = clamp(0.24 + e * 0.76, 0, 1);
        }

        ctx.setTransform(scene.dpr, 0, 0, scene.dpr, 0, 0);
        ctx.clearRect(0, 0, scene.width, scene.height);

        for (let wIdx = 0; wIdx < words.length; wIdx++) {
          const word = words[wIdx];
          setDomWordMasked(word, true);
          ctx.fillStyle = word.color;
          ctx.beginPath();
          let hasOpaque = false;
          for (let i = word.pStart; i < word.pEnd; i++) {
            if (pTargetAlpha[i] <= 0 || pAlpha[i] < 0.92) continue;
            const r = pBaseSize[i] * 0.56;
            ctx.moveTo(posX[i] + r, posY[i]);
            ctx.arc(posX[i], posY[i], r, 0, Math.PI * 2);
            hasOpaque = true;
          }
          if (hasOpaque) {
            ctx.globalAlpha = 1;
            ctx.fill();
          }
          for (let i = word.pStart; i < word.pEnd; i++) {
            const alpha = pAlpha[i];
            if (pTargetAlpha[i] <= 0 || alpha <= 0.02 || alpha >= 0.92) continue;
            const r = pBaseSize[i] * 0.56;
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.arc(posX[i], posY[i], r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;

        if (introElapsed >= INTRO_TOTAL_DURATION) {
          introPhase = "done";
          hasCompletedIntroRef.current = true;
          for (let i = 0; i < totalCount; i++) {
            posX[i] = targetX[i];
            posY[i] = targetY[i];
            velX[i] = 0;
            velY[i] = 0;
            pAlpha[i] = 0;
          }
          for (let wIdx = 0; wIdx < words.length; wIdx++) {
            setDomWordMasked(words[wIdx], false);
            words[wIdx].commitClearFrames = 0;
          }
          onAssemblyCompleteRef.current?.();
          scheduleWordHoldTimer();
        }

        if (anyActiveAnimation && isInViewport && !document.hidden) {
          rafId = window.requestAnimationFrame(tick);
        }
        return;
      }

      if (introPhase === "waiting") {
        return;
      }

      // Transition from mobile shake scatter -> smooth reconstruction once phone rests still
      if (shakePhase === "scattering") {
        // Smoothly interpolate shake intensity envelope to avoid jarring jumps
        smoothedShakeIntensity +=
          (targetShakeIntensity - smoothedShakeIntensity) * Math.min(1, dt * 10);

        const stillNow =
          !allowShakeRef.current ||
          nowMs - lastHighMotionMs >= HERO_SHAKE_CONFIG.stillHoldMs ||
          nowMs - shakeStartedMs >= HERO_SHAKE_CONFIG.maxScatterDurationMs;

        if (stillNow) {
          shakePhase = "returning";
          for (let wIdx = 0; wIdx < words.length; wIdx++) {
            for (let gIdx = 0; gIdx < words[wIdx].glyphs.length; gIdx++) {
              const gl = words[wIdx].glyphs[gIdx];
              if (gl.broken) {
                gl.hovered = false;
                gl.returning = true;
                gl.returnElapsed = 0;
              }
            }
          }
        }
      }

      // 1. Update cursor hits across words & per-letter states
      const cursorInteractive =
        allowCursorRef.current && pointerActive && shakePhase === "idle";
      for (let wIdx = 0; wIdx < words.length; wIdx++) {
        const word = words[wIdx];
        // During rotating word morph or active shake scattering, preserve physics freely
        const skipHoverCheck =
          (word.isRotating && wordMorphState !== "idle") ||
          shakePhase === "scattering";

        let wordHasAnyBroken = false;

        for (let gIdx = 0; gIdx < word.glyphs.length; gIdx++) {
          const glyph = word.glyphs[gIdx];
          if (!skipHoverCheck && shakePhase === "idle") {
            const segAx = hasPrevPointer ? prevPointerX : currPointerX;
            const segAy = hasPrevPointer ? prevPointerY : currPointerY;

            const isHit =
              cursorInteractive &&
              segmentIntersectsPaddedRect(
                segAx,
                segAy,
                currPointerX,
                currPointerY,
                glyph.box.left,
                glyph.box.top,
                glyph.box.right,
                glyph.box.bottom,
                letterPad
              );

            if (isHit) {
              glyph.hovered = true;
              if (!glyph.broken || glyph.returning) {
                shatterGlyph(glyph, word.color);
              }
            } else {
              if (glyph.hovered) {
                glyph.hovered = false;
                glyph.returning = true;
                glyph.returnElapsed = 0;
              } else if (glyph.broken && !glyph.returning) {
                glyph.returning = true;
                glyph.returnElapsed = 0;
              }
            }
          }

          if (!glyph.broken) continue;
          if (word.isRotating && wordMorphState !== "idle") {
            wordHasAnyBroken = true;
            continue;
          }

          wordHasAnyBroken = true;
          anyActiveAnimation = true;

          // Step particle physics for this disintegrated glyph
          let maxDistSq = 0;
          let maxSpeedSq = 0;

          if (shakePhase === "scattering") {
            // Intensity-governed dispersion envelope with smooth momentum & air deceleration
            const dragCoeff = 0.875 + smoothedShakeIntensity * 0.05;
            const airDrag = Math.pow(dragCoeff, dt60);
            const swirlAmp = (0.02 + smoothedShakeIntensity * 0.06) * dt60;
            const baseRadiusLimit = clamp(
              scene.fontSizePx * (0.62 + smoothedShakeIntensity * 4.25),
              20,
              Math.max(scene.width, scene.height) * 0.44
            );
            const minX = 12;
            const maxX = scene.width - 12;
            const minY = 12;
            const maxY = scene.height - 12;

            for (let i = glyph.pStart; i < glyph.pEnd; i++) {
              if (pTargetAlpha[i] <= 0) {
                pAlpha[i] = 0;
                continue;
              }
              const driftX = Math.sin(nowMs * 0.004 + i * 0.37) * swirlAmp;
              const driftY = Math.cos(nowMs * 0.0036 + i * 0.29) * swirlAmp;

              let vx = (velX[i] + driftX) * airDrag;
              let vy = (velY[i] + driftY) * airDrag;

              let nextX = posX[i] + vx * dt60;
              let nextY = posY[i] + vy * dt60;

              // Gently tether particle excursion cleanly within its intensity-scaled envelope
              const pRadiusLimit = baseRadiusLimit * pRadiusFactor[i];
              const dispX = nextX - targetX[i];
              const dispY = nextY - targetY[i];
              const dispDist = Math.hypot(dispX, dispY);
              if (dispDist > pRadiusLimit && dispDist > 0.01) {
                const excess = dispDist - pRadiusLimit;
                const pullBack = Math.min(excess, excess * 0.25 * dt60);
                const nx = dispX / dispDist;
                const ny = dispY / dispDist;
                nextX -= nx * pullBack;
                nextY -= ny * pullBack;
                vx *= 0.72;
                vy *= 0.72;
              }

              if (nextX < minX) {
                nextX = minX;
                vx = Math.abs(vx) * 0.35;
              } else if (nextX > maxX) {
                nextX = maxX;
                vx = -Math.abs(vx) * 0.35;
              }
              if (nextY < minY) {
                nextY = minY;
                vy = Math.abs(vy) * 0.35;
              } else if (nextY > maxY) {
                nextY = maxY;
                vy = -Math.abs(vy) * 0.35;
              }

              velX[i] = vx;
              velY[i] = vy;
              posX[i] = nextX;
              posY[i] = nextY;
              pAlpha[i] = 1;
            }
          } else if (glyph.hovered) {
            // Keep glyph fragmented & gently floating around cursor
            const floatRadius = clamp(scene.fontSizePx * 0.65, 40, 82);
            for (let i = glyph.pStart; i < glyph.pEnd; i++) {
              const r1 = hash01(i * 11 + 3);
              const r2 = hash01(i * 13 + 9);
              const angle = r1 * Math.PI * 2 + nowMs * 0.0012 * (r2 > 0.5 ? 1 : -1);
              const targetSpread = floatRadius * (0.55 + r2 * 0.85);
              const cloudX = glyph.box.cx + Math.cos(angle) * targetSpread;
              const cloudY = glyph.box.cy + Math.sin(angle) * targetSpread * 0.85;

              let ax = (cloudX - posX[i]) * 0.025 * dt60;
              let ay = (cloudY - posY[i]) * 0.025 * dt60;

              const dxC = posX[i] - currPointerX;
              const dyC = posY[i] - currPointerY;
              const distCSq = dxC * dxC + dyC * dyC;
              if (distCSq < keepAwaySq && distCSq > 0.01) {
                const distC = Math.sqrt(distCSq);
                const push = Math.pow(1 - distC / keepAwayRadius, 1.5) * 3.8 * dt60;
                ax += (dxC / distC) * push;
                ay += (dyC / distC) * push;
              }

              velX[i] = (velX[i] + ax) * springDamping;
              velY[i] = (velY[i] + ay) * springDamping;
              posX[i] += velX[i] * dt60;
              posY[i] += velY[i] * dt60;
              pAlpha[i] = 1;
            }
          } else {
            // Reconstruct smoothly back to exact target typography coordinates
            glyph.returnElapsed += dt;
            const forceSnapStart = 0.42 + smoothedShakeIntensity * 0.34;
            const returnDeadline = 1.02 + smoothedShakeIntensity * 0.65;
            const forceSnapBlend =
              glyph.returnElapsed > forceSnapStart
                ? clamp((glyph.returnElapsed - forceSnapStart) / 0.48, 0, 1)
                : 0;

            for (let i = glyph.pStart; i < glyph.pEnd; i++) {
              const dx = targetX[i] - posX[i];
              const dy = targetY[i] - posY[i];

              const k = pReturnK[i];
              const curl = pReturnCurl[i];

              const ax = (dx * k - dy * curl) * dt60;
              const ay = (dy * k + dx * curl) * dt60;

              velX[i] = (velX[i] + ax) * springDamping;
              velY[i] = (velY[i] + ay) * springDamping;
              posX[i] += velX[i] * dt60 + dx * forceSnapBlend * 0.4;
              posY[i] += velY[i] * dt60 + dy * forceSnapBlend * 0.4;
              pAlpha[i] = pTargetAlpha[i] > 0 ? 1 : 0;

              const remDx = targetX[i] - posX[i];
              const remDy = targetY[i] - posY[i];
              const remSq = remDx * remDx + remDy * remDy;
              const spSq = velX[i] * velX[i] + velY[i] * velY[i];
              if (remSq > maxDistSq) maxDistSq = remSq;
              if (spSq > maxSpeedSq) maxSpeedSq = spSq;
            }

            // Lock cleanly into crisp solid typography the instant particles reach home
            const nearHome = maxDistSq < 10 && maxSpeedSq < 0.72;
            if (nearHome || glyph.returnElapsed >= returnDeadline) {
              glyph.broken = false;
              glyph.returning = false;
              glyph.returnElapsed = 0;
              glyph.solidOpacity = 1;
              for (let i = glyph.pStart; i < glyph.pEnd; i++) {
                posX[i] = targetX[i];
                posY[i] = targetY[i];
                velX[i] = 0;
                velY[i] = 0;
                pAlpha[i] = 0;
              }
            }
          }
        }

        const wasWordBroken = word.hasBroken;
        word.hasBroken = wordHasAnyBroken;
        const shouldMaskDom =
          wordHasAnyBroken || (word.isRotating && wordMorphState !== "idle");

        // Clean immediate handoff: unmask crisp DOM text and clear canvas without double-painting
        setDomWordMasked(word, shouldMaskDom);
        if (wasWordBroken && !shouldMaskDom) {
          word.commitClearFrames = 0;
        }
      }

      if (shakePhase === "returning") {
        let anyWordBroken = false;
        for (let wIdx = 0; wIdx < words.length; wIdx++) {
          if (words[wIdx].hasBroken) {
            anyWordBroken = true;
            break;
          }
        }
        if (!anyWordBroken) {
          shakePhase = "idle";
          targetShakeIntensity = 0;
          smoothedShakeIntensity = 0;
        }
      }

      // Sync pointer trail point for next frame
      if (pointerActive) {
        prevPointerX = currPointerX;
        prevPointerY = currPointerY;
        hasPrevPointer = true;
      }
      pointerVelX *= Math.pow(0.75, dt60);
      pointerVelY *= Math.pow(0.75, dt60);

      // 2. Step unified 3rd-line rotating word particle morph
      if (wordMorphState === "out") {
        anyActiveAnimation = true;
        wordMorphElapsed += dt;
        const raw = clamp(wordMorphElapsed / MORPH_OUT_DURATION, 0, 1);
        const easeOut = raw * raw;

        const rotStart = scene.staticPoints.length;
        const budget = scene.wordParticleBudget;
        for (let w = 0; w < budget; w++) {
          const idx = rotStart + w;
          posX[idx] = pMorphStartX[w] + pMorphOutDx[w] * easeOut;
          posY[idx] = pMorphStartY[w] + pMorphOutDy[w] * easeOut;
          if (pTargetAlpha[idx] > 0) {
            pAlpha[idx] = 1 - easeOut * 0.78;
          } else {
            pAlpha[idx] = 0;
          }
        }

        if (raw >= 1) {
          const nextIdx = (currentWordIdx + 1) % rotatingWords.length;
          currentWordIdx = nextIdx;
          onWordChangeRef.current(rotatingWords[nextIdx]);

          for (let w = 0; w < budget; w++) {
            const idx = rotStart + w;
            pMorphStartX[w] = posX[idx];
            pMorphStartY[w] = posY[idx];
          }
          assignVariantTargets(nextIdx, false);
          scene.rotatingSlotWord.hasBroken = true;

          wordMorphState = "in";
          wordMorphElapsed = 0;
        }
      } else if (wordMorphState === "in") {
        anyActiveAnimation = true;
        wordMorphElapsed += dt;
        const raw = clamp(wordMorphElapsed / MORPH_IN_DURATION, 0, 1);
        const easeInOut = 1 - Math.pow(1 - raw, 3);

        const rotWord = scene.rotatingSlotWord;
        const rotStart = scene.staticPoints.length;
        const budget = scene.wordParticleBudget;

        for (let w = 0; w < budget; w++) {
          const idx = rotStart + w;
          posX[idx] = pMorphStartX[w] + (targetX[idx] - pMorphStartX[w]) * easeInOut;
          posY[idx] = pMorphStartY[w] + (targetY[idx] - pMorphStartY[w]) * easeInOut;
          if (pTargetAlpha[idx] > 0) {
            pAlpha[idx] = 0.22 + 0.78 * easeInOut;
          } else {
            pAlpha[idx] = pAlpha[idx] * (1 - easeInOut);
          }
        }

        if (raw >= 1) {
          wordMorphState = "idle";
          rotWord.hasBroken = false;
          for (let g = 0; g < rotWord.glyphs.length; g++) {
            rotWord.glyphs[g].broken = false;
            rotWord.glyphs[g].returning = false;
            rotWord.glyphs[g].hovered = false;
            rotWord.glyphs[g].solidOpacity = 1;
          }
          for (let w = 0; w < budget; w++) {
            const idx = rotStart + w;
            posX[idx] = targetX[idx];
            posY[idx] = targetY[idx];
            velX[idx] = 0;
            velY[idx] = 0;
            pAlpha[idx] = 0;
          }
          setDomWordMasked(rotWord, false);
          rotWord.commitClearFrames = 0;
          scheduleWordHoldTimer();
        }
      }

      // 3. Draw Canvas: ONLY active/broken words render here; idle words stay 100% pure DOM HTML
      ctx.setTransform(scene.dpr, 0, 0, scene.dpr, 0, 0);
      ctx.clearRect(0, 0, scene.width, scene.height);

      for (let wIdx = 0; wIdx < words.length; wIdx++) {
        const word = words[wIdx];
        const isMorphingRot = word.isRotating && wordMorphState !== "idle";
        const isCommittingClear = word.commitClearFrames > 0;
        if (!word.hasBroken && !isMorphingRot && !isCommittingClear) continue;

        if (isCommittingClear) {
          word.commitClearFrames -= 1;
        }

        // Draw crisp sprite slices for all intact glyphs (and full word on commit handoff frame)
        if (!isMorphingRot && word.sprite.width > 0) {
          for (let g = 0; g < word.glyphs.length; g++) {
            const gl = word.glyphs[g];
            if (!isCommittingClear && gl.solidOpacity <= 0.02) continue;

            const sliceLeftCss = Math.max(word.spriteLeft, gl.box.cutLeft);
            const sliceRightCss = Math.min(
              word.spriteLeft + word.spriteWidth,
              gl.box.cutRight
            );
            const sliceW = sliceRightCss - sliceLeftCss;
            if (sliceW <= 0.2) continue;

            const sx = clamp(
              Math.floor((sliceLeftCss - word.spriteLeft) * scene.dpr),
              0,
              Math.max(0, word.sprite.width - 1)
            );
            const sw = clamp(
              Math.ceil(sliceW * scene.dpr),
              0,
              word.sprite.width - sx
            );
            if (sw <= 0) continue;

            ctx.globalAlpha = isCommittingClear ? 1 : gl.solidOpacity;
            ctx.drawImage(
              word.sprite,
              sx,
              0,
              sw,
              word.sprite.height,
              sliceLeftCss,
              word.spriteTop,
              sliceW,
              word.spriteHeight
            );
          }
        }

        // Batched crisp circular particle rendering for active broken words/morph
        ctx.fillStyle = word.color;
        if (isMorphingRot) {
          const rotStart = word.pStart;
          const rotEnd = word.pEnd;
          ctx.beginPath();
          let hasSolidBatch = false;
          for (let i = rotStart; i < rotEnd; i++) {
            const alpha = pAlpha[i];
            if (alpha < 0.95) continue;
            const r = pBaseSize[i] * 0.56;
            ctx.moveTo(posX[i] + r, posY[i]);
            ctx.arc(posX[i], posY[i], r, 0, Math.PI * 2);
            hasSolidBatch = true;
          }
          if (hasSolidBatch) {
            ctx.globalAlpha = 1;
            ctx.fill();
          }
          for (let i = rotStart; i < rotEnd; i++) {
            const alpha = pAlpha[i];
            if (alpha <= 0.01 || alpha >= 0.95) continue;
            const r = pBaseSize[i] * 0.56;
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.arc(posX[i], posY[i], r, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          ctx.beginPath();
          let hasFullAlphaGlyph = false;
          for (let g = 0; g < word.glyphs.length; g++) {
            const gl = word.glyphs[g];
            if (!gl.broken || gl.solidOpacity > 0.04) continue;
            for (let i = gl.pStart; i < gl.pEnd; i++) {
              if (pAlpha[i] <= 0.01) continue;
              const r = pBaseSize[i] * 0.56;
              ctx.moveTo(posX[i] + r, posY[i]);
              ctx.arc(posX[i], posY[i], r, 0, Math.PI * 2);
              hasFullAlphaGlyph = true;
            }
          }
          if (hasFullAlphaGlyph) {
            ctx.globalAlpha = 1;
            ctx.fill();
          }

          for (let g = 0; g < word.glyphs.length; g++) {
            const gl = word.glyphs[g];
            if (!gl.broken || gl.solidOpacity <= 0.04) continue;
            const fadeAlpha = Math.max(0, 1 - gl.solidOpacity);
            if (fadeAlpha <= 0.01) continue;
            ctx.beginPath();
            for (let i = gl.pStart; i < gl.pEnd; i++) {
              if (pTargetAlpha[i] <= 0) continue;
              const r = pBaseSize[i] * 0.56;
              ctx.moveTo(posX[i] + r, posY[i]);
              ctx.arc(posX[i], posY[i], r, 0, Math.PI * 2);
            }
            ctx.globalAlpha = fadeAlpha;
            ctx.fill();
          }
        }
      }
      ctx.globalAlpha = 1;

      if (anyActiveAnimation && isInViewport && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const initialize = async () => {
      if (typeof document !== "undefined" && "fonts" in document) {
        await document.fonts.ready.catch(() => undefined);
      }
      if (disposed) return;

      onBeforeSampleRef.current?.();
      await new Promise<void>((resolve) =>
        window.requestAnimationFrame(() => resolve())
      );
      if (disposed) return;

      const built = buildHeadlineScene(
        h1El,
        staticTokenRefs.current,
        staticWords,
        slotEl,
        rotWordSpanEl,
        rotatingVariantMeasureRefs.current,
        rotatingWords,
        rotatingWordColor
      );
      if (!built) return;

      const domWordIdx = rotatingWords.indexOf(
        (rotWordSpanEl.textContent || "").trim()
      );
      if (domWordIdx !== -1) {
        currentWordIdx = domWordIdx;
      }

      applyBuiltScene(built);

      startIntroRef.current = () => {
        if (disposed || !scene || hasCompletedIntroRef.current) return;
        if (introPhase === "waiting") {
          introPhase = "assembling";
          introElapsed = 0;
          wakeLoop();
        }
      };
      startRotateCycleRef.current = () => {
        if (
          !disposed &&
          heroReadyRef.current &&
          introPhase === "done" &&
          wordMorphState === "idle"
        ) {
          scheduleWordHoldTimer();
        }
      };
      shakeImpulseHandlerRef.current = (ax, ay, normalizedIntensity, isStill) => {
        if (disposed || !scene || !heroReadyRef.current || introPhase !== "done") return;
        if (!isStill) {
          lastHighMotionMs = performance.now();
        }
        if (normalizedIntensity > 0) {
          triggerHeadlineShakeScatter(ax, ay, normalizedIntensity);
        }
      };
      if (heroReadyRef.current) {
        if (!hasCompletedIntroRef.current) {
          startIntroRef.current();
        } else {
          scheduleWordHoldTimer();
        }
      }
    };

    void initialize();

    const triggerAllReturn = () => {
      pointerActive = false;
      hasPrevPointer = false;
      prevPointerX = -9999;
      prevPointerY = -9999;
      currPointerX = -9999;
      currPointerY = -9999;

      let hadBroken = false;
      for (let w = 0; w < words.length; w++) {
        for (let g = 0; g < words[w].glyphs.length; g++) {
          const gl = words[w].glyphs[g];
          if (gl.broken || gl.hovered) {
            gl.hovered = false;
            gl.returning = true;
            hadBroken = true;
          }
        }
      }
      if (hadBroken) wakeLoop();
    };

    /** Immediately restore crisp solid HTML across all words when offscreen/hidden */
    const snapAllToSolidIdle = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      shakePhase = "idle";
      targetShakeIntensity = 0;
      smoothedShakeIntensity = 0;
      pointerActive = false;
      hasPrevPointer = false;
      prevPointerX = -9999;
      prevPointerY = -9999;
      currPointerX = -9999;
      currPointerY = -9999;
      wordMorphState = "idle";
      wordMorphElapsed = 0;

      for (let w = 0; w < words.length; w++) {
        words[w].hasBroken = false;
        words[w].commitClearFrames = 0;
        for (let g = 0; g < words[w].glyphs.length; g++) {
          const gl = words[w].glyphs[g];
          gl.broken = false;
          gl.hovered = false;
          gl.returning = false;
          gl.returnElapsed = 0;
          gl.solidOpacity = 1;
          for (let i = gl.pStart; i < gl.pEnd; i++) {
            posX[i] = targetX[i];
            posY[i] = targetY[i];
            velX[i] = 0;
            velY[i] = 0;
            pAlpha[i] = 0;
          }
        }
        clearDomWordMask(words[w]);
      }

      if (scene) {
        ctx.setTransform(scene.dpr, 0, 0, scene.dpr, 0, 0);
        ctx.clearRect(0, 0, scene.width, scene.height);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!allowCursorRef.current || e.pointerType === "touch" || !scene) return;

      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;

      if (nx >= -40 && nx <= rect.width + 40 && ny >= -40 && ny <= rect.height + 40) {
        if (hasPrevPointer) {
          pointerVelX = clamp((nx - currPointerX) * 0.45, -18, 18);
          pointerVelY = clamp((ny - currPointerY) * 0.45, -18, 18);
        }
        if (!hasPrevPointer) {
          prevPointerX = nx;
          prevPointerY = ny;
          hasPrevPointer = true;
        }
        currPointerX = nx;
        currPointerY = ny;
        pointerActive = true;
        wakeLoop();
      } else if (pointerActive) {
        triggerAllReturn();
      }
    };

    const handleResize = () => {
      if (disposed) return;
      if (resizeDebounceTimer) clearTimeout(resizeDebounceTimer);
      resizeDebounceTimer = setTimeout(() => {
        if (disposed) return;
        if (wordHoldTimer) clearTimeout(wordHoldTimer);
        wordHoldTimer = null;
        wordMorphState = "idle";
        onBeforeSampleRef.current?.();
        window.requestAnimationFrame(() => {
          if (disposed) return;
          const built = buildHeadlineScene(
            h1El,
            staticTokenRefs.current,
            staticWords,
            slotEl,
            rotWordSpanEl,
            rotatingVariantMeasureRefs.current,
            rotatingWords,
            rotatingWordColor
          );
          if (built) {
            const domWordIdx = rotatingWords.indexOf(
        (rotWordSpanEl.textContent || "").trim()
      );
      if (domWordIdx !== -1) {
        currentWordIdx = domWordIdx;
      }

      applyBuiltScene(built);
            if (heroReadyRef.current) {
              scheduleWordHoldTimer();
            }
          }
        });
      }, 120);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        snapAllToSolidIdle();
      } else if (heroReadyRef.current && wordMorphState === "idle") {
        scheduleWordHoldTimer();
      }
    };

    sectionEl.addEventListener("pointermove", handlePointerMove, { passive: true });
    sectionEl.addEventListener("pointerleave", triggerAllReturn, { passive: true });
    window.addEventListener("blur", triggerAllReturn);
    window.addEventListener("resize", handleResize, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        isInViewport = visible;
        if (!visible) {
          snapAllToSolidIdle();
        } else if (heroReadyRef.current && wordMorphState === "idle") {
          scheduleWordHoldTimer();
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(sectionEl);

    return () => {
      disposed = true;
      startRotateCycleRef.current = null;
      shakeImpulseHandlerRef.current = null;
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (wordHoldTimer) clearTimeout(wordHoldTimer);
      if (resizeDebounceTimer) clearTimeout(resizeDebounceTimer);
      observer.disconnect();
      sectionEl.removeEventListener("pointermove", handlePointerMove);
      sectionEl.removeEventListener("pointerleave", triggerAllReturn);
      window.removeEventListener("blur", triggerAllReturn);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      restoreAllDomColors();
    };
  }, [
    active,
    sectionRef,
    headlineRef,
    staticTokenRefs,
    staticWords,
    rotatingSlotRef,
    rotatingWordSpanRef,
    rotatingVariantMeasureRefs,
    rotatingWords,
    rotatingWordColor,
  ]);

  React.useEffect(() => {
    heroReadyRef.current = heroReady;
    if (active && heroReady) {
      if (!hasCompletedIntroRef.current) {
        startIntroRef.current?.();
      } else {
        startRotateCycleRef.current?.();
      }
    }
  }, [active, heroReady]);

  // Mobile DeviceMotion shake detection (active strictly on shake-capable touch devices)
  React.useEffect(() => {
    if (!active || !allowShakeScatter) return;
    if (typeof window === "undefined" || typeof window.DeviceMotionEvent === "undefined") {
      return;
    }

    let gravInitialized = false;
    let gravX = 0;
    let gravY = 0;
    let gravZ = 9.81;

    let filteredMag = 0;
    let peakCount = 0;
    let firstPeakMs = 0;
    let lastPeakMs = 0;
    let lastPeakDirX = 0;
    let lastPeakDirY = 0;
    let lastTriggerMs = 0;
    const recentSamples: Array<{ t: number; mag: number }> = [];

    const handleDeviceMotion = (event: DeviceMotionEvent) => {
      if (document.hidden || !heroReadyRef.current) return;

      let linX = 0;
      let linY = 0;
      let linZ = 0;

      const accel = event.acceleration;
      if (
        accel &&
        typeof accel.x === "number" &&
        typeof accel.y === "number" &&
        typeof accel.z === "number" &&
        Number.isFinite(accel.x) &&
        Number.isFinite(accel.y) &&
        Number.isFinite(accel.z)
      ) {
        linX = accel.x;
        linY = accel.y;
        linZ = accel.z;
      } else {
        const accelG = event.accelerationIncludingGravity;
        if (
          !accelG ||
          typeof accelG.x !== "number" ||
          typeof accelG.y !== "number" ||
          typeof accelG.z !== "number" ||
          !Number.isFinite(accelG.x) ||
          !Number.isFinite(accelG.y) ||
          !Number.isFinite(accelG.z)
        ) {
          return;
        }

        if (!gravInitialized) {
          gravX = accelG.x;
          gravY = accelG.y;
          gravZ = accelG.z;
          gravInitialized = true;
          return;
        }

        // Gentle low-pass gravity isolation preserves quick 2.5–7Hz wrist shake frequencies
        gravX = 0.92 * gravX + 0.08 * accelG.x;
        gravY = 0.92 * gravY + 0.08 * accelG.y;
        gravZ = 0.92 * gravZ + 0.08 * accelG.z;
        linX = accelG.x - gravX;
        linY = accelG.y - gravY;
        linZ = accelG.z - gravZ;
      }

      const rawMag = Math.sqrt(linX * linX + linY * linY + linZ * linZ);
      // Deadzone stationary jitter while smoothly tracking gentle-to-strong wrist shakes
      const cleanMag = rawMag < 0.55 ? 0 : rawMag;
      filteredMag = filteredMag === 0 ? cleanMag : filteredMag * 0.35 + cleanMag * 0.65;
      const effectiveMag = Math.max(filteredMag, cleanMag * 0.92);
      const now = performance.now();

      recentSamples.push({ t: now, mag: effectiveMag });
      while (
        recentSamples.length > 0 &&
        now - recentSamples[0].t > HERO_SHAKE_CONFIG.intensityWindowMs
      ) {
        recentSamples.shift();
      }

      if (effectiveMag >= HERO_SHAKE_CONFIG.accelerationThreshold) {
        const dtPeak = now - lastPeakMs;
        const gapOk = dtPeak >= HERO_SHAKE_CONFIG.minPeakIntervalMs;
        const reversed =
          dtPeak >= 35 &&
          (lastPeakDirX !== 0 || lastPeakDirY !== 0) &&
          linX * lastPeakDirX + linY * lastPeakDirY < -0.1;

        if (gapOk || reversed) {
          if (now - firstPeakMs > HERO_SHAKE_CONFIG.patternWindowMs) {
            peakCount = 1;
            firstPeakMs = now;
          } else {
            peakCount += 1;
          }
          lastPeakMs = now;
          lastPeakDirX = linX;
          lastPeakDirY = linY;

          // Compute rolling window peak + RMS blend so brief sensor spikes map accurately to real intensity
          let windowPeak = effectiveMag;
          let sumSq = 0;
          for (let s = 0; s < recentSamples.length; s++) {
            const sm = recentSamples[s].mag;
            if (sm > windowPeak) windowPeak = sm;
            sumSq += sm * sm;
          }
          const windowRms = Math.sqrt(sumSq / Math.max(1, recentSamples.length));
          const blendedAccel = windowPeak * 0.65 + windowRms * 0.55;

          const intentionalPattern =
            peakCount >= HERO_SHAKE_CONFIG.requiredPeaks ||
            blendedAccel >= HERO_SHAKE_CONFIG.singleImpulseThreshold;

          if (
            intentionalPattern &&
            now - lastTriggerMs >= HERO_SHAKE_CONFIG.cooldownMs
          ) {
            lastTriggerMs = now;
            peakCount = 0;

            const span = Math.max(
              1,
              HERO_SHAKE_CONFIG.maxAccelerationReference -
                HERO_SHAKE_CONFIG.accelerationThreshold
            );
            const rawNorm = clamp(
              (blendedAccel - HERO_SHAKE_CONFIG.accelerationThreshold) / span,
              0,
              1
            );
            const normalizedIntensity = clamp(
              0.12 + Math.pow(rawNorm, 0.78) * 0.88,
              0.12,
              1.0
            );

            shakeImpulseHandlerRef.current?.(
              linX,
              linY,
              normalizedIntensity,
              false
            );
            return;
          }
        }
        shakeImpulseHandlerRef.current?.(linX, linY, 0, false);
      } else if (effectiveMag >= HERO_SHAKE_CONFIG.stillThreshold) {
        shakeImpulseHandlerRef.current?.(linX, linY, 0, false);
      }
    };

    window.addEventListener("devicemotion", handleDeviceMotion, { passive: true });
    return () => {
      window.removeEventListener("devicemotion", handleDeviceMotion);
    };
  }, [active, allowShakeScatter]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="tf-hero-stage-item pointer-events-none absolute z-[2] select-none"
    />
  );
};

HeroParticleCanvas.displayName = "HeroParticleCanvas";
