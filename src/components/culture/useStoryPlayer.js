import { useEffect, useRef, useState } from "react";

const trackDurations = { ar: 47.386063, en: 53.629375 };

export default function useStoryPlayer(initialLanguage) {
  const [language, setLanguage] = useState(initialLanguage);
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(trackDurations[initialLanguage]);
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState("");
  const arabicRef = useRef(null);
  const englishRef = useRef(null);
  const activeLanguage = useRef(initialLanguage);
  const playRequest = useRef(0);

  useEffect(() => {
    const arabic = arabicRef.current;
    const english = englishRef.current;
    return () => {
      arabic?.pause();
      english?.pause();
    };
  }, []);

  function getAudio(value = activeLanguage.current) {
    return value === "ar" ? arabicRef.current : englishRef.current;
  }

  function getDuration(audio, value = activeLanguage.current) {
    return Number.isFinite(audio.duration) && audio.duration > 0
      ? audio.duration
      : trackDurations[value];
  }

  function syncAudio(event) {
    const audio = event.currentTarget;
    if (audio !== getAudio()) return;
    setDuration(getDuration(audio));
    setPosition(audio.currentTime);
    setPlaying(!audio.paused && !audio.ended);
    if (audio.error) setError("playback");
  }

  async function playAudio(audio) {
    const request = ++playRequest.current;
    setError("");
    try {
      await audio.play();
    } catch {
      if (request === playRequest.current && audio === getAudio()) {
        setPlaying(false);
        setError("playback");
      }
    }
  }

  function changeLanguage(value) {
    if (value === activeLanguage.current) return;
    const current = getAudio();
    const next = getAudio(value);
    if (!current || !next) return;
    const resume = !current.paused && !current.ended;
    const progress = Math.min(1, Math.max(0, current.currentTime / getDuration(current)));
    const nextDuration = getDuration(next, value);
    const nextPosition = progress * nextDuration;

    activeLanguage.current = value;
    playRequest.current++;
    current.pause();
    next.currentTime = nextPosition;
    setLanguage(value);
    setPosition(nextPosition);
    setDuration(nextDuration);
    setError("");
    setPlaying(resume);
    if (resume) playAudio(next);
  }

  function togglePlay() {
    const audio = getAudio();
    if (!audio) return;
    if (!audio.paused) {
      playRequest.current++;
      audio.pause();
      setPlaying(false);
      return;
    }
    if (audio.ended || audio.currentTime >= getDuration(audio) - 0.05) audio.currentTime = 0;
    playAudio(audio);
  }

  function seek(value) {
    const audio = getAudio();
    if (!audio) return;
    audio.currentTime = Math.max(0, Math.min(getDuration(audio), value));
    setPosition(audio.currentTime);
  }

  return {
    language, arabicRef, englishRef, playing, position, duration, muted,
    error, changeLanguage, togglePlay, seek, syncAudio,
    toggleMute: () => setMuted((value) => !value)
  };
}
