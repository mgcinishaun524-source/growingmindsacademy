"use client";

// A spiral column of work that breaks up into print grain as it travels away
// from the viewer.
//
// No card is a flat rectangle. The vertex stage maps each one onto the surface
// of the cylinder it orbits, so the outer edges retreat in depth while the
// middle stays square to the camera, and the extremities trail behind the
// centre while the column is turning.
//
// It is built as a pipeline rather than an overlay:
//
//   cards -> colour + channel data -> four axial blurs -> resolve -> screen
//
// One progression value drives every stage of it, taken as the larger of two
// measurements: how close a pixel sits to the top or bottom border, and how far
// back into the spiral it lies. The smear dominates the first half of that
// progression and retreats as the grain claims the second, so the pair reads as
// one continuous process instead of two treatments layered together.
//
// The grain itself is an ordered threshold matrix evaluated against a
// three-point tone scale whose outer stops are both the page colour, sampled at
// the centre of each cell so the cell fills evenly. With both ends of the scale
// equal, the extremes of the range coincide and only a middle band departs
// from the page - which is why the result prints as texture rather than as
// flat posterisation.
import * as React from "react";
import type { MotionValue } from "motion/react";

import { cn } from "../../lib/utils";
import { resolveLocalWebpAndDimensions } from "../EditorialImage";

export interface DitherHelixItem {
  /** Cover art. Cross-origin sources must send CORS headers. */
  image: string;
  /** Shown while this card is at the front. */
  title: string;
}

export interface DitherHelixCarouselProps extends Omit<
  React.ComponentPropsWithoutRef<"section">,
  "children"
> {
  items: DitherHelixItem[];
  /** Wordmark in the top-left. Omit to drop it. @default undefined */
  brand?: string;
  /** The lit tone the grain resolves to. Defaults to the theme's foreground. @default undefined */
  accent?: string;
  /** Grain lattice pitch, measured in device pixels. Larger prints coarser. @default 7.5 */
  cell?: number;
  /** How much of the frame's height stays sharp before the dissolve starts, 0-1. @default 0.25 */
  focusBand?: number;
  /** Turn of the helix between one card and the next, in radians. @default 0.8 */
  twist?: number;
  /** Rise of the helix between one card and the next, in card heights. @default 0.79 */
  rise?: number;
  /** Card width / height. Art is cover-fitted into it, so match your own. @default 2 */
  cardRatio?: number;
  /** Play the arrival - cards materialize out of the grain. @default true */
  entry?: boolean;
  /** Finite sequence (0..items.length-1) without infinite modulo loop. @default false */
  finite?: boolean;
  /** Vertical center offset in world units while browsing (e.g. -0.18 to clear header). @default 0 */
  centerYOffset?: number;
  /** Optional external scroll-driven card index (0..items.length-1). */
  progressValue?: MotionValue<number>;
  /** Optional external zoom-in portal progress (0..1) applied to the facing card. */
  zoomValue?: MotionValue<number>;
  /** Called when a user clicks a card while externally scroll-driven. */
  onSelectCard?: (index: number) => void;
  /** Hide built-in brand/title HUD when the host page renders its own. @default false */
  hideHud?: boolean;
  /** Extra classes on the root surface. @default undefined */
  className?: string;
}

/* Spiral geometry, in world units. Scaled so cards fill the stage with
   commanding presence while consecutive cards still spiral smoothly. */
const CARD_H = 2.45;
const RADIUS = 4.4;
const RADIUS_STEP = 0.055; // radius step per slot, or overlapping cards z-fight
const CAMERA_Z = 10;
const FOV = 48;
const NEAR = 0.1;
const FAR = 60;

/* Navigation. Wheel and pointer both advance a destination value that the
   column chases; once input has stayed quiet long enough to count as finished,
   the destination is rounded to the nearest card. */
const WHEEL = 0.0022;
const DRAG = 0.007;
const EASE = 0.075;
const SNAP_IDLE = 300; // ms; must exceed the spacing of events within one gesture
const SNAP_EASE = 0.055;
const CLICK_SLOP = 6;

/* Cards deform while the column rotates. The falloff runs vertically, so upper
   and lower edges sweep around the axis while the waist stays put and the
   surface curves away from the direction of travel. */
const BEND = 2.7;
const BEND_EASE = 0.12;
const BEND_MAX = 0.07;

/* Selective focus. Whichever card the cursor rests on clears, while the others
   darken, soften and take on grain. The selection is only reassigned once
   pointer velocity drops to deliberate speed; without that gate, dragging
   quickly across the column would strobe the focus card by card. */
const HOVER_IN = 0.095;
const HOVER_OUT = 0.07;
const HOVER_SETTLE = 8; // px/frame under which a movement counts as aiming
const FOCUS_FALLOFF = 0.7; // slots over which the dimming ramps to full

/* Introduction. Un-arrived cards are omitted rather than towardPage. A card that is
   not yet present emits nothing, so the blur stages have no light from it to
   drag across the frame. */
const ENTRY_MS = 1050;
const ENTRY_STAGGER_MS = 60;
const ENTRY_SPIN = 9.4; // slots the helix glides in over
const ENTRY_SPIN_MS = 2400;

const CLICK_MS = 1300;

const THEME_EVERY = 20;

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v));
const inOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/* Ordered threshold matrix built by recursion, yielding an 8x8 pattern in
   [0,1) with no lookup table. Shared by the card stage and the resolve stage so
   a card materialises on precisely the grid it will later break up on. */
const BAYER = /* glsl */ `
float bayer2(vec2 a) { a = floor(a); return fract(a.x / 2.0 + a.y * a.y * 0.75); }
#define bayer4(a) (bayer2(0.5 * (a)) * 0.25 + bayer2(a))
#define bayer8(a) (bayer4(0.5 * (a)) * 0.25 + bayer2(a))
`;

