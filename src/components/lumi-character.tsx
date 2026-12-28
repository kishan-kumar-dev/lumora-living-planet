"use client";

import { useEffect, useRef, useState } from "react";
import { useRive } from "@rive-app/react-canvas";

type LumiCharacterProps = {
  happy?: boolean;
  restored?: boolean;
  crystalCount?: number;
  className?: string;
};

export default function LumiCharacter({
  happy = false,
  restored = false,
  crystalCount = 0,
  className = "",
}: LumiCharacterProps) {
  const [celebrating, setCelebrating] = useState(false);
  const previousCrystalCount = useRef(crystalCount);

  const { RiveComponent, rive } = useRive({
    src: "/lumi.riv",
    artboard: "LUMI",
    stateMachine: "LUMI Idle",
    autoplay: true,
  });

  // Check Rive loading and playback status.
  useEffect(() => {
    if (!rive) {
      console.log("LUMI: Waiting for Rive to load...");
      return;
    }

    console.log("LUMI RIVE DIAGNOSTIC:", {
      loaded: !!rive,
      playing: rive.isPlaying,
      paused: rive.isPaused,
      animationNames: rive.animationNames,
      stateMachineNames: rive.stateMachineNames,
    });
  }, [rive]);

  // Celebrate whenever a new crystal is collected.
  useEffect(() => {
    if (crystalCount > previousCrystalCount.current) {
      setCelebrating(true);

      const timeout = window.setTimeout(() => {
        setCelebrating(false);
      }, 1100);

      previousCrystalCount.current = crystalCount;

      return () => window.clearTimeout(timeout);
    }

    previousCrystalCount.current = crystalCount;
  }, [crystalCount]);

  // Ensure the Rive state machine is playing.
  useEffect(() => {
    if (rive && !rive.isPlaying) {
      rive.play("LUMI Idle");

      console.log("LUMI: Play requested", {
        isPlaying: rive.isPlaying,
      });
    }
  }, [rive]);

  return (
    <div
      className={`lumi-character ${happy ? "is-happy" : ""} ${
        restored ? "is-restored" : ""
      } ${celebrating ? "is-collecting" : ""} ${className}`}
      role="img"
      aria-label="Lumi, the magical guardian of Lumora"
    >
      <div className="lumi-glow" />

      <RiveComponent
        className="lumi-svg"
        aria-label="Lumi animated character"
      />

      {(restored || celebrating) && (
        <div className="lumi-celebration" aria-hidden="true">
          ✦ ✧ ✦
        </div>
      )}
    </div>
  );
}
