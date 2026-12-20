
let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;

  const AudioContextClass =
    window.AudioContext ||
    (
      window as typeof window & {
        webkitAudioContext?: typeof AudioContext;
      }
    ).webkitAudioContext;

  if (!AudioContextClass) return null;

  try {
    audioContext ??= new AudioContextClass();

    if (audioContext.state === "suspended") {
      void audioContext.resume().catch(() => {
        // Audio may need another user interaction.
      });
    }

    return audioContext;
  } catch {
    return null;
  }
}

function playTone(
  context: AudioContext,
  frequency: number,
  startAt: number,
  duration: number,
  volume: number,
) {
  try {
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = "sine";

    oscillator.frequency.setValueAtTime(
      frequency,
      startAt,
    );

    gain.gain.setValueAtTime(0.0001, startAt);

    gain.gain.exponentialRampToValueAtTime(
      volume,
      startAt + 0.02,
    );

    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      startAt + duration,
    );

    oscillator.connect(gain);
    gain.connect(context.destination);

    oscillator.start(startAt);
    oscillator.stop(startAt + duration + 0.03);
  } catch {
    // Sound failure should never interrupt gameplay.
  }
}

// Crystal collection sound
export function playCrystalSound() {
  const context = getAudioContext();

  if (!context) return;

  const now = context.currentTime;

  playTone(context, 880, now, 0.2, 0.1);

  playTone(
    context,
    1174,
    now + 0.1,
    0.25,
    0.1,
  );
}

// World restoration celebration melody
export function playRestoreSound() {
  const context = getAudioContext();

  if (!context) return;

  const now = context.currentTime;

  const notes = [
    {
      frequency: 523,
      delay: 0,
      duration: 0.4,
      volume: 0.1,
    },
    {
      frequency: 659,
      delay: 0.18,
      duration: 0.4,
      volume: 0.1,
    },
    {
      frequency: 784,
      delay: 0.36,
      duration: 0.4,
      volume: 0.1,
    },
    {
      frequency: 1046,
      delay: 0.54,
      duration: 0.55,
      volume: 0.1,
    },
  ];

  notes.forEach((note) => {
    playTone(
      context,
      note.frequency,
      now + note.delay,
      note.duration,
      note.volume,
    );
  });
}
