import { useEffect, useRef, useState } from 'react';

/*
  A 16 by 19 string bed you can pluck. Dragging across it (or moving the mouse over it)
  sets off the strings you cross. Tension changes how fast and how long they ring, and the
  pitch if sound is on. Nothing moves until the visitor touches it.
*/
const MAINS = 16;
const CROSSES = 19;
const TENSION = { min: 40, max: 65, start: 55 };
const REST = 0.12; // px of movement below which a string counts as still

const cssVar = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

/** Strings are spread evenly inside the head and clipped to its ellipse. */
function layout(width, height) {
  const head = { cx: width / 2, cy: height / 2, rx: width / 2 - 12, ry: height / 2 - 12 };
  const inner = { rx: head.rx - 5, ry: head.ry - 5 };
  const strings = [];
  for (let i = 0; i < MAINS; i += 1) {
    const offset = ((i + 0.5) / MAINS - 0.5) * 2 * 0.93 * inner.rx;
    const half = inner.ry * Math.sqrt(1 - (offset / inner.rx) ** 2);
    strings.push({ vertical: true, at: head.cx + offset, from: head.cy - half, to: head.cy + half, swing: 0, phase: 0, pluck: head.cy });
  }
  for (let i = 0; i < CROSSES; i += 1) {
    const offset = ((i + 0.5) / CROSSES - 0.5) * 2 * 0.93 * inner.ry;
    const half = inner.rx * Math.sqrt(1 - (offset / inner.ry) ** 2);
    strings.push({ vertical: false, at: head.cy + offset, from: head.cx - half, to: head.cx + half, swing: 0, phase: 0, pluck: head.cx });
  }
  return { head, strings };
}

/** How far a string is pulled aside at a point along its length. */
function bend(string, along) {
  if (!string.swing || along <= string.from || along >= string.to) return 0;
  const peak = Math.min(string.to - 1, Math.max(string.from + 1, string.pluck));
  const share = along < peak ? (along - string.from) / (peak - string.from) : (string.to - along) / (string.to - peak);
  return string.swing * Math.cos(string.phase) * Math.sin((share * Math.PI) / 2);
}

function trace(context, string, from, to) {
  context.beginPath();
  for (let along = from; ; along = Math.min(to, along + 6)) {
    const across = string.at + bend(string, along);
    if (string.vertical) context.lineTo(across, along);
    else context.lineTo(along, across);
    if (along >= to) break;
  }
  context.stroke();
}

function draw(context, scene, colors) {
  const { head, strings } = scene;
  const mains = strings.slice(0, MAINS);
  const crosses = strings.slice(MAINS);
  context.clearRect(0, 0, context.canvas.width, context.canvas.height);
  context.lineCap = 'butt';

  const stroke = (string, from, to) => {
    context.strokeStyle = colors.ground;
    context.lineWidth = 3.75;
    trace(context, string, from, to);
    context.strokeStyle = Math.abs(string.swing) > REST ? colors.lit : colors.string;
    context.lineWidth = 1.9;
    trace(context, string, from, to);
  };
  mains.forEach((string) => stroke(string, string.from, string.to));
  crosses.forEach((string) => stroke(string, string.from, string.to));
  // The weave: at every other crossing the main passes back over the cross.
  mains.forEach((main, i) => crosses.forEach((cross, j) => {
    if ((i + j) % 2) return;
    if (cross.at - 6 < main.from || cross.at + 6 > main.to || main.at < cross.from || main.at > cross.to) return;
    stroke(main, cross.at - 5, cross.at + 5);
  }));

  context.beginPath();
  context.ellipse(head.cx, head.cy, head.rx, head.ry, 0, 0, Math.PI * 2);
  context.strokeStyle = colors.frame;
  context.lineWidth = 11;
  context.stroke();
}

