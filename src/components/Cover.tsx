"use client";

import { useEffect, useRef, useState } from "react";
import { Pointer } from "lucide-react";
import AmbientCanvas from "./AmbientCanvas";

/* eslint-disable @next/next/no-img-element */

/** Full-viewport curtained entrance fastened by the royal SK crest seal; clicking smoothly parts the silk curtains. */
export default function Cover({
  onInteract,
  onCelebrate,
  onOpen,
  onFinished,
}: {
  onInteract?: () => void;
  onCelebrate: () => void;
  onOpen: () => void;
  onFinished: () => void;
}) {
  const [opening, setOpening] = useState(false);
  const openingRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleOpen = () => {
    if (openingRef.current) return;
    openingRef.current = true;
    onInteract?.();
    setOpening(true);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      onCelebrate();
      timersRef.current.push(
        window.setTimeout(() => {
          onOpen();
          onFinished();
        }, 150)
      );
      return;
    }

    timersRef.current.push(
      window.setTimeout(onCelebrate, 420),
      window.setTimeout(onOpen, 2500),
      window.setTimeout(onFinished, 3150)
    );
  };

  return (
    <div className={`cover ${opening ? "is-opening" : ""}`} onClick={handleOpen}>
      {/* Left silk curtain + cascading floral hem */}
      <div className="cover-curtain cover-curtain-left" aria-hidden>
        <div className="cover-curtain-panel">
          <img className="cover-curtain-drape" src="/art/curtain-drape.webp" alt="" />
          <video
            className="cover-curtain-video"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          >
            <source src="/videos/estate-garden-breeze.webm" type="video/webm" />
            <source src="/videos/estate-garden-breeze.mp4" type="video/mp4" />
          </video>
          <span className="cover-curtain-edge" />
          <div className="cover-curtain-floral" />
        </div>
      </div>

      {/* Mirrored right silk curtain + cascading floral hem */}
      <div className="cover-curtain cover-curtain-right" aria-hidden>
        <div className="cover-curtain-panel cover-curtain-mirror">
          <img className="cover-curtain-drape" src="/art/curtain-drape.webp" alt="" />
          <video
            className="cover-curtain-video"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          >
            <source src="/videos/estate-garden-breeze.webm" type="video/webm" />
            <source src="/videos/estate-garden-breeze.mp4" type="video/mp4" />
          </video>
          <span className="cover-curtain-edge" />
          <div className="cover-curtain-floral" />
        </div>
      </div>

      {/* Top floral canopy valance across upper screen */}
      <img className="cover-canopy" src="/art/entrance-garland-top.webp" alt="" aria-hidden />

      {/* Gentle rising shimmer motes before opening */}
      {!opening && <AmbientCanvas mode="rise" />}

      {/* Soft ivory-sage radial flare as curtains begin opening */}
      <div className="cover-flare" aria-hidden />

      {/* Soft vignette that dims the curtains so the seal stands out */}
      <div className="cover-spotlight" aria-hidden />

      {/* Centered Royal SK Crest Seal */}
      <div className="cover-ribbon-layer">
        <div className="cover-ribbon-wrap">
          <span className="cover-ribbon-halo" aria-hidden />
          <span className="cover-ribbon-ring" aria-hidden />
          <span className="cover-ribbon-ring cover-ribbon-ring-late" aria-hidden />
          <button
            type="button"
            className="cover-ribbon-btn"
            onClick={handleOpen}
            aria-label="Open wedding invitation"
          >
            <img
              className="cover-ribbon-img"
              src="/art/crest-sk-seal.webp"
              alt=""
              width={720}
              height={1121}
              loading="eager"
              decoding="sync"
            />
          </button>
          <span className="cover-tap-hint" aria-hidden>
            <Pointer className="cover-tap-icon" strokeWidth={1.6} />
            Tap to Open
          </span>
        </div>
      </div>
    </div>
  );
}
