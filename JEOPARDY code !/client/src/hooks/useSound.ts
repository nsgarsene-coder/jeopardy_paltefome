import { useRef, useCallback } from "react";

type SoundType =
  | "correct"
  | "incorrect"
  | "dailyDouble"
  | "timeout"
  | "transition"
  | "click";

export function useSound() {
  const audioContextRef = useRef<AudioContext | null>(null);

  const initAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext ||
        (window as any).webkitAudioContext)();
    }
    return audioContextRef.current;
  }, []);

  const playBeep = useCallback((frequency: number, duration: number) => {
    const audioContext = initAudioContext();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = "sine";

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(
      0.01,
      audioContext.currentTime + duration
    );

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
  }, [initAudioContext]);

  const playSound = useCallback(
    (type: SoundType) => {
      try {
        switch (type) {
          case "correct":
            // Son de succès (do majeur)
            playBeep(523.25, 0.1); // C5
            setTimeout(() => playBeep(659.25, 0.1), 100); // E5
            setTimeout(() => playBeep(783.99, 0.2), 200); // G5
            break;

          case "incorrect":
            // Son d'erreur (basse)
            playBeep(200, 0.3);
            setTimeout(() => playBeep(150, 0.3), 150);
            break;

          case "dailyDouble":
            // Son dramatique
            playBeep(440, 0.15);
            setTimeout(() => playBeep(554.37, 0.15), 150);
            setTimeout(() => playBeep(659.25, 0.15), 300);
            setTimeout(() => playBeep(880, 0.3), 450);
            break;

          case "timeout":
            // Son d'alarme
            for (let i = 0; i < 3; i++) {
              setTimeout(() => {
                playBeep(800, 0.1);
                setTimeout(() => playBeep(600, 0.1), 100);
              }, i * 200);
            }
            break;

          case "transition":
            // Son de transition
            playBeep(440, 0.1);
            setTimeout(() => playBeep(554.37, 0.1), 100);
            setTimeout(() => playBeep(659.25, 0.2), 200);
            break;

          case "click":
            // Son de clic
            playBeep(800, 0.05);
            break;

          default:
            break;
        }
      } catch (error) {
        console.error("Error playing sound:", error);
      }
    },
    [playBeep]
  );

  return { playSound };
}
