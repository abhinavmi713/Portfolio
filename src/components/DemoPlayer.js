"use client";

import { useEffect, useRef, useState } from "react";
import { demos } from "@/data/demos";

const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

function DemoDialog({ slug, title, onClose }) {
  const demo = demos[slug];
  const dialog = useRef(null);
  const video = useRef(null);
  const [current, setCurrent] = useState(0);
  // Phones get the app-only cut (the caption panel is unreadable that small), with subtitles on.
  const [mobile] = useState(() => typeof window !== "undefined" && window.matchMedia("(max-width: 760px)").matches);

  useEffect(() => {
    dialog.current?.showModal();
    video.current?.play().catch(() => {});
  }, []);

  const chapterIndex = demo.chapters.findLastIndex((c) => c.t <= current + 0.25);
  const jump = (t) => {
    video.current.currentTime = t;
    video.current.play().catch(() => {});
  };

  return (
    <dialog ref={dialog} className="demo-dialog" aria-label={`${title} demo video`} onClose={onClose} onClick={(e) => e.target === dialog.current && dialog.current.close()}>
      <div className="dd-head">
        <div>
          <div className="kicker">Demo · {fmt(demo.duration)}</div>
          <h2 className="dd-title">{title}</h2>
        </div>
        <button className="iconbtn" type="button" onClick={() => dialog.current.close()} aria-label="Close demo">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
      <div className="dd-body">
        <div className="dd-video">
          <video
            ref={video}
            controls
            playsInline
            preload="metadata"
            src={mobile ? demo.mobileSrc : demo.src}
            onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
          >
            <track kind="subtitles" src={demo.subtitles} srcLang="en" label="English" default={mobile} />
          </video>
        </div>
        <ol className="dd-chapters" aria-label="Chapters">
          {demo.chapters.map((c, i) => (
            <li key={c.t}>
              <button type="button" aria-current={i === chapterIndex ? "true" : undefined} onClick={() => jump(c.t)}>
                <span className="dd-t">{fmt(c.t)}</span>
                <span>{c.title}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </dialog>
  );
}

// "Watch demo" trigger. variant="overlay" renders the big play button over a screenshot.
export default function DemoPlayer({ slug, title, variant = "button" }) {
  const [open, setOpen] = useState(false);
  const demo = demos[slug];
  if (!demo) return null;

  return (
    <>
      {variant === "overlay" ? (
        <button className="play-overlay" type="button" onClick={() => setOpen(true)} aria-label={`Watch the ${title} demo (${fmt(demo.duration)})`}>
          <span className="play-ring" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
          </span>
          <span className="play-label">Watch demo · {fmt(demo.duration)}</span>
        </button>
      ) : (
        <button className="act act-demo" type="button" onClick={() => setOpen(true)}>
          <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
          Watch demo <span className="act-meta">{fmt(demo.duration)}</span>
        </button>
      )}
      {open && <DemoDialog slug={slug} title={title} onClose={() => setOpen(false)} />}
    </>
  );
}
