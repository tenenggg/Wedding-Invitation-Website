import { useEffect, useRef } from "react";

export default function BackgroundMusic() {
  const audioRef = useRef(null);

  useEffect(() => {
    const playMusic = () => {
      audioRef.current?.play().catch(() => {});
    };
    window.addEventListener("click", playMusic, { once: true });
    return () => window.removeEventListener("click", playMusic);
  }, []);

  return (
    <audio ref={audioRef} src="/bg-music.mp3" loop preload="auto" />
  );
}
