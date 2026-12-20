"use client";

import { useEffect, useState } from "react";
import LumiCharacter from "@/components/lumi-character";
import {
  playCrystalSound,
  playRestoreSound as playRestorationSound,
} from "@/lib/sounds";

const TOTAL_CRYSTALS = 5;

const crystalPositions = [
  { id: 1, className: "crystal-one" },
  { id: 2, className: "crystal-two" },
  { id: 3, className: "crystal-three" },
  { id: 4, className: "crystal-four" },
  { id: 5, className: "crystal-five" },
];

export default function Home() {
  const [collectedCrystals, setCollectedCrystals] = useState<number[]>([]);
  const [restored, setRestored] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [storageReady, setStorageReady] = useState(false);
  const [collectionMessage, setCollectionMessage] = useState("");
  const [isPaused, setIsPaused] = useState(false);

  const crystals = collectedCrystals.length;
  const progress = (crystals / TOTAL_CRYSTALS) * 100;

  // Load saved game progress
  useEffect(() => {
    try {
      const savedProgress = localStorage.getItem("lumora-progress");

      if (savedProgress) {
        const parsed = JSON.parse(savedProgress);

        if (Array.isArray(parsed.collectedCrystals)) {
          const validCrystals: number[] = parsed.collectedCrystals.filter(
            (id: unknown): id is number =>
              typeof id === "number" &&
              Number.isInteger(id) &&
              id >= 1 &&
              id <= TOTAL_CRYSTALS,
          );

          setCollectedCrystals([...new Set<number>(validCrystals)]);
        }

        setRestored(parsed.restored === true);
        setGameStarted(parsed.gameStarted === true);
      }
    } catch {
      try {
        localStorage.removeItem("lumora-progress");
      } catch {
        // Storage may be unavailable.
      }
    } finally {
      setStorageReady(true);
    }
  }, []);

  // Save game progress
  useEffect(() => {
    if (!storageReady) return;

    try {
      localStorage.setItem(
        "lumora-progress",
        JSON.stringify({
          collectedCrystals,
          restored,
          gameStarted,
        }),
      );
    } catch {
      // The game still works without saved progress.
    }
  }, [collectedCrystals, restored, gameStarted, storageReady]);

  // Automatically hide crystal notification
  useEffect(() => {
    if (!collectionMessage) return;

    const timer = window.setTimeout(() => {
      setCollectionMessage("");
    }, 2200);

    return () => window.clearTimeout(timer);
  }, [collectionMessage]);

  // Escape key: pause and resume
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (!gameStarted || restored) return;

      setIsPaused((previous) => !previous);
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [gameStarted, restored]);

  // Start adventure
  const startAdventure = () => {
    setGameStarted(true);
    setIsPaused(false);
  };

  // Pause adventure
  const pauseGame = () => {
    if (!gameStarted || restored) return;
    setIsPaused(true);
  };

  // Resume adventure
  const resumeGame = () => {
    setIsPaused(false);
  };

  // Collect a crystal
  const collectCrystal = (id: number) => {
    if (!gameStarted || isPaused || restored) return;
    if (collectedCrystals.includes(id)) return;

    const newCrystals = [...collectedCrystals, id];

    setCollectedCrystals(newCrystals);

    if (soundEnabled) {
      playCrystalSound();
    }

    if (newCrystals.length === TOTAL_CRYSTALS) {
      setCollectionMessage("All five crystals discovered! ✨");
    } else {
      setCollectionMessage(`Crystal ${id} discovered! ✧`);
    }
  };

  // Restore the world
  const restoreWorld = () => {
    if (!gameStarted || isPaused || crystals !== TOTAL_CRYSTALS) return;

    setRestored(true);
    setIsPaused(false);
    setCollectionMessage("Lumora has awakened! ✨");

    if (soundEnabled) {
      playRestorationSound();
    }
  };

  // Restart the adventure
  const resetWorld = () => {
    setCollectedCrystals([]);
    setRestored(false);
    setGameStarted(false);
    setIsPaused(false);
    setCollectionMessage("");
  };

  return (
    <main className={`lumora ${restored ? "world-restored" : ""}`}>
      <div className="ambient-glow ambient-glow-one" />
      <div className="ambient-glow ambient-glow-two" />

      {/* HEADER */}
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Lumora home">
          <span className="brand-symbol">✧</span>
          <span>LUMORA</span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          <a href="#home" className="nav-link active">
            The World
          </a>
          <a href="#journey" className="nav-link">
            Journey
          </a>
          <a href="#lumi" className="nav-link">
            Meet Lumi
          </a>
          <a href="#play" className="nav-link">
            Play
          </a>
        </nav>

        <div className="header-actions">
          <div className="header-crystals">
            <span>✧</span>
            <strong>
              {crystals}/{TOTAL_CRYSTALS}
            </strong>
          </div>

          <button
            type="button"
            className="sound-button"
            onClick={() => setSoundEnabled((value) => !value)}
            aria-label={soundEnabled ? "Turn sound off" : "Turn sound on"}
            aria-pressed={soundEnabled}
            title={soundEnabled ? "Turn sound off" : "Turn sound on"}
          >
            {soundEnabled ? "♫" : "♪"}
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="hero-section" id="home">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            <span>AN INTERACTIVE FANTASY WORLD</span>
          </div>

          <h1>
            A world
            <br />
            <span>waiting to</span>
            <br />
            <span className="gradient-text">awaken.</span>
          </h1>

          <p className="hero-description">
            Somewhere beyond the stars, a forgotten world is waiting for its
            light to return. Find the lost crystals. Awaken its magic. Bring
            life back to Lumora.
          </p>

          <a href="#play" className="primary-button">
            <span>Begin your journey</span>
            <span className="button-arrow">↗</span>
          </a>

          <div className="hero-caption">
            <span className="caption-dot" />
            <span>A LITTLE WORLD. A BIG ADVENTURE.</span>
          </div>
        </div>

        {/* WORLD SCENE */}
        <div
          className={`world-scene ${restored ? "scene-restored" : ""}`}
          aria-label="Floating magical island with collectible crystals"
        >
          <div className="scene-stars">
            {Array.from({ length: 24 }, (_, index) => (
              <span key={index} className={`star star-${index + 1}`} />
            ))}
          </div>

          <div className="moon">
            <div className="moon-crater moon-crater-one" />
            <div className="moon-crater moon-crater-two" />
          </div>

          <div className="aurora aurora-one" />
          <div className="aurora aurora-two" />

          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />

          <div className="floating-island">
            <div className="island-back">
              <div className="mountain mountain-one" />
              <div className="mountain mountain-two" />
            </div>

            <div className="island-top">
              <div className="grass grass-one" />
              <div className="grass grass-two" />

              {/* CASTLE */}
              <div className="castle">
                <div className="castle-tower tower-left" />

                <div className="castle-main">
                  <div className="castle-window" />
                  <div className="castle-door" />
                </div>

                <div className="castle-tower tower-right" />

                <div className="castle-roof roof-main" />
                <div className="castle-roof roof-left" />
                <div className="castle-roof roof-right" />
              </div>

              {/* TREES */}
              <div className="tree tree-one">
                <span className="tree-crown" />
                <span className="tree-trunk" />
              </div>

              <div className="tree tree-two">
                <span className="tree-crown" />
                <span className="tree-trunk" />
              </div>

              <div className="tree tree-three">
                <span className="tree-crown" />
                <span className="tree-trunk" />
              </div>

              <div className="tree tree-four">
                <span className="tree-crown" />
                <span className="tree-trunk" />
              </div>

              {/* WATERFALL */}
              <div className="waterfall">
                <span />
                <span />
                <span />
              </div>

              {/* FIVE CLICKABLE CRYSTALS */}
              {crystalPositions.map((crystal) => {
                const isCollected = collectedCrystals.includes(crystal.id);

                return (
                  <button
                    key={crystal.id}
                    type="button"
                    className={`crystal ${crystal.className} ${
                      isCollected ? "collected" : ""
                    }`}
                    onClick={() => collectCrystal(crystal.id)}
                    disabled={
                      !gameStarted || isPaused || isCollected || restored
                    }
                    aria-label={`Collect crystal ${crystal.id}`}
                    aria-pressed={isCollected}
                    title={
                      isCollected
                        ? "Crystal collected"
                        : `Collect crystal ${crystal.id}`
                    }
                  >
                    <span>✧</span>
                  </button>
                );
              })}

              <div className="island-edge" />
            </div>

            <div className="island-rocks">
              <span className="rock rock-one" />
              <span className="rock rock-two" />
              <span className="rock rock-three" />
              <span className="rock rock-four" />
            </div>

            <div className="island-bottom">
              <div className="bottom-glow" />
              <div className="bottom-crystal bottom-crystal-one" />
              <div className="bottom-crystal bottom-crystal-two" />
            </div>
          </div>

          {/* FLOATING PARTICLES */}
          <div className="floating-particle particle-one">✦</div>
          <div className="floating-particle particle-two">✧</div>
          <div className="floating-particle particle-three">✦</div>
          <div className="floating-particle particle-four">✧</div>

          <div className="scene-label">
            <span className="scene-label-icon">✧</span>
            <div>
              <strong>LUMORA</strong>
              <span>THE LOST KINGDOM</span>
            </div>
          </div>

          {/* GAME INTRO */}
          {!gameStarted && (
            <div className="game-intro">
              <div className="game-intro-card">
                <span className="game-intro-icon">✧</span>
                <p>THE FIRST ADVENTURE</p>
                <h3>Find the lost light.</h3>

                <span className="game-intro-description">
                  Discover five magical crystals and awaken Lumora.
                </span>

                <button
                  type="button"
                  className="primary-button game-intro-button"
                  onClick={startAdventure}
                  disabled={!storageReady}
                >
                  <span>Start adventure</span>
                  <span className="button-arrow">↗</span>
                </button>
              </div>
            </div>
          )}

          {/* CRYSTAL NOTIFICATION */}
          {collectionMessage && (
            <div
              className="crystal-notification"
              role="status"
              aria-live="polite"
            >
              <span className="notification-icon">✧</span>
              <span>{collectionMessage}</span>
            </div>
          )}

          <div className="scene-coordinate">WORLD 001 · UNKNOWN</div>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="journey-section" id="journey">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-line" />
              <span>YOUR ADVENTURE BEGINS</span>
            </div>

            <h2>
              Three steps to <span>magic.</span>
            </h2>
          </div>

          <p>Every little action brings this forgotten world closer to life.</p>
        </div>

        <div className="journey-grid">
          <article className="journey-card">
            <div className="journey-number">01</div>
            <div className="journey-icon discover-icon">⌕</div>
            <h3>Discover</h3>
            <p>
              Explore the floating island and find the five hidden crystals
              scattered across the land.
            </p>
            <span className="card-footer">
              FIND THE LIGHT <span>↗</span>
            </span>
          </article>

          <article className="journey-card">
            <div className="journey-number">02</div>
            <div className="journey-icon awaken-icon">✧</div>
            <h3>Awaken</h3>
            <p>
              Collect ancient energy and help Lumi, the little guardian, recover
              its forgotten magic.
            </p>
            <span className="card-footer">
              RESTORE THE ENERGY <span>↗</span>
            </span>
          </article>

          <article className="journey-card">
            <div className="journey-number">03</div>
            <div className="journey-icon restore-icon">❋</div>
            <h3>Restore</h3>
            <p>
              Return the crystals to the island and watch a lifeless world bloom
              into something beautiful.
            </p>
            <span className="card-footer">
              BRING LIFE BACK <span>↗</span>
            </span>
          </article>
        </div>
      </section>

      {/* MEET LUMI */}
      <section className="lumi-section" id="lumi">
        <div className="lumi-artwork">
          <div className="lumi-artwork-glow" />

          <LumiCharacter
            happy={crystals > 0}
            restored={restored}
            crystalCount={crystals}
          />

          <div className="lumi-artwork-caption">
            <span>✧</span>
            THE LITTLE GUARDIAN
          </div>
        </div>

        <div className="lumi-content">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            <span>YOUR MAGICAL COMPANION</span>
          </div>

          <h2>
            Meet <span>Lumi.</span>
            <br />
            A little heart,
            <br />a world of magic.
          </h2>

          <p className="lumi-description">
            Deep within the forgotten kingdom lives a tiny guardian with an
            extraordinary heart. Lumi protects the last spark of Lumora&apos;s
            magic and is waiting for someone special to help bring the world
            back to life.
          </p>

          <div className="lumi-quote">
            <span className="lumi-quote-mark">“</span>
            <p>Even the smallest light can brighten an entire world.</p>
          </div>

          <div className="lumi-traits">
            <div className="lumi-trait">
              <span className="trait-icon">♡</span>
              <div>
                <strong>Gentle</strong>
                <span>A heart full of kindness</span>
              </div>
            </div>

            <div className="lumi-trait">
              <span className="trait-icon">✧</span>
              <div>
                <strong>Curious</strong>
                <span>Always seeking wonder</span>
              </div>
            </div>

            <div className="lumi-trait">
              <span className="trait-icon">❋</span>
              <div>
                <strong>Magical</strong>
                <span>Connected to nature</span>
              </div>
            </div>
          </div>

          <a href="#play" className="lumi-discover-link">
            Help Lumi restore Lumora <span>↗</span>
          </a>
        </div>
      </section>

      {/* GAME PANEL */}
      <section className="game-section" id="play">
        <div className="game-panel">
          <div className="game-panel-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              <span>THE FIRST QUEST</span>
            </div>

            <h2>
              {restored
                ? "You brought back the light."
                : crystals === TOTAL_CRYSTALS
                  ? "The magic is ready."
                  : "Help Lumora shine again."}
            </h2>

            <p>
              {restored
                ? "The island is alive again. Lumi is happy, the waterfall is glowing, and a new adventure awaits."
                : "Five ancient crystals are hidden around the island. Collect all five to restore the forgotten kingdom."}
            </p>

            <div className="progress-heading">
              <span>CRYSTAL ENERGY</span>
              <strong>
                {crystals} / {TOTAL_CRYSTALS}
              </strong>
            </div>

            <div
              className="progress-track"
              role="progressbar"
              aria-label="Crystal collection progress"
              aria-valuenow={crystals}
              aria-valuemin={0}
              aria-valuemax={TOTAL_CRYSTALS}
            >
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="game-actions">
              {!restored ? (
                <>
                  <button
                    type="button"
                    className="primary-button game-button"
                    onClick={restoreWorld}
                    disabled={
                      !gameStarted || isPaused || crystals !== TOTAL_CRYSTALS
                    }
                  >
                    <span>Restore the world</span>
                    <span className="button-arrow">✧</span>
                  </button>

                  {gameStarted && (
                    <button
                      type="button"
                      className="pause-button"
                      onClick={pauseGame}
                      disabled={isPaused}
                    >
                      Ⅱ Pause
                    </button>
                  )}
                </>
              ) : (
                <button
                  type="button"
                  className="primary-button game-button"
                  onClick={resetWorld}
                >
                  <span>Play again</span>
                  <span className="button-arrow">↻</span>
                </button>
              )}

              <button
                type="button"
                className="reset-button"
                onClick={resetWorld}
              >
                Start over
              </button>
            </div>
          </div>

          {/* ENERGY VISUAL */}
          <div className="game-panel-visual">
            <div className="energy-circle">
              <div className="energy-circle-inner">
                <span className="energy-symbol">{restored ? "✺" : "✧"}</span>
                <strong>
                  {restored ? "100%" : `${Math.round(progress)}%`}
                </strong>
                <span>ENERGY</span>
              </div>
            </div>

            <div className="energy-orbit energy-orbit-one" />
            <div className="energy-orbit energy-orbit-two" />
            <div className="energy-spark spark-one">✦</div>
            <div className="energy-spark spark-two">✧</div>
            <div className="energy-spark spark-three">✦</div>
          </div>
        </div>
      </section>

      {/* PAUSE OVERLAY */}
      {isPaused && gameStarted && !restored && (
        <div
          className="pause-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pause-title"
        >
          <div className="pause-card">
            <span className="pause-icon">Ⅱ</span>

            <span className="pause-eyebrow">TAKE YOUR TIME</span>

            <h2 id="pause-title">
              Adventure
              <br />
              <span>paused.</span>
            </h2>

            <p>Lumora will wait for you. Your collected crystals are safe.</p>

            <button
              type="button"
              className="primary-button pause-resume-button"
              onClick={resumeGame}
            >
              <span>Continue adventure</span>
              <span className="button-arrow">→</span>
            </button>

            <button type="button" className="reset-button" onClick={resetWorld}>
              Leave adventure
            </button>

            <span className="pause-footer">PRESS ESC TO RESUME</span>
          </div>
        </div>
      )}

      {/* VICTORY CELEBRATION */}
      {restored && (
        <div
          className="victory-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="victory-title"
        >
          <div className="victory-particles" aria-hidden="true">
            {Array.from({ length: 18 }, (_, index) => (
              <span
                key={index}
                className={`victory-particle victory-particle-${(index % 6) + 1}`}
              >
                {index % 2 === 0 ? "✦" : "✧"}
              </span>
            ))}
          </div>

          <div className="victory-card">
            <div className="victory-icon">✺</div>

            <span className="victory-eyebrow">THE KINGDOM IS ALIVE AGAIN</span>

            <h2 id="victory-title">
              Lumora has
              <br />
              <span>awakened.</span>
            </h2>

            <p>
              You found every lost crystal and brought the magic home. Lumi will
              remember your kindness.
            </p>

            <div className="victory-crystals">
              {crystalPositions.map((crystal) => (
                <span key={crystal.id}>✧</span>
              ))}
            </div>

            <button
              type="button"
              className="primary-button victory-button"
              onClick={resetWorld}
            >
              <span>Begin a new adventure</span>
              <span className="button-arrow">↻</span>
            </button>

            <span className="victory-footer">
              THANK YOU FOR BRINGING BACK THE LIGHT
            </span>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="site-footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-symbol">✧</span>
          <span>LUMORA</span>
        </a>

        <p>A little world full of wonder.</p>

        <span className="footer-credit">
          MADE WITH MAGIC <span>✦</span>
        </span>
      </footer>
    </main>
  );
}