const CARD_VERT = /* glsl */ `#version 300 es
in vec2 aPos;                  // 0..1 across the card

uniform float uIndex;
uniform float uProgress;
uniform float uCount;
uniform float uAngleStep;
uniform float uPitch;
uniform float uVelocity;
uniform vec2  uCard;           // width, height in world units
uniform float uFocal;          // 1 / tan(fov / 2)
uniform float uAspect;
uniform float uFinite;         // 1.0 = finite 0..count-1 without wrap
uniform float uZoom;           // 0..1 portal zoom on active card
uniform float uCenterYOffset;  // vertical shift while browsing

out vec2 vUv;
out float vDepth;
out float vSlot;

const float RADIUS = ${RADIUS.toFixed(3)};
const float RADIUS_STEP = ${RADIUS_STEP.toFixed(4)};
const float CAMERA_Z = ${CAMERA_Z.toFixed(1)};
const float NEAR = ${NEAR.toFixed(2)};
const float FAR = ${FAR.toFixed(1)};
const float BEND = ${BEND.toFixed(2)};

void main() {
  vUv = vec2(aPos.x, 1.0 - aPos.y);
  vec2 local = (aPos - 0.5) * uCard;

  float rawSlot = uIndex - uProgress;
  float wrappedSlot = mod(rawSlot, uCount) - floor(uCount * 0.5);
  float slot = mix(wrappedSlot, rawSlot, uFinite);
  vSlot = slot;

  float baseAngle = slot * uAngleStep;
  float baseY = slot * uPitch;

  float ty = (aPos.y - 0.5) * 2.0;
  float bendDamp = 1.0 - smoothstep(0.0, 0.25, uZoom);
  baseAngle += uVelocity * BEND * ty * ty * uAngleStep * 0.5 * bendDamp;

  float r = RADIUS + slot * RADIUS_STEP;
  float theta = baseAngle + local.x / r;
  vec3 pCurved = vec3(sin(theta) * r, local.y + baseY, cos(theta) * r);

  // Portal zoom choreography on the last facing card (slot near 0):
  // uncurls smoothly into a crisp full-bleed plane and flies toward the camera.
  float zEase = uZoom * uZoom * (3.0 - 2.0 * uZoom);
  float isFront = 1.0 - smoothstep(0.15, 0.55, abs(slot));

  vec3 pFlat = vec3(local.x, local.y + baseY, RADIUS);
  vec3 p = mix(pCurved, pFlat, smoothstep(0.0, 0.42, uZoom) * isFront);

  // Gently push non-front cards back & away as the portal zoom begins
  p.y += sign(slot) * zEase * 1.4 * (1.0 - isFront);
  p.z -= zEase * 3.4 * (1.0 - isFront);

  // Fly camera right into the front card (from z=RADIUS up toward CAMERA_Z - 1.05)
  float zoomZ = mix(p.z, CAMERA_Z - 1.05, zEase * isFront);
  p.z = zoomZ;
  p.y += uCenterYOffset * (1.0 - smoothstep(0.0, 0.35, uZoom));

  float vz = p.z - CAMERA_Z;
  vDepth = -vz;
  gl_Position = vec4(
    p.x * uFocal / uAspect,
    p.y * uFocal,
    ((FAR + NEAR) * vz + 2.0 * FAR * NEAR) / (NEAR - FAR),
    -vz
  );
}`;

const CARD_FRAG = /* glsl */ `#version 300 es
precision highp float;

in vec2 vUv;
in float vDepth;
in float vSlot;

uniform sampler2D uMap;
uniform vec2 uImageRatio;      // cover-fit, so nothing is stretched
uniform vec3 uBackground;
uniform float uHover;
uniform float uDim;
uniform float uEntry;          // 1 = absent, 0 = arrived
uniform float uEntryScale;
uniform float uEntryAspect;
uniform float uZoom;

layout(location = 0) out vec4 outScene;   // rgb, a = nearness
layout(location = 1) out vec4 outMeta;    // r = coverage, g = dim, b = hover, a = arrived

const float FOG_NEAR = 8.0;
const float FOG_FAR = 20.6;
const float DIM_FADE = 0.67;
const float ENTRY_SOFTNESS = 0.45;

${BAYER}

bool notArrived(vec2 uv) {
  if (uEntry <= 0.0) return false;
  vec2 offset = (uv - 0.5) * vec2(uEntryAspect, 1.0);
  float d = length(offset) / length(vec2(uEntryAspect, 1.0) * 0.5);
  float front = (1.0 - uEntry) * (1.0 + ENTRY_SOFTNESS);
  return (front - d) / ENTRY_SOFTNESS <= bayer8(gl_FragCoord.xy / uEntryScale);
}

void main() {
  if (notArrived(vUv)) discard;

  float isFront = 1.0 - smoothstep(0.15, 0.55, abs(vSlot));
  float nonFrontFade = smoothstep(0.0, 0.34, uZoom) * (1.0 - isFront);
  if (nonFrontFade >= 0.99) discard;

  vec2 uv = (vUv - 0.5) * uImageRatio + 0.5;
  vec3 color = texture(uMap, uv).rgb;

  float fog = smoothstep(FOG_NEAR, FOG_FAR, vDepth) * (1.0 - uHover) * (1.0 - isFront * smoothstep(0.0, 0.3, uZoom));
  color = mix(color, uBackground, fog);

  float zoomHoverClear = smoothstep(0.0, 0.25, uZoom) * isFront;
  float effectiveDim = uDim * (1.0 - zoomHoverClear);
  color = mix(color, uBackground, 1.0 - pow(1.0 - effectiveDim * DIM_FADE, 2.2));
  color = mix(color, uBackground, nonFrontFade);

  float coverage = (1.0 - fog) * (1.0 - nonFrontFade);
  outScene = vec4(color, 1.0 - fog);
  outMeta = vec4(coverage, effectiveDim, max(uHover, zoomHoverClear), 1.0 - uEntry);
}`;

const QUAD_VERT = /* glsl */ `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos;
  gl_Position = vec4(aPos * 2.0 - 1.0, 0.0, 1.0);
}`;

