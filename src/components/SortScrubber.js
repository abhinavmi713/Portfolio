"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const INPUT = [5, 2, 8, 1, 9, 3, 7, 4];

// Records bubble sort as a list of frames, the same idea as AlgoVerse's tracer:
// run once, then scrub to any step instantly.
function trace(values) {
  const items = values.map((v, id) => ({ id, v }));
  const frames = [{ order: items.map((x) => x.id), active: [], done: 0, note: "Start: 8 unsorted values" }];
  const a = [...items];
  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < a.length - 1 - i; j++) {
      const swap = a[j].v > a[j + 1].v;
      frames.push({ order: a.map((x) => x.id), active: [a[j].id, a[j + 1].id], done: i, note: `compare ${a[j].v} and ${a[j + 1].v}` });
      if (swap) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        frames.push({ order: a.map((x) => x.id), active: [a[j].id, a[j + 1].id], done: i, note: `swap: ${a[j + 1].v} moves right` });
      }
    }
  }
  frames.push({ order: a.map((x) => x.id), active: [], done: a.length, note: "Sorted" });
  return { items, frames };
}

export default function SortScrubber() {
  const { items, frames } = useMemo(() => trace(INPUT), []);
  const [k, setK] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible) return;
    const id = setInterval(() => setK((s) => (s + 1) % frames.length), 650);
    return () => clearInterval(id);
  }, [playing, visible, frames.length]);

  const f = frames[k];
  const n = items.length;

  return (
    <div className="demo" ref={ref} role="group" aria-label="Bubble sort, step by step">
      <div className="sorter" aria-hidden="true">
        {items.map((it) => {
          const pos = f.order.indexOf(it.id);
          const state = f.active.includes(it.id) ? "on" : pos >= n - f.done ? "done" : "idle";
          return (
            <div
              key={it.id}
              className="sbar"
              data-state={state}
              style={{ transform: `translateX(${pos * 100}%)`, width: `${100 / n}%` }}
            >
              <i style={{ height: `${(it.v / 9) * 100}%` }} />
              <span>{it.v}</span>
            </div>
          );
        })}
      </div>
      <div className="scrub">
        <button className="cbtn" type="button" onClick={() => setPlaying((p) => !p)}>{playing ? "pause" : "play"}</button>
        <label className="sr-only" htmlFor="scrub-in">Step</label>
        <input
          id="scrub-in"
          type="range"
          min="0"
          max={frames.length - 1}
          value={k}
          onChange={(e) => {
            setPlaying(false);
            setK(Number(e.target.value));
          }}
        />
        <span className="mono" style={{ fontSize: 12, minWidth: 48, textAlign: "right" }}>{k}/{frames.length - 1}</span>
      </div>
      <div className="sync-cap" aria-live={playing ? "off" : "polite"}>{f.note}</div>
    </div>
  );
}
