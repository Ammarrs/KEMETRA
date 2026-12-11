import { useRef, useState, useEffect } from "react";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Gauge,
  ChevronDown,
  Music2,
  Headphones,
} from "lucide-react";

export default function ListeningRoom({
  audioSrc = "",
  coverSrc = "",
  title = "",
  category = "",
}) {
  const audioRef = useRef(null);
  const rafRef = useRef(null);

  const [playing, setPlaying] = useState(false);
  const [seeking, setSeeking] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [speed, setSpeed] = useState(1);
  const [showSpeed, setShowSpeed] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgLoaded(false);
    setImgError(false);
  }, [coverSrc]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.playbackRate = speed;
  }, [speed]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  // تحديث سلس للتقدم أثناء التشغيل
  useEffect(() => {
    if (!playing || seeking) return;

    const tick = () => {
      if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafRef.current);
  }, [playing, seeking]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        console.error("Playback error:", error);
      }
    } else {
      audio.pause();
    }
  };

  const formatTime = (time) => {
    if (!Number.isFinite(time)) return "00:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  };

  const progress = duration ? (currentTime / duration) * 100 : 0;

  const commitSeek = () => {
    if (audioRef.current) audioRef.current.currentTime = currentTime;
    setSeeking(false);
  };

  return (
    <section className="w-full overflow-hidden rounded-xl border border-[#D6B56D]/20 bg-[#101827] p-5 text-[#F5F0E6] shadow-xl md:p-7 my-3">
      <audio
        ref={audioRef}
        src={audioSrc}
        preload="metadata"
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false);
          setCurrentTime(0);
        }}
      />

      {/* Header */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D6B56D]/20 bg-[#D6B56D]/10">
            <Headphones size={18} className="text-[#D6B56D]" />
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[2.5px] text-[#D6B56D]">
              KEMETRA
            </p>
            <p className="mt-0.5 text-xs text-[#929AA8]">Listening Room</p>
          </div>
        </div>
      </div>

      {/* Main Player */}
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
        {/* Cover */}
        <div
          className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border bg-gradient-to-br from-[#29364A] to-[#141E2D] transition-all duration-500 sm:h-24 sm:w-24 ${playing
            ? "border-[#D6B56D]/60 shadow-[0_0_24px_rgba(214,181,109,0.25)]"
            : "border-[#D6B56D]/20 shadow-none"
            }`}
        >
          {coverSrc && !imgError ? (
            <img
              src={coverSrc}
              alt={title}
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgError(true)}
              className={`h-full w-full object-cover transition-all duration-700 ease-out ${imgLoaded ? "opacity-100" : "opacity-0"
                } ${playing ? "scale-110" : "scale-100"}`}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <Music2
                size={32}
                strokeWidth={1.2}
                className={`text-[#D6B56D] transition-transform duration-500 ${playing ? "scale-110" : "scale-100"
                  }`}
              />
            </div>
          )}
        </div>

        {/* Track */}
        <div className="min-w-0 flex-1">
          <div className="mb-4">
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-[2px] text-[#D6B56D]">
              NOW PLAYING
            </p>
            <h2 className="font-serif text-xl text-[#F5F0E6]">{title}</h2>
            <p className="mt-1 text-xs text-[#929AA8]">{category}</p>
          </div>

          {/* Progress */}
          <div className="flex items-center gap-3">
            <span className="w-10 text-[11px] tabular-nums text-[#929AA8]">
              {formatTime(currentTime)}
            </span>

            <input
              type="range"
              min="0"
              max={duration || 0}
              step="0.01"
              value={Math.min(currentTime, duration || 0)}
              onChange={(e) => {
                setSeeking(true);
                setCurrentTime(Number(e.target.value));
              }}
              onMouseUp={commitSeek}
              onTouchEnd={commitSeek}
              onKeyUp={commitSeek}
              disabled={!duration}
              aria-label="Seek"
              style={{
                background: `linear-gradient(to right, #D6B56D ${progress}%, #354052 ${progress}%)`,
              }}
              className="h-1 min-w-0 flex-1 cursor-pointer appearance-none rounded-full accent-[#D6B56D] disabled:cursor-default [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#D6B56D] [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:duration-150 hover:[&::-webkit-slider-thumb]:scale-125"
            />

            <span className="w-10 text-right text-[11px] tabular-nums text-[#929AA8]">
              {formatTime(duration)}
            </span>
          </div>
        </div>

        {/* Play Button */}
        <button
          onClick={togglePlay}
          aria-label={playing ? "Pause" : "Play"}
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#D6B56D] text-[#101827] shadow-lg shadow-[#D6B56D]/10 transition-all duration-200 ease-out hover:scale-105 hover:bg-[#E6C681] active:scale-95"
        >
          {playing ? (
            <Pause size={23} fill="currentColor" />
          ) : (
            <Play size={23} fill="currentColor" className="ml-1" />
          )}
        </button>
      </div>

      {/* Footer Controls */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
        <div className="flex items-center gap-4">
          {/* Volume */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setVolume(volume === 0 ? 0.7 : 0)}
              aria-label="Toggle mute"
              className="text-[#929AA8] transition-colors duration-200 hover:text-[#D6B56D]"
            >
              {volume === 0 ? <VolumeX size={17} /> : <Volume2 size={17} />}
            </button>

            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              aria-label="Volume"
              className="w-20 cursor-pointer accent-[#D6B56D]"
            />
          </div>

          {/* Speed */}
          <div className="relative">
            <button
              onClick={() => setShowSpeed(!showSpeed)}
              className="flex items-center gap-1.5 text-xs text-[#929AA8] transition-colors duration-200 hover:text-[#D6B56D]"
            >
              <Gauge size={15} />
              {speed}x
              <ChevronDown
                size={13}
                className={`transition-transform duration-200 ${showSpeed ? "rotate-180" : ""
                  }`}
              />
            </button>

            <div
              className={`absolute bottom-full left-0 z-10 mb-2 w-28 origin-bottom-left overflow-hidden rounded-lg border border-white/10 bg-[#1B2738] shadow-xl transition-all duration-200 ease-out ${showSpeed
                ? "visible translate-y-0 scale-100 opacity-100"
                : "invisible translate-y-1 scale-95 opacity-0"
                }`}
            >
              {[0.75, 1, 1.25, 1.5, 2].map((value) => (
                <button
                  key={value}
                  onClick={() => {
                    setSpeed(value);
                    setShowSpeed(false);
                  }}
                  className={`block w-full px-3 py-2 text-left text-xs transition-colors duration-150 hover:bg-white/5 ${speed === value ? "text-[#D6B56D]" : "text-[#B7BFCA]"
                    }`}
                >
                  {value}x
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="text-[10px] uppercase tracking-[1.5px] text-[#697486]">
          KEMETRA AUDIO EXPERIENCE
        </p>
      </div>
    </section>
  );
}