export default function StringBed() {
  const canvas = useRef(null);
  const engine = useRef(null);
  const [tension, setTension] = useState(TENSION.start);
  const [sound, setSound] = useState(false);
  const settings = useRef({ tension, sound });

  useEffect(() => {
    settings.current = { tension, sound };
  }, [tension, sound]);

  useEffect(() => {
    const element = canvas.current;
    const context = element.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let scene;
    let colors;
    let frame = 0;
    let last = 0;
    let audio;
    let lastNote = 0;
    let pointer = null;

    const paint = () => draw(context, scene, colors);

    const measure = () => {
      const { width, height } = element.getBoundingClientRect();
      if (!width) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      element.width = width * ratio;
      element.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      colors = { ground: cssVar('--wash'), string: cssVar('--ink'), lit: cssVar('--accent'), frame: cssVar('--accent') };
      scene = layout(width, height);
      paint();
    };

    const tick = (now) => {
      const seconds = Math.min(0.04, (now - last) / 1000);
      last = now;
      const pull = settings.current.tension / TENSION.start;
      let moving = false;
      scene.strings.forEach((string) => {
        if (!string.swing) return;
        string.phase += seconds * 62 * Math.sqrt(pull);
        string.swing *= Math.exp(-seconds * 3.4 * pull);
        if (string.swing < REST) string.swing = 0;
        else moving = true;
      });
      paint();
      frame = moving ? requestAnimationFrame(tick) : 0;
    };

    const note = (string) => {
      const now = performance.now();
      if (!settings.current.sound || now - lastNote < 45) return;
      lastNote = now;
      audio ??= new AudioContext();
      audio.resume();
      const share = (string.to - string.from) / (string.vertical ? scene.head.ry * 2 : scene.head.rx * 2);
      const tone = audio.createOscillator();
      const volume = audio.createGain();
      tone.type = 'triangle';
      tone.frequency.value = (430 * Math.sqrt(settings.current.tension / TENSION.start)) / Math.max(0.45, share);
      volume.gain.setValueAtTime(0.09, audio.currentTime);
      volume.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.28);
      tone.connect(volume).connect(audio.destination);
      tone.start();
      tone.stop(audio.currentTime + 0.3);
    };

    const pluck = (string, along, strength) => {
      note(string);
      if (still.matches) return;
      const slack = TENSION.start / settings.current.tension;
      string.swing = Math.min(9, Math.max(string.swing, 2.5 + strength * 0.35) * slack);
      string.phase = 0;
      string.pluck = along;
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const move = (event) => {
      const box = element.getBoundingClientRect();
      const next = { x: event.clientX - box.left, y: event.clientY - box.top };
      if (pointer) {
        const strength = Math.hypot(next.x - pointer.x, next.y - pointer.y);
        scene.strings.forEach((string) => {
          const [a, b, along] = string.vertical ? [pointer.x, next.x, next.y] : [pointer.y, next.y, next.x];
          if ((a - string.at) * (b - string.at) < 0 && along > string.from && along < string.to) pluck(string, along, strength);
        });
      }
      pointer = next;
    };
    const leave = () => { pointer = null; };

    engine.current = {
      strum: () => pluck(scene.strings[Math.floor(MAINS / 2)], scene.head.cy, 14),
    };

    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(element);
    const theme = new MutationObserver(measure);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    element.addEventListener('pointermove', move);
    element.addEventListener('pointerleave', leave);
    element.addEventListener('pointerup', leave);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      theme.disconnect();
      element.removeEventListener('pointermove', move);
      element.removeEventListener('pointerleave', leave);
      element.removeEventListener('pointerup', leave);
      audio?.close();
    };
  }, []);

  return (
    <div className="mx-auto w-full max-w-[21rem]">
      <canvas ref={canvas} role="img" aria-label="A strung tennis racket head" className="block aspect-[4/5] w-full touch-pan-y" />
      <p className="mt-4 text-center">Drag across the strings.</p>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <label className="flex min-h-[2.75rem] grow items-center gap-3">
          <span className="w-[8.25rem] shrink-0">Tension: <span className="font-semibold tabular-nums">{tension} lb</span></span>
          <input
            type="range"
            min={TENSION.min}
            max={TENSION.max}
            value={tension}
            onChange={(event) => {
              const value = Number(event.target.value);
              settings.current = { ...settings.current, tension: value };
              setTension(value);
              engine.current?.strum();
            }}
            className="min-w-0 grow accent-[var(--accent)]"
          />
        </label>
        <label className="flex min-h-[2.75rem] items-center gap-2">
          <input type="checkbox" checked={sound} onChange={(event) => setSound(event.target.checked)} className="h-5 w-5 accent-[var(--accent)]" />
          Sound
        </label>
      </div>
    </div>
  );
}
