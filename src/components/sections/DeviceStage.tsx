"use client";

import Image from "next/image";
import { useRef } from "react";
import { MEDIA } from "@/lib/media";

interface DeviceStageProps {
  ariaLabel?: string;
}

export function DeviceStage({
  ariaLabel = "Vertexa responsive designs across desktop, tablet, and mobile",
}: DeviceStageProps) {
  const desktopRef = useRef<HTMLDivElement>(null);
  const tabletRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    if (desktopRef.current) {
      desktopRef.current.style.transform = `translate3d(${x * 8}px, ${y * 8}px, 0)`;
    }
    if (tabletRef.current) {
      tabletRef.current.style.transform = `translate3d(${x * 16}px, ${y * 16}px, 0) rotate(-0.5deg)`;
    }
    if (mobileRef.current) {
      mobileRef.current.style.transform = `translate3d(${x * 24}px, ${y * 24}px, 0) rotate(0.8deg)`;
    }
  };

  const handleMouseLeave = () => {
    if (desktopRef.current) desktopRef.current.style.transform = "";
    if (tabletRef.current) tabletRef.current.style.transform = "";
    if (mobileRef.current) mobileRef.current.style.transform = "";
  };

  return (
    <div
      className="device-stage"
      aria-label={ariaLabel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="device desktop" ref={desktopRef}>
        <div className="device-screen">
          <div className="mock-bar" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="device-img-wrap">
            <Image
              src={MEDIA.hero.desktop.src}
              alt={MEDIA.hero.desktop.alt}
              width={MEDIA.hero.desktop.width}
              height={MEDIA.hero.desktop.height}
              className="device-img"
              priority
              sizes="(max-width: 1023px) 78vw, (max-width: 1920px) 38vw, 35vw"
            />
          </div>
        </div>
      </div>

      <div className="device tablet" ref={tabletRef}>
        <div className="device-screen">
          <div className="mock-bar" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="device-img-wrap">
            <Image
              src={MEDIA.hero.tablet.src}
              alt={MEDIA.hero.tablet.alt}
              width={MEDIA.hero.tablet.width}
              height={MEDIA.hero.tablet.height}
              className="device-img"
              priority
              sizes="(max-width: 1023px) 32vw, 18vw"
            />
          </div>
        </div>
      </div>

      <div className="device mobile" ref={mobileRef}>
        <div className="device-screen">
          <div className="device-img-wrap">
            <Image
              src={MEDIA.hero.mobile.src}
              alt={MEDIA.hero.mobile.alt}
              width={MEDIA.hero.mobile.width}
              height={MEDIA.hero.mobile.height}
              className="device-img"
              priority
              sizes="(max-width: 1023px) 20vw, 12vw"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
