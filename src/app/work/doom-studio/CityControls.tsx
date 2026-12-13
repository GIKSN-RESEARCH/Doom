"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { CSSProperties, ReactNode } from "react";
import { cityAssets } from "@/content/doom-studio";

// Serve the complete static scenes until React can operate the controls.
const subscribe = () => () => {};
function useInteractive() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

export function CityCover({ children }: { children: ReactNode }) {
  const cover = useRef<HTMLDivElement>(null);
  const skyline = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<
    "still" | "loading" | "playing" | "paused" | "retry" | "unavailable"
  >("still");
  const interactive = useInteractive();

  useEffect(() => {
    const video = skyline.current!;
    const hero = cover.current!;
    const film = hero
      .closest("article")
      ?.querySelector<HTMLVideoElement>("video[controls]");
    const pause = () => video.pause();
    const onVisibility = () => {
      if (document.hidden) pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) pause();
    });
    observer.observe(hero);
    film?.addEventListener("play", pause);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      film?.removeEventListener("play", pause);
      observer.disconnect();
      film?.pause();
      pause();
      if (video.hasAttribute("src")) {
        video.removeAttribute("src");
        video.load();
      }
    };
  }, []);

  async function toggleSkyline() {
    if (state === "loading") return;
    const video = skyline.current!;
    if (!video.paused) {
      video.pause();
      return;
    }
    if (!video.src) video.src = `${cityAssets}/skyline.mp4`;
    video.muted = true;
    setState("loading");
    try {
      await video.play();
    } catch {
      setState(video.error ? "unavailable" : "retry");
    }
  }

  const playing = state === "playing";
  return (
    <div className="dc-cover" ref={cover}>
      <div className="dc-view" aria-hidden="true">
        <Image
          src={`${cityAssets}/waterfront.webp`}
          width={1920}
          height={1080}
          alt=""
          fetchPriority="high"
          loading="eager"
          unoptimized
        />
        <video
          ref={skyline}
          id="dc-sky"
          width={1920}
          height={1080}
          hidden={!playing && state !== "paused"}
          playsInline
          loop
          muted
          preload="none"
          onPlaying={() => setState("playing")}
          onPause={() => setState("paused")}
          onError={() => setState("unavailable")}
        />
      </div>
      {children}
      <div className="dc-track">
        <span>DOOM STUDIO &nbsp; / &nbsp; VISUAL IDENTITY</span>
        <button
          type="button"
          className="dc-play"
          aria-controls="dc-sky"
          hidden={!interactive || state === "unavailable"}
          aria-busy={state === "loading"}
          onClick={toggleSkyline}
        >
          <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
            <path
              d={playing ? "M3 1H6V15H3ZM10 1H13V15H10Z" : "M3 1L15 8L3 15Z"}
              fill="currentColor"
            />
          </svg>
          <span>
            {playing
              ? "Pause"
              : state === "paused"
                ? "Resume"
                : state === "retry"
                  ? "Retry"
                  : "Animate"}{" "}
            skyline
          </span>
        </button>
      </div>
    </div>
  );
}

export function TimeOfDay() {
  const interactive = useInteractive();
  const [night, setNight] = useState(false);
  return (
    <figure className="dc-time">
      <Image
        width={2400}
        height={1500}
        src={`${cityAssets}/day.webp`}
        unoptimized
        hidden={night}
        alt="White sun behind the waterfront towers in daylight."
      />
      <Image
        width={2400}
        height={1500}
        src={`${cityAssets}/night.webp`}
        unoptimized
        hidden={interactive && !night}
        alt="Orange sun and reflections at night, from the same point on the waterfront."
      />
      <figcaption hidden={!interactive}>
        <div role="group" aria-label="Time of day">
          <button
            type="button"
            aria-pressed={!night}
            onClick={() => setNight(false)}
          >
            Day
          </button>
          <button
            type="button"
            aria-pressed={night}
            onClick={() => setNight(true)}
          >
            Night
          </button>
        </div>
      </figcaption>
    </figure>
  );
}

export function DrawingComparison() {
  const interactive = useInteractive();
  const [split, setSplit] = useState(54);
  return (
    <figure
      className={interactive ? "dc-process dc-active" : "dc-process"}
      style={{ "--dc-split": `${split}%` } as CSSProperties}
    >
      <div className="dc-plates">
        <Image
          src={`${cityAssets}/high-rise.webp`}
          width={1920}
          height={1200}
          unoptimized
          alt="The finished artwork shows glass towers framing a flock of birds in front of an orange sun."
        />
        <Image
          className="dc-overlay"
          src={`${cityAssets}/high-rise-construction.webp`}
          width={1920}
          height={1200}
          unoptimized
          alt="The construction drawing shows rooflines, window grids and orange guides meeting near the centre of the sun."
        />
        <div className="dc-seam" aria-hidden="true">
          <span>
            <svg width="28" height="18" viewBox="0 0 28 18">
              <path
                d="M10 2 3 9l7 7M18 2l7 7-7 7"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </span>
        </div>
        <input
          hidden={!interactive}
          type="range"
          min={0}
          max={100}
          value={split}
          onChange={(event) => setSplit(event.currentTarget.valueAsNumber)}
          aria-label="Reveal the construction drawing"
          aria-describedby="dc-hint"
          aria-valuetext={`${split}% construction, ${100 - split}% finished illustration`}
        />
      </div>
      <figcaption className="dc-rule">
        <span>Construction</span>
        <span id="dc-hint" hidden={!interactive}>
          Drag or use the arrow keys
        </span>
        <span>Final artwork</span>
      </figcaption>
    </figure>
  );
}

const symbols = [
  { id: "sunset", label: "Sunset", lights: 222 },
  { id: "towers", label: "Towers", lights: 240 },
  { id: "swift", label: "Swift", lights: 114 },
  { id: "transit", label: "Train", lights: 259 },
  { id: "mark", label: "Studio mark", lights: 441 },
  { id: "relay", label: "Antenna", lights: 187 },
  { id: "lunar", label: "Moon", lights: 307 },
  { id: "bridge", label: "Bridge", lights: 195 },
  { id: "dish", label: "Dish", lights: 226 },
];

export function Pictograms() {
  const interactive = useInteractive();
  const [current, setCurrent] = useState(symbols[4]);
  return (
    <figure className="dc-demo">
      <Image
        hidden={interactive}
        src={`${cityAssets}/symbols.webp`}
        width={1200}
        height={1200}
        unoptimized
        alt="Nine illuminated symbols including the studio mark, a bridge, a swift and an antenna."
      />
      <div className="dc-emitter" hidden={!interactive}>
        <div className="dc-rule">
          <span>25 × 25</span>
          <span role="status">
            {current.label} · {current.lights} lights
          </span>
        </div>
        <Image
          className="dc-current"
          src={`${cityAssets}/symbols/${current.id}.svg`}
          alt=""
          width={600}
          height={600}
          unoptimized
        />
        <div className="dc-glyphs" role="group" aria-label="Choose a symbol">
          {symbols.map((symbol) => (
            <button
              key={symbol.id}
              type="button"
              aria-label={symbol.label}
              aria-pressed={current === symbol}
              onClick={() => setCurrent(symbol)}
            >
              <Image
                src={`${cityAssets}/symbols/${symbol.id}.svg`}
                alt=""
                width={48}
                height={48}
                unoptimized
              />
            </button>
          ))}
        </div>
      </div>
    </figure>
  );
}
