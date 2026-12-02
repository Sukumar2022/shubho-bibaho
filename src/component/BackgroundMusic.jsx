import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Volume2, VolumeX, Music } from "lucide-react";

export default function BackgroundMusic({
  src = "/audio/wedding-song.mp3",
  label = "শুভ সানাই ও গান",
  volume = 0.45,
}) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.loop = true;
    audio.volume = volume;

    const tryPlay = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
        removeListeners();
      } catch {
        setIsPlaying(false);
      }
    };

    const handleUserGesture = () => {
      tryPlay();
    };

    const removeListeners = () => {
      window.removeEventListener("pointerdown", handleUserGesture);
      window.removeEventListener("keydown", handleUserGesture);
      window.removeEventListener("scroll", handleUserGesture);
    };

    tryPlay();

    window.addEventListener("pointerdown", handleUserGesture, { passive: true });
    window.addEventListener("keydown", handleUserGesture, { passive: true });
    window.addEventListener("scroll", handleUserGesture, { passive: true });

    return () => {
      removeListeners();
    };
  }, [src, volume]);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        audio.volume = volume;
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  return (
    <>
      <audio ref={audioRef} src={src} preload="auto" />

      <motion.button
        type="button"
        onClick={toggleMusic}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        aria-label={isPlaying ? "গান বন্ধ করুন" : "গান চালান"}
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full border border-[#E5B84B]/80 bg-[#2B120E]/90 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#FAF3E3] shadow-xl backdrop-blur-xs hover:bg-[#3E1A14] transition-colors cursor-pointer"
      >
        <Music className="w-4 h-4 text-[#F4A922]" />
        <span className="hidden sm:inline">{label}</span>
        {isPlaying ? (
          <Volume2 className="w-4 h-4 text-[#F4A922]" />
        ) : (
          <VolumeX className="w-4 h-4 text-[#E6B89C]" />
        )}
      </motion.button>
    </>
  );
}