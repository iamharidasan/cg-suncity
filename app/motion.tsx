"use client";

import { useEffect, useRef } from "react";
import { moments } from "./estate";

const compactQuery = "(max-width: 760px), (pointer: coarse)";
const reducedQuery = "(prefers-reduced-motion: reduce)";

const clamp = (value: number) => Math.min(1, Math.max(0, value));

function fadeBetween(position: number, enter: number, full: number, leave: number, end: number) {
  return clamp((position - enter) / (full - enter)) * clamp((end - position) / (end - leave));
}

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const chapters = useRef<(HTMLElement | null)[]>([]);
  const cue = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = section.current;
    const player = video.current;
    const frame = stage.current;
    if (!wrapper || !player || !frame) return;

    const compact = window.matchMedia(compactQuery);
    const reduced = window.matchMedia(reducedQuery);
    let tick = 0;

    function update() {
      tick = 0;
      if (!wrapper || !player || !frame) return;
      const travel = wrapper.offsetHeight - frame.offsetHeight;
      const progress = travel > 0 && !reduced.matches ? clamp(-wrapper.getBoundingClientRect().top / travel) : 0;

      const opacity = [
        1 - clamp((progress - 0.2) / 0.1),
        fadeBetween(progress, 0.4, 0.5, 0.63, 0.71),
        clamp((progress - 0.77) / 0.08),
      ];

      chapters.current.forEach((chapter, index) => {
        if (!chapter) return;
        chapter.style.opacity = String(opacity[index]);
        chapter.style.setProperty("--chapter-shift", `${(1 - opacity[index]) * (index === 0 ? -24 : 24)}px`);
      });
      if (cue.current) cue.current.style.opacity = String(1 - clamp(progress / 0.05));

      if (!reduced.matches && player.readyState >= 1 && Number.isFinite(player.duration) && !player.seeking) {
        const target = progress * (player.duration - 0.05);
        if (Math.abs(player.currentTime - target) > 0.026) player.currentTime = target;
      }
    }

    function schedule() {
      if (!tick) tick = requestAnimationFrame(update);
    }

    function setVideo() {
      if (!player || !wrapper) return;
      wrapper.dataset.compact = String(compact.matches);
      if (reduced.matches) {
        player.removeAttribute("src");
        player.load();
      } else {
        player.src = compact.matches ? "/media/hero-mobile.mp4" : "/media/hero-desktop.mp4";
      }
      schedule();
    }

    setVideo();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    player.addEventListener("loadeddata", schedule);
    player.addEventListener("seeked", schedule);
    compact.addEventListener("change", setVideo);
    reduced.addEventListener("change", setVideo);

    return () => {
      cancelAnimationFrame(tick);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      player.removeEventListener("loadeddata", schedule);
      player.removeEventListener("seeked", schedule);
      compact.removeEventListener("change", setVideo);
      reduced.removeEventListener("change", setVideo);
    };
  }, []);

  return (
    <section ref={section} id="hero" className="film">
      <div ref={stage} className="film-stage sticky top-0 isolate overflow-hidden">
        <video
          ref={video}
          className="absolute inset-0 h-full w-full object-cover object-bottom"
          poster="/media/hero-poster.jpg"
          muted
          playsInline
          preload="auto"
          aria-label="Walkthrough film of Hiranandani Maitri Park"
        />
        <div className="film-scrim pointer-events-none absolute inset-0" />
        <h1
          ref={(el) => {
            chapters.current[0] = el;
          }}
          className="film-chapter"
        >
          <span>The Greatest Living Experience</span>
        </h1>
        <h2
          ref={(el) => {
            chapters.current[1] = el;
          }}
          className="film-chapter film-later"
        >
          <span>Life Gathers At The Clubhouse</span>
        </h2>
        <h2
          ref={(el) => {
            chapters.current[2] = el;
          }}
          className="film-chapter film-later film-finale"
        >
          <span>
            THE LIFE THAT YOU WILL GET HERE, YOU WILL NOT GET ANYWHERE ELSE!
            <span className="film-lockup">
              <img src="/media/header-logo-suncity.png" alt="Casagrand Suncity Phase 3" />
              <i aria-hidden="true" />
              <em>Phase 3</em>
            </span>
          </span>
        </h2>
        <div ref={cue} className="film-cue absolute flex items-center" aria-hidden="true">
          <span>Scroll to Explore</span>
          <i />
        </div>
      </div>
    </section>
  );
}

export function Gallery() {
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const progressBar = useRef<HTMLElement>(null);

  useEffect(() => {
    const area = section.current;
    const scroller = viewport.current;
    const frames = track.current;
    const bar = progressBar.current;
    if (!area || !scroller || !frames || !bar) return;

    const compact = window.matchMedia(compactQuery);
    const reduced = window.matchMedia(reducedQuery);
    let tick = 0;
    let distance = 0;

    function update() {
      tick = 0;
      if (!area || !scroller || !frames || !bar) return;

      const swipe = compact.matches || reduced.matches;
      const offset = swipe ? scroller.scrollLeft : clamp(-area.getBoundingClientRect().top / Math.max(1, distance)) * distance;
      frames.style.transform = swipe ? "" : `translate3d(${-offset}px, 0, 0)`;
      bar.style.transform = `scaleX(${distance > 0 ? clamp(offset / distance) : 0})`;
    }

    function schedule() {
      if (!tick) tick = requestAnimationFrame(update);
    }

    function measure() {
      if (!area || !scroller || !frames) return;
      const swipe = compact.matches || reduced.matches;
      area.dataset.swipe = String(swipe);
      if (!swipe) scroller.scrollLeft = 0;
      distance = Math.max(0, frames.offsetWidth - scroller.clientWidth);
      area.style.setProperty("--gallery-distance", `${swipe ? 0 : distance}px`);
      schedule();
    }

    const observer = new ResizeObserver(measure);
    observer.observe(scroller);
    observer.observe(frames);
    window.addEventListener("scroll", schedule, { passive: true });
    scroller.addEventListener("scroll", schedule, { passive: true });
    compact.addEventListener("change", measure);
    reduced.addEventListener("change", measure);
    measure();

    return () => {
      cancelAnimationFrame(tick);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      scroller.removeEventListener("scroll", schedule);
      compact.removeEventListener("change", measure);
      reduced.removeEventListener("change", measure);
    };
  }, []);

  return (
    <section ref={section} id="gallery" className="gallery" aria-label="Estate gallery">
      <div className="gallery-stage relative">
        <div ref={viewport} className="gallery-viewport" tabIndex={0} aria-label="Estate photographs">
          <div ref={track} className="gallery-track flex w-max items-center">
            {moments.map(([title, description, image, width, height]) => (
              <figure className="gallery-frame shrink-0" key={title}>
                <div className="gallery-image overflow-hidden">
                  <img
                    src={`/media/${image}`}
                    alt={`${title} — ${description}`}
                    width={width}
                    height={height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-auto max-w-none object-cover"
                  />
                </div>
                <figcaption className="mt-4 font-light">{title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div className="gallery-progress absolute h-px" aria-hidden="true">
          <i ref={progressBar} />
        </div>
      </div>
    </section>
  );
}

export function SectionMotion() {
  useEffect(() => {
    if (window.matchMedia(reducedQuery).matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          target.classList.add("revealed");
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -11% 0px" },
    );

    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}
