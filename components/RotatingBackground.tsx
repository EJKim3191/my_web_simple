"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

type RotatingBackgroundProps = {
  images: string[];
  alt: string;
  intervalMs?: number;
  fadeMs?: number;
  priority?: boolean;
};

export function RotatingBackground({
  images,
  alt,
  intervalMs = 4000,
  fadeMs = 1200,
  priority = false,
}: RotatingBackgroundProps) {
  const safeImages = useMemo(() => images.filter(Boolean), [images]);
  const [shownIndex, setShownIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isNextLoaded, setIsNextLoaded] = useState(false);

  const shownIndexRef = useRef(0);
  const nextIndexRef = useRef<number | null>(null);
  const isTransitioningRef = useRef(false);

  useEffect(() => {
    shownIndexRef.current = shownIndex;
  }, [shownIndex]);
  useEffect(() => {
    nextIndexRef.current = nextIndex;
  }, [nextIndex]);
  useEffect(() => {
    isTransitioningRef.current = isTransitioning;
  }, [isTransitioning]);

  useEffect(() => {
    if (safeImages.length <= 1) return;
    setShownIndex((prev) => prev % safeImages.length);
    setNextIndex((prev) => (prev === null ? null : prev % safeImages.length));
  }, [safeImages.length]);

  useEffect(() => {
    if (safeImages.length <= 1) return;

    const id = window.setInterval(() => {
      if (isTransitioningRef.current || nextIndexRef.current !== null) return;
      setIsNextLoaded(false);
      setNextIndex((shownIndexRef.current + 1) % safeImages.length);
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [intervalMs, safeImages.length]);

  useEffect(() => {
    if (nextIndex === null) return;
    const src = safeImages[nextIndex];
    if (!src) return;

    // Preload next image to avoid missed load events / flicker.
    const img = new window.Image();
    img.src = src;
  }, [nextIndex, safeImages]);

  useEffect(() => {
    if (safeImages.length <= 1) return;
    if (nextIndex === null) return;
    if (!isNextLoaded) return;

    // Let the incoming image mount at opacity 0, then fade on next frame.
    const raf = window.requestAnimationFrame(() => {
      setIsTransitioning(true);
    });
    const id = window.setTimeout(() => {
      setShownIndex(nextIndex);
      setNextIndex(null);
      setIsTransitioning(false);
      setIsNextLoaded(false);
    }, fadeMs);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(id);
    };
  }, [fadeMs, isNextLoaded, nextIndex, safeImages.length]);

  const shownSrc = safeImages[shownIndex] ?? safeImages[0];
  const incomingSrc = nextIndex === null ? null : safeImages[nextIndex];
  if (!shownSrc) return null;

  return (
    <>
      <Image
        src={shownSrc}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, 1152px"
        className="object-cover"
        style={{
          opacity: isTransitioning ? 0 : 1,
          // transition: `opacity ${fadeMs}ms ease-in-out`,
        }}
      />

      {incomingSrc ? (
        <Image
          key={incomingSrc}
          src={incomingSrc}
          alt={alt}
          fill
          priority={false}
          sizes="(max-width: 768px) 100vw, 1152px"
          className="object-cover"
          style={{
            opacity: isTransitioning ? 1 : 0,
            transition: `opacity ${fadeMs}ms ease-out`,
          }}
          onLoad={() => setIsNextLoaded(true)}
        />
      ) : null}
    </>
  );
}