/* Single-axis blur, taken only along the vertical. A radially symmetric kernel
   would suggest a lens out of focus; a stretched one suggests displacement. Each
   stage also halves the target dimensions, so successive stages compound the
   reach at no additional sampling cost. */
const BLUR_FRAG = /* glsl */ `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uMap;
uniform vec2 uTexel;
uniform float uSpread;
out vec4 fragColor;
void main() {
  vec2 stride = vec2(0.0, uTexel.y) * uSpread;
  vec4 sum = vec4(0.0);
  float total = 0.0;
  for (int i = -8; i <= 8; i++) {
    float fi = float(i);
    float w = exp(-fi * fi / 18.0);
    sum += texture(uMap, vUv + stride * fi) * w;
    total += w;
  }
  fragColor = sum / total;
}`;

const COMPOSITE_FRAG = /* glsl */ `#version 300 es
precision highp float;

in vec2 vUv;

uniform sampler2D uScene;
uniform sampler2D uMeta;
uniform sampler2D uBlur1;
uniform sampler2D uBlur2;
uniform sampler2D uBlur3;
uniform sampler2D uBlur4;

uniform vec2  uResolution;
uniform vec3  uBackground;
uniform vec3  uAccent;
uniform float uFocusSize;
uniform float uDitherScale;
uniform float uEntryScale;
uniform float uZoom;

out vec4 fragColor;

const float EDGE_POWER = 1.65;
const float BLUR_STRENGTH = 0.47;
const float FADE_STRENGTH = 0.4;
const float DITHER_AMOUNT = 0.77;
const float DITHER_START = 0.64;
const float DITHER_POWER = 1.25;
const float LEVELS = 8.0;
const float GAMMA = 1.8;
const float MONO = 0.22;

/* Sequencing between the two treatments. The smear governs the early portion of
   the progression and yields ground as the grain assumes the later portion. The
   two deliberately overlap around the smear's maximum, which is what makes the
   transition continuous rather than one effect ending as another begins. */
const float STAGING = 0.55;
const float SMEAR_END = 0.55;
const float GRAIN_BEGIN = 0.45;
const float YIELD = 0.75;

const float HOVER_BLUR = 0.13;
const float HOVER_DITHER = 0.3;
const float HOVER_CURVE = 1.9;
const float HOVER_LEVELS = 8.0;
const float HOVER_CUTOFF = 0.22;
const float HOVER_GAMMA = 1.8;
const float ENTRY_DITHER = 0.45;
const float ENTRY_LEVELS = 4.0;
const float ENTRY_GAMMA = 1.5;

${BAYER}

float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

/* Collapses the blur stages into a single colour at a fractional level.
   Factored out so each grain pass can re-sample it on its own cell lattice
   without recomputing the inter-stage weights. */
vec3 blurStack(vec2 uv, float lvl) {
  vec3 c = texture(uScene, uv).rgb;
  c = mix(c, texture(uBlur1, uv).rgb, clamp(lvl - 0.0, 0.0, 1.0));
  c = mix(c, texture(uBlur2, uv).rgb, clamp(lvl - 1.0, 0.0, 1.0));
  c = mix(c, texture(uBlur3, uv).rgb, clamp(lvl - 2.0, 0.0, 1.0));
  c = mix(c, texture(uBlur4, uv).rgb, clamp(lvl - 3.0, 0.0, 1.0));
  return c;
}

/* Mixing toward the page before quantisation lets the pattern dissipate into
   the background instead of terminating against it in visible steps. */
vec3 towardPage(vec3 c, float fade) { return mix(c, uBackground, fade); }

/* Quantises the sample position to the pattern lattice. Reading from the
   centre of each cell holds both colour and threshold constant across it, so the
   cell fills uniformly. Omit this and every cell retains full-resolution detail
   underneath a dot pattern, which registers as noise deposited on the image
   rather than the image being reproduced through a screen. */
vec2 latticeUv(float cell) {
  return (floor(gl_FragCoord.xy / cell) + 0.5) * cell / uResolution;
}

/* A three-point tone scale. The accent occupies a discrete position at the
   centre of the range instead of being mixed across it, which is what makes a
   single hue register as a deliberate choice rather than a wash over the whole
   frame. Both outer stops hold the page colour, so the extremes of the range
   coincide and only the middle band departs from it. */
vec3 toneScale(float t) {
  return t < 0.5
    ? mix(uBackground, uAccent, t * 2.0)
    : mix(uAccent, uBackground, (t - 0.5) * 2.0);
}

/* Reduces luminance to a small number of levels, breaks up the transitions
   against the threshold, and looks the result up on the tone scale. The blend
   factor retains a proportion of the source's own colour by quantising each
   channel independently on the same levels. */
vec3 quantise(vec3 c, float threshold, float levels, float gamma) {
  float steps = max(levels - 1.0, 1.0);
  vec3 toned = toneScale(floor(pow(clamp(luma(c), 0.0, 1.0), gamma) * steps + threshold) / steps);
  vec3 quantized = floor(c * steps + threshold) / steps;
  return mix(quantized, toned, MONO);
}

void main() {
  // Zero across the middle band, rising to one at the upper and lower borders.
  float d = abs(vUv.y - 0.5) * 2.0;
  float edge = pow(smoothstep(uFocusSize, 1.0, d), EDGE_POWER);

  vec4 scene = texture(uScene, vUv);
  vec4 meta = texture(uMeta, vUv);
  float dim = meta.g;
  float entry = 1.0 - meta.a;

  // Exempts the selected card from the border treatment. That treatment keys
  // solely off where a pixel sits, and absent the exemption a card the viewer
  // had just cleared would still smear for no reason but its position.
  float keep = 1.0 - meta.b;

  float distance = 1.0 - scene.a;
  float dissolve = max(edge, distance);

  float zoomClear = smoothstep(0.0, 0.45, uZoom);

  float grainFree = pow(smoothstep(DITHER_START, 1.0, max(d, distance)), DITHER_POWER);
  float grainStaged = pow(smoothstep(GRAIN_BEGIN, 1.0, dissolve), DITHER_POWER);
  float smearStaged = smoothstep(0.0, SMEAR_END, dissolve) * (1.0 - grainStaged * YIELD);

  float blurDrive = mix(dissolve, smearStaged, STAGING) * (1.0 - zoomClear);
  float ditherDrive = mix(grainFree, grainStaged, STAGING) * (1.0 - zoomClear);

  float softness = max(blurDrive, dim * HOVER_BLUR * (1.0 - zoomClear)) * keep;
  float lvl = softness * BLUR_STRENGTH * 4.0;
  float fade = edge * FADE_STRENGTH * keep * (1.0 - zoomClear);

  float hasCard = meta.r;

  vec3 c = towardPage(blurStack(vUv, lvl), fade);

  float blurMask = smoothstep(0.008, 0.045, length(c - uBackground));
  float borderMask = clamp(max(hasCard, blurMask), 0.0, 1.0);

  float threshold = bayer8(gl_FragCoord.xy / uDitherScale);
  vec3 source = uDitherScale > 1.0
    ? towardPage(blurStack(latticeUv(uDitherScale), lvl), fade)
    : c;
  float sourceMask = clamp(max(hasCard, smoothstep(0.008, 0.045, length(source - uBackground))), 0.0, 1.0);
  vec3 result = mix(c, quantise(source, threshold, LEVELS, GAMMA), DITHER_AMOUNT * ditherDrive * keep * sourceMask);

  float hoverRamp = smoothstep(HOVER_CUTOFF, 1.0, pow(dim, HOVER_CURVE)) * HOVER_DITHER * (1.0 - zoomClear);
  float hoverThreshold = bayer8(gl_FragCoord.xy / (uDitherScale * 1.35));
  vec3 hoverSource = towardPage(blurStack(latticeUv(uDitherScale * 1.35), lvl), fade);
  float hoverMask = clamp(max(hasCard, smoothstep(0.008, 0.045, length(hoverSource - uBackground))), 0.0, 1.0);
  result = mix(result, quantise(hoverSource, hoverThreshold, HOVER_LEVELS, HOVER_GAMMA), hoverRamp * hoverMask);

  float entryThreshold = bayer8(gl_FragCoord.xy / uEntryScale);
  vec3 entrySource = towardPage(blurStack(latticeUv(uEntryScale), lvl), fade);
  float entryMask = clamp(max(hasCard, smoothstep(0.008, 0.045, length(entrySource - uBackground))), 0.0, 1.0);
  result = mix(
    result,
    quantise(entrySource, entryThreshold, ENTRY_LEVELS, ENTRY_GAMMA),
    entry * ENTRY_DITHER * entryMask
  );

  // Subtle radial cinematic vignette + navy (#14264A) portal wash as zoom finishes
  float radial = length((vUv - 0.5) * vec2(uResolution.x / max(uResolution.y, 1.0), 1.0));
  float navyPortal = smoothstep(0.42, 0.90, uZoom + (0.28 - radial * 0.25) * 0.18);
  vec3 gmaNavy = vec3(0.0784, 0.1490, 0.2902);
  result = mix(result, gmaNavy, navyPortal * borderMask);

  float outAlpha = clamp(max(borderMask, max(hoverMask * hoverRamp, entryMask * entry)), 0.0, 1.0);
  vec3 clamped = clamp(result, 0.0, 1.0);
  fragColor = vec4(clamped * outAlpha, outAlpha);
}`;

