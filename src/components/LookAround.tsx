"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";

const VERTEX = `#version 300 es
in vec2 p; out vec2 v; void main(){ v = p; gl_Position = vec4(p, 0., 1.); }`;

/* Each pixel is a ray from the drone; its direction picks the point on the flat 360 picture. */
const FRAGMENT = `#version 300 es
precision highp float;
in vec2 v; out vec4 color;
uniform sampler2D picture; uniform vec2 look; uniform vec2 size;
void main(){
  vec3 d = normalize(vec3(v * size, 1.));
  float c = cos(look.y), s = sin(look.y);
  d = vec3(d.x, d.y * c + d.z * s, d.z * c - d.y * s);
  float yaw = atan(d.x, d.z) + look.x;
  color = textureLod(picture, vec2(yaw / 6.2831853 + .5, .5 - asin(clamp(d.y, -1., 1.)) / 3.1415927), 0.);
}`;

const REDUCED = "(prefers-reduced-motion: reduce)";
function watchReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const MAX_PITCH = 1.3;
const DRIFT = 0.05; // radians a second

type Props = {
  src: string;
  /* About 5760px wide, for phones. */
  smallSrc: string;
  /* Flat still of the opening view; stays up until the 360 picture is ready, or if it can't run. */
  still: string;
  alt: string;
  title: string;
  location: string;
  /* Opening direction in degrees. */
  yaw?: number;
  pitch?: number;
};

export default function LookAround({ src, smallSrc, still, alt, title, location, yaw = 0, pitch = 0 }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const look = useRef({ x: (yaw * Math.PI) / 180, y: (pitch * Math.PI) / 180 });
  const drifting = useRef(false);
  const from = useRef({ x: 0, y: 0 });
  const redraw = useRef<() => void>(() => {});
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  const [touched, setTouched] = useState(false);
  const reduced = useSyncExternalStore(
    watchReducedMotion,
    () => window.matchMedia(REDUCED).matches,
    () => true,
  );
  const [choice, setChoice] = useState<boolean | null>(null);
  const moving = choice ?? !reduced;

  useEffect(() => {
    drifting.current = moving;
    redraw.current();
  }, [moving]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = canvas.current;
    const frameBox = box.current;
    if (!near || !el || !frameBox) return;
    const gl = el.getContext("webgl2", { antialias: false });
    if (!gl) return;

    const program = gl.createProgram();
    for (const [type, code] of [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, FRAGMENT],
    ] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, code);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const corner = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
    const lookAt = gl.getUniformLocation(program, "look");
    const sizeAt = gl.getUniformLocation(program, "size");

    let frame = 0;
    let last = 0;
    let loaded = false;
    let onScreen = false;
    let cancelled = false;

    const draw = (now: number) => {
      frame = 0;
      if (!loaded || cancelled) return;
      if (drifting.current && onScreen) {
        if (last) look.current.x += DRIFT * Math.min(0.1, (now - last) / 1000);
        last = now;
        frame = requestAnimationFrame(draw);
      } else {
        last = 0;
      }
      const ratio = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 3 : 2);
      const w = Math.round(el.clientWidth * ratio);
      const h = Math.round(el.clientHeight * ratio);
      if (el.width !== w || el.height !== h) {
        el.width = w;
        el.height = h;
        gl.viewport(0, 0, w, h);
      }
      const half = viewHalfWidth(w / h);
      gl.uniform2f(sizeAt, half, (half * h) / w);
      gl.uniform2f(lookAt, look.current.x, look.current.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    redraw.current = ask;

    const max = gl.getParameter(gl.MAX_TEXTURE_SIZE);
    const big = max >= 8192 && window.innerWidth >= 768;
    const picture = new window.Image();
    picture.src = big ? src : smallSrc;
    const show = () => {
      if (cancelled) return;
      /* Older graphics chips can't hold the full picture, so shrink it to fit. */
      let pixels: TexImageSource = picture;
      if (picture.width > max) {
        const fit = document.createElement("canvas");
        fit.width = max;
        fit.height = max / 2;
        fit.getContext("2d")!.drawImage(picture, 0, 0, max, max / 2);
        pixels = fit;
      }
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, pixels);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      loaded = true;
      ask();
      setReady(true);
    };
    /* Unpacks off to the side first, so the page doesn't stutter. A failure leaves the still up. */
    picture.decode().then(show, () => {});

    const lost = (e: Event) => {
      e.preventDefault();
      loaded = false;
      setReady(false);
    };
    el.addEventListener("webglcontextlost", lost);
    const visible = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      ask();
    });
    visible.observe(frameBox);
    const resized = new ResizeObserver(ask);
    resized.observe(frameBox);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      redraw.current = () => {};
      visible.disconnect();
      resized.disconnect();
      el.removeEventListener("webglcontextlost", lost);
    };
  }, [near, src, smallSrc]);

  const turn = (dx: number, dy: number) => {
    const next = look.current;
    next.x += dx;
    next.y = Math.max(-MAX_PITCH, Math.min(MAX_PITCH, next.y + dy));
    setChoice(false);
    setTouched(true);
    redraw.current();
  };

  return (
    <figure>
      <div
        ref={box}
        role="group"
        tabIndex={0}
        aria-label={`${alt} Drag, or use the arrow keys, to look around.`}
        className="relative aspect-[4/5] w-full cursor-grab touch-pan-y select-none overflow-hidden rounded-2xl bg-[#14100c] active:cursor-grabbing sm:aspect-video"
        onPointerDown={(e) => {
          if (e.button !== 0 || !e.isPrimary) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          from.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerMove={(e) => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
          const w = e.currentTarget.clientWidth;
          const step = (2 * Math.atan(viewHalfWidth(w / e.currentTarget.clientHeight))) / w;
          turn((from.current.x - e.clientX) * step, (e.clientY - from.current.y) * step);
          from.current = { x: e.clientX, y: e.clientY };
        }}
        onKeyDown={(e) => {
          const by = { ArrowLeft: [-0.15, 0], ArrowRight: [0.15, 0], ArrowUp: [0, 0.12], ArrowDown: [0, -0.12] }[e.key];
          if (!by || e.target !== e.currentTarget) return;
          e.preventDefault();
          turn(by[0], by[1]);
        }}
      >
        <Image src={still} alt="" fill sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover" draggable={false} />
        <canvas
          ref={canvas}
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
        />
        {ready && (
          <>
            <span
              className={`pointer-events-none absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-3 whitespace-nowrap rounded-full bg-black/55 px-5 py-3 text-sm font-medium text-fg transition-opacity duration-500 ${touched ? "opacity-0" : "opacity-100"}`}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 8l-4 4 4 4M17 8l4 4-4 4M3 12h18" />
              </svg>
              Drag to look around
            </span>
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => setChoice(!moving)}
              aria-label={moving ? "Pause the slow turn" : "Turn slowly on its own"}
              className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-fg transition-colors hover:bg-fg hover:text-bg"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                {moving ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5v14l11-7z" />}
              </svg>
            </button>
          </>
        )}
      </div>
      <figcaption className="mt-4 text-sm">
        <span className="font-medium text-fg">{title}</span>
        <span className="ml-2 text-fg-faint">{location}</span>
      </figcaption>
    </figure>
  );
}

/* Half the width of the view at distance 1: about 90 degrees across on a computer, 70 on a phone. */
function viewHalfWidth(shape: number) {
  return Math.tan(((shape > 1 ? 90 : 70) * Math.PI) / 360);
}
