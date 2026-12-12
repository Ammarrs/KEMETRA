import { useEffect, useRef } from "react";
import { X, MapPin } from "lucide-react";
import ArchivePhoto from "./ArchivePhoto";
import ArchiveGlyph from "./ArchiveGlyph";
import { CULTURE_IMAGES } from "../../data/cultureArchiveData";

export default function ArchiveDetails({ item, ar, onClose }) {
  const dialog = useRef(null);
  const language = ar ? "ar" : "en";

  useEffect(() => {
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog ref={dialog} aria-labelledby="archive-detail-title" onCancel={(event) => { event.preventDefault(); onClose(); }} onClick={(event) => { if (event.target === dialog.current) onClose(); }} lang={language} dir={ar ? "rtl" : "ltr"} className="m-auto max-h-[85dvh] w-[calc(100%_-_2rem)] max-w-[620px] overflow-y-auto rounded-xl border border-divider bg-background p-0 text-foreground shadow-2xl backdrop:bg-black/65">
      <div className="relative min-w-0">
        <button type="button" onClick={onClose} aria-label={ar ? "إغلاق" : "Close details"} className="absolute end-4 top-4 z-10 rounded-full bg-[#0c131f] p-2 text-white transition-colors hover:bg-gold hover:text-[#0c131f]"><X className="h-5 w-5" /></button>
        {CULTURE_IMAGES[item.id] && <ArchivePhoto key={item.id} id={item.id} ar={ar} className="h-48 w-full object-cover sm:h-64" />}
        <div className="p-5 pt-12 sm:p-7 sm:pt-12">
          {item.glyph && <ArchiveGlyph id={item.id} className="mb-3 h-16 w-16 text-gold" />}
          {item.badge && <p className="text-xs font-bold uppercase tracking-wider text-muted">{ar ? item.badgeAr : item.badge}</p>}
          <h2 id="archive-detail-title" className="mt-3 font-display text-2xl sm:text-3xl rtl:font-body">{item.title[language]}</h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">{item.description[language]}</p>
          {item.location && <p className="mt-5 flex items-center gap-2 text-sm"><MapPin className="h-4 w-4 text-gold" />{item.location[language]}</p>}
          {item.period && <p className="mt-3 text-xs text-muted-foreground">{ar ? item.periodAr : item.period}</p>}
          {item.tags && <div className="mt-4 flex flex-wrap gap-2">{(ar ? item.tagsAr : item.tags).map((tag) => <span key={tag} className="rounded bg-surface-secondary px-3 py-1 text-xs">{tag}</span>)}</div>}
          <div className="mt-6 flex justify-end border-t border-divider pt-4">
            <button type="button" onClick={onClose} className="min-h-11 rounded bg-gold px-5 py-2 text-sm font-semibold text-[#0c131f] hover:bg-gold-light">{ar ? "العودة إلى المجموعة" : "Back to collection"}</button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