function build(gl: WebGL2RenderingContext, vert: string, frag: string) {
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vert],
    [gl.FRAGMENT_SHADER, frag],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error(gl.getShaderInfoLog(shader));
      return null;
    }
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.bindAttribLocation(program, 0, "aPos");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(program));
    return null;
  }
  return program;
}

function uniforms(gl: WebGL2RenderingContext, program: WebGLProgram) {
  const cache = new Map<string, WebGLUniformLocation | null>();
  return (name: string) => {
    let loc = cache.get(name);
    if (loc === undefined) {
      loc = gl.getUniformLocation(program, name);
      cache.set(name, loc);
    }
    return loc;
  };
}

/** Resolves any CSS colour to 0-1 RGB by asking the browser instead of parsing
    it. Theme tokens here are written in oklch, and naive comma-splitting of the
    computed string yields a confidently incorrect near-black. */
function colorReader() {
  const probe = document.createElement("canvas");
  probe.width = probe.height = 1;
  const ctx = probe.getContext("2d", { willReadFrequently: true });
  return (css: string): [number, number, number] => {
    if (!ctx) return [0, 0, 0];
    ctx.fillStyle = "#000";
    ctx.fillStyle = css;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
    return [r / 255, g / 255, b / 255];
  };
}

function texture(gl: WebGL2RenderingContext, w: number, h: number) {
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA,
    w,
    h,
    0,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    null,
  );
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return tex;
}

