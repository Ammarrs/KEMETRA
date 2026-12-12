import { useState } from "react";
import { Play, Pause, RotateCcw, RotateCw, ChevronDown, Volume2, VolumeX, Subtitles } from "lucide-react";
import { CONTAINER } from "../Shared";
import ArchivePhoto from "./ArchivePhoto";
import useStoryPlayer from "./useStoryPlayer";
import story from "../../data/copperStory";
import { narrationTracks } from "../../data/narrationTracks";

const waveforms = {"ar": [98, 90, 86, 88, 93, 86, 94, 88, 87, 89, 85, 91, 86, 94, 86, 91, 100, 87, 82, 92, 80, 93, 83, 88, 94, 86, 92, 85, 99, 88, 97, 86, 84], "en": [94, 100, 88, 82, 84, 64, 98, 88, 83, 84, 85, 77, 74, 72, 79, 77, 73, 87, 79, 78, 95, 85, 79, 86, 87, 86, 73, 82, 88, 75, 71, 90, 71]};

function formatTime(seconds) {
  const value = Math.floor(Number.isFinite(seconds) ? seconds : 0);
  return `${Math.floor(value / 60)}:${String(value % 60).padStart(2, "0")}`;
}

export default function ArchiveVoices({ ar }) {
  const player = useStoryPlayer(ar ? "ar" : "en");
  const [showTranscript, setShowTranscript] = useState(false);
  const { language, playing, position, duration, error } = player;
  const progress = duration ? Math.min(1, position / duration) : 0;
  const waveform = waveforms[language];
  const controlClass = "inline-flex min-h-11 min-w-11 items-center justify-center rounded p-2 text-[#e8dcbe]/80 transition-colors hover:bg-gold/15 hover:text-gold-light disabled:opacity-40";
  const playbackError = ar ? "تعذر تشغيل الحكاية. حاول مرة أخرى." : "The story could not be played. Please try again.";

  return (
    <section id="voices-journey" className="bg-background py-12 md:py-24">
      <div className={CONTAINER}>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-teal"><span className="h-2.5 w-2.5 shrink-0 rounded-full bg-teal" />{ar ? "البعد الرابع • الخريطة الصوتية" : "Dimension IV • Auditory Cartography"}</p>
            <h2 className="mt-2 font-display text-[clamp(1.65rem,3.2vw,2.5rem)] font-semibold leading-[1.25] text-foreground rtl:font-body">{ar ? "أصوات السوق والنيل" : "Voices of the Souq & Nile"} {!ar && <span lang="ar" dir="rtl" className="font-body italic font-normal text-muted">(اسمع الحكاية والتراث الشفاهي)</span>}</h2>
            <p className="mt-2 max-w-2xl text-[15px] leading-6 text-muted-foreground">{ar ? "استمع إلى حكاية موثقة من ورش النحاس بالقاهرة القديمة، وتعرف على المهارات المتوارثة والتحديات التي تواجه الحرفيين." : "Listen to a documented story from the copper workshops of historic Cairo, and discover the skills passed down through generations and the challenges facing artisans."}</p>
          </div>
          <span className="flex max-w-full self-start items-center gap-2 rounded bg-surface-secondary px-3 py-1.5 text-xs md:max-w-[240px] md:self-end text-foreground"><span className="h-2 w-2 shrink-0 rounded-full bg-terracotta" />{ar ? "الأرشيف الصوتي • القاهرة القديمة" : "Sound Archive · Historic Cairo"}</span>
        </div>
        <article className="mt-8 md:mt-10 overflow-hidden rounded-2xl bg-[#0c131f] text-[#e8dcbe] shadow-2xl">
          <div className="grid min-w-0 lg:grid-cols-12">
            <div className="relative min-h-[260px] overflow-hidden sm:min-h-[320px] lg:col-span-5">
              <ArchivePhoto id="amm-gaber" ar={ar} className="absolute inset-0 h-full w-full object-cover opacity-90" />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#0c131f] via-[#0c131f]/30 to-transparent p-5 sm:p-6">
                <p className="text-[11px] font-bold uppercase tracking-widest text-gold-light">{ar ? "حكاية موثقة • صورة توضيحية" : "Documented story · Illustrative image"}</p>
                <h3 className="mt-2 font-display text-xl leading-snug text-white sm:text-2xl rtl:font-body">{ar ? "إيقاعات النحاس: حكاية عم مسعد" : "The Copper Rhythms: Masad’s Story"}</h3>
                <p className="mt-2 text-xs text-[#e8dcbe]/80">{ar ? "الجمالية، القاهرة • تقرير الشروق، يونيو 2026" : "Gamaleya, Cairo · Al Shorouk, June 2026"}</p>
              </div>
            </div>
            <div className="flex min-w-0 flex-col justify-between gap-5 p-4 sm:p-6 lg:col-span-7 lg:p-9">
              {[["ar", player.arabicRef], ["en", player.englishRef]].map(([value, audioRef]) => (
                <audio
                  key={value}
                  ref={audioRef}
                  src={narrationTracks[value]}
                  playsInline
                  preload="auto"
                  muted={player.muted}
                  onLoadedMetadata={player.syncAudio}
                  onTimeUpdate={player.syncAudio}
                  onSeeked={player.syncAudio}
                  onPlay={player.syncAudio}
                  onPause={player.syncAudio}
                  onEnded={player.syncAudio}
                  onError={player.syncAudio}
                />
              ))}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-[#2e5d65]/50 px-2 py-1 text-[11px] font-bold text-gold-light">MP3 / 44.1 kHz</span>
                  <span className="text-xs text-[#e8dcbe]/65">{ar ? "سرد صوتي • ليس مقابلة أصلية" : "Narrated story · Not an original interview"}</span>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-[#e8dcbe]/80">{ar ? "لغة الحكاية" : "Story language"}</span>
                <div dir="ltr" className="inline-flex rounded border border-gold/35 bg-[#121b2a] p-1" role="group" aria-label={ar ? "لغة الحكاية" : "Story language"}>
                  {[["ar", "العربية"], ["en", "English"]].map(([value, label]) => <button key={value} lang={value} type="button" aria-pressed={language === value} onClick={() => player.changeLanguage(value)} className={`min-h-10 rounded px-3 text-xs font-semibold transition-colors ${language === value ? "bg-gold text-[#0c131f]" : "text-[#e8dcbe] hover:bg-gold/15"}`}>{label}</button>)}
                </div>
              </div>
              <div dir="ltr" className="min-w-0">
                <div className="mb-1 flex items-center justify-between gap-2 text-[11px] tabular-nums text-[#e8dcbe]/75">
                  <span>{formatTime(position)}</span>
                  <span dir={ar ? "rtl" : "ltr"} className="text-center font-semibold uppercase tracking-wide text-gold-light">{ar ? "إيقاعات النحاس" : "Copper Rhythms"}</span>
                  <span>{formatTime(duration)}</span>
                </div>
                <div className="relative flex h-12 items-center overflow-hidden rounded bg-[#121b2a] px-3">
                  <div aria-hidden="true" className="flex h-8 w-full max-w-[240px] items-end gap-[3px]">
                    {waveform.map((height, index) => <span key={index} className={`min-w-0 flex-1 rounded-sm transition-colors ${index / waveform.length < progress ? "bg-gold-light" : "bg-[#e8dcbe]/30"}`} style={{ height: `${height}%` }} />)}
                  </div>
                  <span aria-hidden="true" className="pointer-events-none absolute bottom-0 start-0 h-0.5 bg-gold" style={{ width: `${progress * 100}%` }} />
                  <input type="range" aria-label={ar ? "موضع الحكاية" : "Story position"} min="0" max={duration || 1} step="0.1" value={Math.min(position, duration || 0)} disabled={!duration} onChange={(event) => player.seek(Number(event.target.value))} className="absolute inset-0 h-full w-full cursor-pointer opacity-0 focus-visible:opacity-100 accent-[#c69c4d]" />
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div dir="ltr" className="flex items-center gap-1 sm:gap-2">
                  <button type="button" aria-label={ar ? "رجوع 10 ثوانٍ" : "Back 10 seconds"} disabled={!duration} onClick={() => player.seek(position - 10)} className={controlClass}><RotateCcw className="h-5 w-5" /><span className="ms-1 text-xs">10</span></button>
                  <button type="button" aria-label={playing ? (ar ? "إيقاف مؤقت" : "Pause") : (ar ? "تشغيل الحكاية" : "Play story")} onClick={player.togglePlay} className="flex h-14 w-14 items-center justify-center rounded-lg bg-gold text-[#0c131f] shadow-lg transition-all hover:scale-105 hover:bg-gold-light active:scale-95 motion-reduce:transform-none">{playing ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}</button>
                  <button type="button" aria-label={ar ? "تقديم 30 ثانية" : "Forward 30 seconds"} disabled={!duration} onClick={() => player.seek(position + 30)} className={controlClass}><RotateCw className="h-5 w-5" /><span className="ms-1 text-xs">30</span></button>
                  <button type="button" aria-label={player.muted ? (ar ? "إلغاء الكتم" : "Unmute") : (ar ? "كتم الصوت" : "Mute")} onClick={player.toggleMute} aria-pressed={player.muted} className={controlClass}>{player.muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}</button>
                </div>
                <button type="button" aria-expanded={showTranscript} aria-controls="culture-story-transcript" onClick={() => setShowTranscript(!showTranscript)} className="flex min-h-11 max-w-full items-center gap-2 rounded bg-[#121b2a] px-3 py-2 text-start text-xs font-semibold text-[#e8dcbe] transition-colors hover:bg-gold/15"><Subtitles className="h-4 w-4 shrink-0 text-gold-light" />{ar ? "نص الحكاية باللغتين" : "Bilingual Transcript"}<ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${showTranscript ? "rotate-180" : ""}`} /></button>
              </div>
              {error && <p role="alert" className="text-xs leading-5 text-gold-light">{playbackError}</p>}
            </div>
          </div>
          {showTranscript && <div id="culture-story-transcript" className="border-t border-gold/20 bg-[#121b2a] p-5 sm:p-8">
            <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
              {[["en", "English narration script"], ["ar", "نص السرد العربي"]].map(([value, label]) => <div key={value} lang={value} dir={value === "ar" ? "rtl" : "ltr"} className="min-w-0 text-sm leading-7"><p className="mb-3 text-xs font-bold text-gold-light">{label}</p><p>{story[value].join(" ")}</p></div>)}
            </div>
          </div>}
        </article>
      </div>
    </section>
  );
}
