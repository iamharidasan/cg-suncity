"use client";

import { useEffect, useRef, useState } from "react";

const videos = [
  { id: "7LhpmxBY0hA", title: "Walkthrough" },
  { id: "ttq5Xz0aK8I", title: "Top Reasons to Buy" },
  { id: "zPMpGw3pZAM", title: "3 BHK Model House" },
  { id: "12km_v1hgYk", title: "2 BHK Model House" },
  { id: "j6-I2UhDcI0", title: "Interiors" },
  { id: "8789q7V60G0", title: "Route Map" },
  { id: "1eIhU5GKrSA", title: "Floorwise View" },
];

function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
      aria-hidden="true" className={back ? "rotate-180" : undefined}>
      <path d="M2 12h19m-7-7 7 7-7 7" />
    </svg>
  );
}

export function VideoGallery() {
  const track = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState<(typeof videos)[number] | null>(null);
  const [position, setPosition] = useState({ start: 0, visible: 3 });

  useEffect(() => {
    const rail = track.current!;
    function measure() {
      const step = rail.children[1].getBoundingClientRect().left - rail.children[0].getBoundingClientRect().left;
      if (!step) return;
      const visible = Math.round(rail.clientWidth / step);
      const start = Math.max(0, Math.min(videos.length - visible, Math.round(rail.scrollLeft / step)));
      setPosition((prev) => prev.start === start && prev.visible === visible ? prev : { start, visible });
    }
    const observer = new ResizeObserver(measure);
    observer.observe(rail);
    observer.observe(rail.children[0]);
    rail.addEventListener("scroll", measure);
    return () => {
      observer.disconnect();
      rail.removeEventListener("scroll", measure);
    };
  }, []);

  function slide(direction: number) {
    const rail = track.current!;
    const target = rail.children[position.start + direction] as HTMLElement | undefined;
    if (target) rail.scrollTo({ left: target.offsetLeft });
  }

  return (
    <section id="videos" aria-labelledby="videos-title" className="section-space bg-white">
      <div className="shell" data-reveal>
        <div className="section-heading mx-auto text-center">
          <div className="heading-ornament flex items-center justify-center" aria-hidden="true">
            <i /><img src="/media/piller.svg" alt="" width="52" height="30" /><i />
          </div>
          <h2 id="videos-title" className="font-light">Project <span className="text-brass">Videos</span></h2>
        </div>
        <div ref={track} className="video-track relative grid grid-flow-col" role="group" aria-label="Project video slider">
          {videos.map((video, index) => (
            <button key={video.id} type="button" className="video-slide text-left" aria-haspopup="dialog"
              aria-label={`Play ${video.title}`} onClick={() => {
                setPlaying(video);
                dialog.current?.showModal();
              }}>
              <span className="video-preview relative grid aspect-video place-items-center overflow-hidden">
                <img src={`/media/videos/${video.id}.jpg`} alt="" loading="lazy" width="1280" height="720"
                  className="absolute inset-0 size-full object-cover" />
                <span className="video-play relative grid place-items-center rounded-full">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M7 4v16l13-8z" />
                  </svg>
                </span>
              </span>
              <span className="video-caption flex items-center">
                <span aria-hidden="true">0{index + 1}</span>{video.title}
              </span>
            </button>
          ))}
        </div>
        <div className="video-nav flex items-center gap-3">
          <div className="mr-3 h-px flex-1 bg-rule" aria-hidden="true">
            <div className="video-progress bg-brass" style={{
              width: `${position.visible / videos.length * 100}%`,
              transform: `translateX(${position.start / position.visible * 100}%)`,
            }} />
          </div>
          <span className="sr-only" aria-live="polite">
            Showing videos {position.start + 1} to {position.start + position.visible} of {videos.length}
          </span>
          <button type="button" aria-label="Previous video" disabled={position.start === 0} onClick={() => slide(-1)}>
            <Arrow back />
          </button>
          <button type="button" aria-label="Next video" disabled={position.start + position.visible >= videos.length} onClick={() => slide(1)}>
            <Arrow />
          </button>
        </div>
      </div>
      <dialog className="video-dialog" ref={dialog} aria-label={playing?.title ?? "Project video"}
        onClose={() => setPlaying(null)} onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}>
        <div className="video-toolbar flex items-center justify-between gap-3">
          {playing && (
            <a href={`https://www.youtube.com/watch?v=${playing.id}`} target="_blank" rel="noopener noreferrer"
              aria-label={`Watch ${playing.title} on YouTube`} className="hover:underline">
              {playing.title} <span aria-hidden="true" className="text-brass-soft">↗</span>
            </a>
          )}
          <button type="button" aria-label="Close video" onClick={() => dialog.current?.close()}>
            <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="m5 5 14 14M19 5 5 19" />
            </svg>
          </button>
        </div>
        {playing && (
          <iframe className="aspect-video w-full" title={playing.title}
            src={`https://www.youtube-nocookie.com/embed/${playing.id}?autoplay=1&playsinline=1&rel=0`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin" />
        )}
      </dialog>
    </section>
  );
}