export function DitherHelixCarousel({
  items,
  brand,
  accent,
  cell = 7.5,
  focusBand = 0.25,
  twist = 0.8,
  rise = 0.79,
  cardRatio = 2,
  entry: playEntry = true,
  finite = false,
  centerYOffset = 0,
  progressValue,
  zoomValue,
  onSelectCard,
  hideHud = false,
  className,
  ...props
}: DitherHelixCarouselProps) {
  const sectionRef = React.useRef<HTMLElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const [active, setActive] = React.useState(0);
  const [reduced, setReduced] = React.useState(false);
  const [supported, setSupported] = React.useState(true);

  const settings = React.useRef({
    accent,
    cell,
    focusBand,
    twist,
    rise,
    cardRatio,
    finite,
    centerYOffset,
    progressValue,
    zoomValue,
    onSelectCard,
  });
  settings.current = {
    accent,
    cell,
    focusBand,
    twist,
    rise,
    cardRatio,
    finite,
    centerYOffset,
    progressValue,
    zoomValue,
    onSelectCard,
  };
  /** Populated by the render loop so keyboard input drives the same rotation the
      wheel does. */
  const step = React.useRef<(by: number) => void>(() => {});

  const count = items.length;
  const sources = items.map((item) => item.image).join(" ");

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => setReduced(query.matches);
    read();
    query.addEventListener("change", read);
    return () => query.removeEventListener("change", read);
  }, []);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !count) return;
    const gl = canvas.getContext("webgl2", {
      alpha: true,
      antialias: false,
      premultipliedAlpha: true,
    });
    if (!gl) {
      setSupported(false);
      return;
    }

    const readColor = colorReader();
    const cardProgram = build(gl, CARD_VERT, CARD_FRAG);
    const blurProgram = build(gl, QUAD_VERT, BLUR_FRAG);
    const compositeProgram = build(gl, QUAD_VERT, COMPOSITE_FRAG);
    if (!cardProgram || !blurProgram || !compositeProgram) return;
    const cardU = uniforms(gl, cardProgram);
    const blurU = uniforms(gl, blurProgram);
    const compositeU = uniforms(gl, compositeProgram);

    // --- geometry ---------------------------------------------------------
    // Each card is a tessellated plane requiring subdivision on both axes. The
    // trailing deformation that sweeps its upper and lower edges around the axis
    // varies continuously down the height, and too few rows would render that
    // curve as a fold.
    const COLS = 40;
    const ROWS = 8;
    const verts: number[] = [];
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        const x0 = x / COLS;
        const x1 = (x + 1) / COLS;
        const y0 = y / ROWS;
        const y1 = (y + 1) / ROWS;
        verts.push(x0, y0, x1, y0, x0, y1, x0, y1, x1, y0, x1, y1);
      }
    }
    const cardMesh = gl.createVertexArray();
    gl.bindVertexArray(cardMesh);
    const cardBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, cardBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const cardVertexCount = verts.length / 2;

    const quad = gl.createVertexArray();
    gl.bindVertexArray(quad);
    const quadBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1]),
      gl.STATIC_DRAW,
    );
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    // --- targets ----------------------------------------------------------
    const sceneFbo = gl.createFramebuffer();
    let sceneTex = texture(gl, 1, 1);
    let metaTex = texture(gl, 1, 1);
    const depth = gl.createRenderbuffer();
    const blurFbos = [0, 1, 2, 3].map(() => gl.createFramebuffer());
    let blurTex = [0, 1, 2, 3].map(() => texture(gl, 1, 1));

    const attach = (w: number, h: number) => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, sceneFbo);
      gl.deleteTexture(sceneTex);
      gl.deleteTexture(metaTex);
      sceneTex = texture(gl, w, h);
      metaTex = texture(gl, w, h);
      gl.framebufferTexture2D(
        gl.FRAMEBUFFER,
        gl.COLOR_ATTACHMENT0,
        gl.TEXTURE_2D,
        sceneTex,
        0,
      );
      gl.framebufferTexture2D(
        gl.FRAMEBUFFER,
        gl.COLOR_ATTACHMENT1,
        gl.TEXTURE_2D,
        metaTex,
        0,
      );
      gl.bindRenderbuffer(gl.RENDERBUFFER, depth);
      gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, w, h);
      gl.framebufferRenderbuffer(
        gl.FRAMEBUFFER,
        gl.DEPTH_ATTACHMENT,
        gl.RENDERBUFFER,
        depth,
      );
      gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);

      // Every stage halves the target dimensions in addition to blurring, so
      // reach compounds and the deepest stages are nearly free.
      blurTex.forEach((tex) => gl.deleteTexture(tex));
      blurTex = blurFbos.map((fbo, i) => {
        const tex = texture(
          gl,
          Math.max(1, w >> (i + 1)),
          Math.max(1, h >> (i + 1)),
        );
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
        gl.framebufferTexture2D(
          gl.FRAMEBUFFER,
          gl.COLOR_ATTACHMENT0,
          gl.TEXTURE_2D,
          tex,
          0,
        );
        return tex;
      });
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    };

    // --- textures ---------------------------------------------------------
    const cards = items.map(() => ({
      texture: null as WebGLTexture | null,
      aspect: 1.5,
    }));
    const images = items.map((item, i) => {
      const image = new Image();
      image.crossOrigin = "anonymous";
      image.decoding = "async";
      image.onload = () => {
        const tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          image,
        );
        gl.texParameteri(
          gl.TEXTURE_2D,
          gl.TEXTURE_MIN_FILTER,
          gl.LINEAR_MIPMAP_LINEAR,
        );
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.generateMipmap(gl.TEXTURE_2D);
        cards[i].texture = tex;
        cards[i].aspect = image.naturalWidth / Math.max(image.naturalHeight, 1);
      };
      image.src = item.image;
      return image;
    });

    // --- state ------------------------------------------------------------
    let width = 0;
    let height = 0;
    let progress = settings.current.progressValue
      ? settings.current.progressValue.get()
      : 0;
    let goal = progress;
    let zoom = settings.current.zoomValue ? settings.current.zoomValue.get() : 0;
    let smoothed = 0; // velocity feeding the bend
    let lastInput = 0;
    let snapped = true;
    let hovered = -1;
    let pointerX = -1;
    let pointerY = -1;
    let pointerSpeed = 0;
    let ticks = 0;
    let frame = 0;
    let entryStart = 0;
    let background: [number, number, number] = [0.98, 0.98, 0.97];
    let accentRgb: [number, number, number] = [0.08, 0.15, 0.29];

    // Bringing a card to the front runs on a fixed duration rather than a decay
    // rate, so the traversal takes equally long over one slot or six.
    let tween: { from: number; to: number; at: number } | null = null;

    const dim = new Float32Array(count);
    const hover = new Float32Array(count);
    const entryOf = new Float32Array(count).fill(playEntry && !reduced ? 1 : 0);
    // Re-randomised on every run so the effect is of individual cards
    // appearing, not of a fixed order being replayed.
    const order = items.map((_, i) => i).sort(() => Math.random() - 0.5);

    const focal = 1 / Math.tan((FOV * Math.PI) / 360);
    /** The slot that faces the camera. Everything is measured from here. */
    const FRONT = Math.floor(count / 2);

    const resize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = w;
      height = h;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      attach(canvas.width, canvas.height);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    /** Screen placement for a given index in CSS pixels, together with its
        distance from the camera. The layout is columnar, so this is sufficient
        for hit-testing without a ray cast. */
    const getCardScale = () => {
      const aspect = width / Math.max(height, 1);
      return aspect < 1.18 ? clamp(aspect / 1.18, 0.46, 1) : 1;
    };

    const project = (index: number) => {
      const isFiniteMode = settings.current.finite;
      const slot = isFiniteMode
        ? index - progress
        : ((((index - progress) % count) + count) % count) - FRONT;
      const angle = slot * settings.current.twist;
      const cScale = getCardScale();
      const yOffset =
        (settings.current.centerYOffset ?? 0) * (1 - clamp(zoom / 0.35, 0, 1));
      const y = slot * settings.current.rise * CARD_H * cScale + yOffset;
      const z = Math.cos(angle) * (RADIUS + slot * RADIUS_STEP);
      const away = CAMERA_Z - z;
      if (away <= NEAR) return null;
      const aspect = width / Math.max(height, 1);
      const sx =
        ((Math.sin(angle) * (RADIUS + slot * RADIUS_STEP) * focal) /
          aspect /
          away) *
          0.5 +
        0.5;
      const sy = 0.5 - ((y * focal) / away) * 0.5;
      return {
        x: sx * width,
        y: sy * height,
        halfW:
          ((CARD_H * cScale * settings.current.cardRatio * focal) /
            aspect /
            away) *
          0.5 *
          width *
          0.5,
        halfH: ((CARD_H * cScale * focal) / away) * 0.5 * height * 0.5,
        away,
      };
    };

    /** Closest card whose projected bounds contain the pointer. */
    const pick = (px: number, py: number) => {
      let best = -1;
      let bestAway = Infinity;
      for (let i = 0; i < count; i++) {
        const at = project(i);
        if (!at) continue;
        if (Math.abs(px - at.x) > at.halfW || Math.abs(py - at.y) > at.halfH)
          continue;
        if (at.away < bestAway) {
          bestAway = at.away;
          best = i;
        }
      }
      return best;
    };

    // --- input ------------------------------------------------------------
    const isScrollControlled = Boolean(settings.current.progressValue);
    const onWheel = (event: WheelEvent) => {
      if (isScrollControlled) return;
      event.preventDefault();
      tween = null;
      const next = goal + event.deltaY * WHEEL;
      goal = settings.current.finite ? clamp(next, 0, count - 1) : next;
      lastInput = performance.now();
      snapped = false;
    };
    if (!isScrollControlled) {
      canvas.addEventListener("wheel", onWheel, { passive: false });
    }

    step.current = (by: number) => {
      if (settings.current.onSelectCard) {
        const currentNear = clamp(Math.round(progress), 0, count - 1);
        settings.current.onSelectCard(clamp(currentNear + by, 0, count - 1));
        return;
      }
      const next = Math.round(goal) + by;
      tween = {
        from: goal,
        to: settings.current.finite ? clamp(next, 0, count - 1) : next,
        at: performance.now(),
      };
      lastInput = performance.now();
      snapped = true;
    };

    let dragFrom: number | null = null;
    let dragTravel = 0;
    const onDown = (event: PointerEvent) => {
      dragFrom = event.clientY;
      dragTravel = 0;
      tween = null;
      canvas.setPointerCapture(event.pointerId);
    };
    const onMove = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      const nx = event.clientX - box.left;
      const ny = event.clientY - box.top;
      pointerSpeed = Math.hypot(nx - pointerX, ny - pointerY);
      pointerX = nx;
      pointerY = ny;
      if (dragFrom !== null) {
        const travel = dragFrom - event.clientY;
        dragTravel += Math.abs(travel);
        dragFrom = event.clientY;
        if (isScrollControlled) {
          window.scrollBy({ top: travel * 1.4 });
        } else {
          const next = goal + travel * DRAG;
          goal = settings.current.finite ? clamp(next, 0, count - 1) : next;
          lastInput = performance.now();
          snapped = false;
        }
      }
    };
    const onUp = () => {
      const wasClick = dragFrom !== null && dragTravel < CLICK_SLOP;
      dragFrom = null;
      if (!wasClick) return;
      const hit = pick(pointerX, pointerY);
      if (hit >= 0) {
        if (settings.current.onSelectCard) {
          settings.current.onSelectCard(hit);
          return;
        }
        if (settings.current.finite) {
          tween = { from: goal, to: hit, at: performance.now() };
          snapped = true;
        } else {
          const want = (((hit - FRONT) % count) + count) % count;
          const to = want + Math.round((goal - want) / count) * count;
          tween = { from: goal, to, at: performance.now() };
          snapped = true;
        }
      }
    };
    const onLeave = () => {
      pointerX = -1;
      pointerY = -1;
      hovered = -1;
    };

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    canvas.addEventListener("pointerleave", onLeave);

    // --- frame ------------------------------------------------------------
    const drawQuad = () => {
      gl.bindVertexArray(quad);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (!width || !height) return;
      const {
        cell: cellPx,
        focusBand: band,
        twist: turn,
        rise: pitch,
        cardRatio: ratio,
      } = settings.current;
      const cardW = CARD_H * ratio;

      if (ticks++ % THEME_EVERY === 0) {
        let el: HTMLElement | null = sectionRef.current ?? canvas;
        let bgCss = "";
        while (el) {
          const candidate = getComputedStyle(el).backgroundColor;
          if (
            candidate &&
            candidate !== "transparent" &&
            candidate !== "rgba(0, 0, 0, 0)"
          ) {
            bgCss = candidate;
            break;
          }
          el = el.parentElement;
        }
        background = bgCss ? readColor(bgCss) : [0.98, 0.98, 0.968];
        const hostStyle = getComputedStyle(sectionRef.current ?? canvas);
        accentRgb = readColor(settings.current.accent ?? hostStyle.color);
      }

      const ready = cards.every((card) => card.texture);
      if (ready && !entryStart) entryStart = now;
      const elapsed = entryStart ? now - entryStart : 0;
      const shouldSpinEntry =
        playEntry && !reduced && !settings.current.progressValue && !settings.current.finite;
      if (ready && shouldSpinEntry) {
        for (let rank = 0; rank < count; rank++) {
          const t = (elapsed - rank * ENTRY_STAGGER_MS) / ENTRY_MS;
          entryOf[order[rank]] = 1 - clamp(t, 0, 1);
        }
        const spin = clamp(elapsed / ENTRY_SPIN_MS, 0, 1);
        progress = goal - ENTRY_SPIN * (1 - inOutCubic(spin));
      } else if (ready) {
        entryOf.fill(0);
      }
      const arriving = shouldSpinEntry && ready && elapsed < ENTRY_SPIN_MS;

      // --- turn & portal zoom ---------------------------------------------
      const extProgress = settings.current.progressValue;
      const extZoom = settings.current.zoomValue;
      if (extProgress) {
        goal = clamp(extProgress.get(), 0, count - 1);
      } else if (tween) {
        const t = clamp((now - tween.at) / CLICK_MS, 0, 1);
        goal = tween.from + (tween.to - tween.from) * inOutCubic(t);
        if (t >= 1) tween = null;
      } else if (!snapped && now - lastInput > SNAP_IDLE) {
        goal = Math.round(goal);
        snapped = true;
      }

      const targetZoom = extZoom ? clamp(extZoom.get(), 0, 1) : 0;
      zoom += (targetZoom - zoom) * (reduced ? 1 : 0.22);

      const before = progress;
      if (!arriving) {
        const followRate = extProgress ? 0.18 : snapped ? SNAP_EASE : EASE;
        progress += (goal - progress) * (reduced ? 1 : followRate);
      }
      const velocity = progress - before;
      smoothed += (clamp(velocity, -BEND_MAX, BEND_MAX) - smoothed) * BEND_EASE;

      const near = settings.current.finite
        ? clamp(Math.round(goal), 0, count - 1)
        : (((Math.round(goal) + FRONT) % count) + count) % count;
      setActive((prev) => (prev === near ? prev : near));

      // --- hover ----------------------------------------------------------
      if (zoom > 0.08) {
        hovered = -1;
      } else if (pointerX >= 0 && pointerSpeed < HOVER_SETTLE) {
        hovered = pick(pointerX, pointerY);
      }
      pointerSpeed *= 0.8;
      for (let i = 0; i < count; i++) {
        const isHovered = i === hovered;
        const wantHover = isHovered ? 1 : 0;
        hover[i] +=
          (wantHover - hover[i]) *
          (wantHover > hover[i] ? HOVER_IN : HOVER_OUT);
        let wantDim = 0;
        if (hovered >= 0) {
          let gapTo = Math.abs(i - hovered);
          if (!settings.current.finite) {
            gapTo = Math.min(gapTo, count - gapTo);
          }
          wantDim = clamp(gapTo / FOCUS_FALLOFF, 0, 1);
        }
        dim[i] +=
          (wantDim - dim[i]) * (wantDim > dim[i] ? HOVER_IN : HOVER_OUT);
      }

      // --- pass one: the cards -------------------------------------------
      gl.bindFramebuffer(gl.FRAMEBUFFER, sceneFbo);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.enable(gl.DEPTH_TEST);
      gl.clearBufferfv(gl.COLOR, 0, [
        background[0],
        background[1],
        background[2],
        1,
      ]);
      gl.clearBufferfv(gl.COLOR, 1, [0, 0, 0, 1]);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.useProgram(cardProgram);
      gl.bindVertexArray(cardMesh);
      gl.uniform1f(cardU("uCount"), count);
      gl.uniform1f(cardU("uProgress"), progress);
      gl.uniform1f(cardU("uAngleStep"), turn);
      const cScale = getCardScale();
      gl.uniform1f(cardU("uPitch"), pitch * CARD_H * cScale);
      gl.uniform1f(cardU("uVelocity"), smoothed);
      gl.uniform2f(cardU("uCard"), cardW * cScale, CARD_H * cScale);
      gl.uniform1f(cardU("uFocal"), focal);
      gl.uniform1f(cardU("uAspect"), width / height);
      gl.uniform1f(cardU("uFinite"), settings.current.finite ? 1 : 0);
      gl.uniform1f(cardU("uZoom"), zoom);
      gl.uniform1f(cardU("uCenterYOffset"), settings.current.centerYOffset ?? 0);
      gl.uniform3fv(cardU("uBackground"), background);
      gl.uniform1i(cardU("uMap"), 0);
      gl.uniform1f(cardU("uEntryScale"), 9.5);
      gl.uniform1f(cardU("uEntryAspect"), ratio);
      gl.activeTexture(gl.TEXTURE0);

      for (let i = 0; i < count; i++) {
        const card = cards[i];
        if (!card.texture) continue;
        gl.bindTexture(gl.TEXTURE_2D, card.texture);
        gl.uniform1f(cardU("uIndex"), i);
        gl.uniform1f(cardU("uHover"), hover[i]);
        gl.uniform1f(cardU("uDim"), dim[i]);
        gl.uniform1f(cardU("uEntry"), entryOf[i]);
        gl.uniform1f(cardU("uZoom"), zoom);
        gl.uniform2f(
          cardU("uImageRatio"),
          card.aspect < ratio ? 1 : ratio / card.aspect,
          card.aspect < ratio ? card.aspect / ratio : 1,
        );
        gl.drawArrays(gl.TRIANGLES, 0, cardVertexCount);
      }
      gl.disable(gl.DEPTH_TEST);

      // --- pass two: the blur chain ---------------------------------------
      gl.useProgram(blurProgram);
      gl.uniform1i(blurU("uMap"), 0);
      gl.uniform1f(blurU("uSpread"), 4.5);
      let source = sceneTex;
      for (let i = 0; i < 4; i++) {
        const w = Math.max(1, canvas.width >> (i + 1));
        const h = Math.max(1, canvas.height >> (i + 1));
        gl.bindFramebuffer(gl.FRAMEBUFFER, blurFbos[i]);
        gl.viewport(0, 0, w, h);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, source);
        gl.uniform2f(blurU("uTexel"), 1 / w, 1 / h);
        drawQuad();
        source = blurTex[i];
      }

      // --- pass three: the composite --------------------------------------
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(compositeProgram);
      const bound = [sceneTex, metaTex, ...blurTex];
      const names = ["uScene", "uMeta", "uBlur1", "uBlur2", "uBlur3", "uBlur4"];
      bound.forEach((tex, unit) => {
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.uniform1i(compositeU(names[unit]), unit);
      });
      gl.uniform2f(compositeU("uResolution"), canvas.width, canvas.height);
      gl.uniform3fv(compositeU("uBackground"), background);
      gl.uniform3fv(compositeU("uAccent"), accentRgb);
      gl.uniform1f(compositeU("uFocusSize"), band);
      gl.uniform1f(compositeU("uDitherScale"), cellPx);
      gl.uniform1f(compositeU("uEntryScale"), 9.5);
      gl.uniform1f(compositeU("uZoom"), zoom);
      drawQuad();
      gl.activeTexture(gl.TEXTURE0);
    };
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      if (!isScrollControlled) {
        canvas.removeEventListener("wheel", onWheel);
      }
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("pointerleave", onLeave);
      for (const image of images) image.onload = null;
      for (const card of cards)
        if (card.texture) gl.deleteTexture(card.texture);
      gl.deleteTexture(sceneTex);
      gl.deleteTexture(metaTex);
      blurTex.forEach((tex) => gl.deleteTexture(tex));
      blurFbos.forEach((fbo) => gl.deleteFramebuffer(fbo));
      gl.deleteFramebuffer(sceneFbo);
      gl.deleteRenderbuffer(depth);
      gl.deleteBuffer(cardBuffer);
      gl.deleteBuffer(quadBuffer);
      gl.deleteVertexArray(cardMesh);
      gl.deleteVertexArray(quad);
      gl.deleteProgram(cardProgram);
      gl.deleteProgram(blurProgram);
      gl.deleteProgram(compositeProgram);
    };
    // `sources` stands in for `items`: the loop owns the textures, so it must
    // rebuild when the pictures change and must not when a label does.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sources, count, reduced, playEntry]);

  // No WebGL2 - a blank rectangle is the one outcome worse than no effect. The
  // helix without its shader is still the work: a native snap scroller of the
  // same pictures, in the same order.
  if (!supported) {
    return (
      <section
        ref={sectionRef}
        aria-roledescription="carousel"
        aria-label={brand ?? "Gallery"}
        className={cn(
          "relative h-full min-h-[24rem] w-full bg-[#FAFAF7] text-[#14264A]",
          className,
        )}
        {...props}
      >
        <ul className="flex h-full snap-y snap-mandatory flex-col items-center gap-3 overflow-y-auto py-[6%]">
          {items.map((entry) => {
            const resolved = resolveLocalWebpAndDimensions(entry.image);
            return (
              <li key={entry.image} className="w-[62%] shrink-0 snap-center">
                <picture className="block w-full">
                  {resolved.webpSrc && (
                    <source srcSet={resolved.webpSrc} type="image/webp" />
                  )}
                  <img
                    src={entry.image}
                    alt={entry.title}
                    width={resolved.width ?? 1200}
                    height={resolved.height ?? 896}
                    loading="lazy"
                    decoding="async"
                    className="w-full object-cover"
                    style={{ aspectRatio: cardRatio }}
                  />
                </picture>
              </li>
            );
          })}
        </ul>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label={brand ?? "Gallery"}
      className={cn(
        "relative h-full min-h-[24rem] w-full overflow-hidden bg-transparent text-[#14264A] select-none",
        className,
      )}
      {...props}
    >
      <canvas
        ref={canvasRef}
        tabIndex={0}
        role="listbox"
        aria-label={brand ?? "Gallery"}
        aria-activedescendant={`dither-helix-${active}`}
        className="absolute inset-0 h-full w-full cursor-grab touch-pan-x bg-transparent text-inherit outline-none focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current active:cursor-grabbing"
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") step.current(1);
          else if (event.key === "ArrowUp") step.current(-1);
          else return;
          event.preventDefault();
        }}
      />

      {/* Everything visible is painted into the canvas, so assistive technology
          and keyboard users receive this equivalent instead: the same entries in
          the same sequence. */}
      <ul className="sr-only">
        {items.map((item, i) => (
          <li
            key={item.image}
            id={`dither-helix-${i}`}
            role="option"
            aria-selected={i === active}
          >
            {item.title}
          </li>
        ))}
      </ul>

      {!hideHud && brand ? (
        <div className="pointer-events-none absolute top-[6%] left-[5%] text-xs font-semibold uppercase tracking-[0.2em] opacity-80">
          {brand}
        </div>
      ) : null}

      {!hideHud ? (
        <>
          <div className="pointer-events-none absolute bottom-[7%] left-[5%] font-display text-xl sm:text-2xl leading-none font-semibold tracking-tight">
            {items[active]?.title}
          </div>

          <div className="pointer-events-none absolute right-[5%] bottom-[7%] text-sm font-medium tabular-nums opacity-70">
            {String(active + 1).padStart(2, "0")}
            <span className="opacity-50">
              {" "}
              / {String(count).padStart(2, "0")}
            </span>
          </div>
        </>
      ) : null}
    </section>
  );
}

export default DitherHelixCarousel;
