import { ArrowUpRight, MapPin, ArrowRight } from "lucide-react";
import { CONTAINER } from "../Shared";
import ArchivePhoto from "./ArchivePhoto";
import ArchiveGlyph from "./ArchiveGlyph";

function CollectionHeading({ label, title, subtitle, description, dark, accent = "text-gold" }) {
  return (
    <div>
      <p className={`flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] ${accent}`}><span className="h-2.5 w-2.5 shrink-0 rounded-full bg-current" />{label}</p>
      <h2 className={`mt-2 font-display text-[clamp(1.65rem,3.2vw,2.5rem)] font-semibold leading-[1.25] rtl:font-body ${dark ? "text-[#fbf7ee]" : "text-foreground"}`}>{title} {subtitle && <span lang="ar" dir="rtl" className={`font-normal italic ${accent}`}>({subtitle})</span>}</h2>
      <p className={`mt-3 max-w-2xl text-[15px] leading-6 ${dark ? "text-[#e8dcbe]/80" : "text-muted-foreground"}`}>{description}</p>
    </div>
  );
}

export function CraftsCollection({ items, ar, compact, onDetails }) {
  const language = ar ? "ar" : "en";
  if (!items.length) return null;
  return (
    <section id="traditional-crafts" className="scroll-mt-[155px] bg-background py-16 md:py-16">
      <div className={CONTAINER}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <CollectionHeading label={ar ? "البعد الأول • الحرف التقليدية" : "Dimension I • Traditional Crafts"} title={ar ? "الحرف الحية وأمهر الحرفيين" : "Living Crafts & Master Artisans"} subtitle={!ar && "صناعات تقليدية"} accent="text-terracotta" description={ar ? "مهارات وتقنيات تقليدية يتوارثها الحرفيون المصريون عبر الأجيال." : "Traditional skills and techniques passed down through generations of Egyptian artisans."} />
          <span className="rounded bg-surface-secondary px-4 py-2 text-xs font-semibold text-muted-foreground">{ar ? `عدد الحرف في المجموعة: ${items.length}` : `${items.length} crafts in the collection`}</span>
        </div>
        <div className={`mt-10 grid gap-6 sm:grid-cols-2 ${compact ? "lg:grid-cols-3 xl:grid-cols-4" : "lg:grid-cols-3"}`}>
          {items.map((item) => (
            <article key={item.id} className="group min-w-0 flex flex-col overflow-hidden rounded-lg border border-divider bg-surface shadow-sm transition-shadow duration-300 hover:shadow-xl">
              <div className={`relative overflow-hidden bg-surface-secondary ${compact ? "h-40" : "h-60"}`}>
                <ArchivePhoto id={item.id} ar={ar} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className={`absolute start-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold ${item.id === "wood-inlay" ? "bg-[#b85d3b] text-white" : item.id === "palm-weaving" ? "bg-gold text-[#0c131f]" : ["copper", "khayamiya"].includes(item.id) ? "bg-[#2e5d65] text-white" : "bg-[#0c131f]/90 text-gold-light"}`}>{ar ? item.badgeAr || item.badge : item.badge}</span>
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-x-2 gap-y-1 bg-gradient-to-t from-[#0c131f] to-transparent px-3 pb-3 pt-8 text-[11px] text-white"><span className="flex items-center gap-1"><MapPin className="h-4 w-4 shrink-0 text-gold" />{item.location[language]}</span><span>{ar ? item.periodAr : item.period}</span></div>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-4 sm:p-6">
                <h3 className="font-display text-xl text-foreground rtl:font-body">{item.title[language]}</h3>
                <p className="flex-1 text-sm leading-6 text-muted-foreground">{item.description[language]}</p>
                <div className="flex flex-wrap gap-1.5">{(ar ? item.tagsAr : item.tags).map((tag) => <span key={tag} className="rounded bg-surface-secondary px-2 py-1 text-[11px] text-muted-foreground">{tag}</span>)}</div>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs font-semibold"><button type="button" onClick={() => onDetails(item)} className="flex min-h-11 items-center gap-1 text-start text-muted transition-colors hover:text-gold">{ar ? "تفاصيل الحرفة" : "Craft details"}<ArrowUpRight className="h-3 w-3 shrink-0 rtl:rotate-90" /></button></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CulinaryCollection({ items, featured, ar, compact, onDetails }) {
  const language = ar ? "ar" : "en";
  if (!items.length && !featured) return null;
  return (
    <section id="culinary-eternity" className="scroll-mt-[155px] bg-surface py-16 md:py-24">
      <div className={CONTAINER}>
        <CollectionHeading label={ar ? "البعد الثاني • التراث الغذائي" : "Dimension II • Culinary Heritage"} title={ar ? "تراث المطبخ المصري الأصيل" : "Ancestral Culinary Heritage"} subtitle={!ar && "المطبخ المصري الأصيل"} accent="text-terracotta" description={ar ? "اكتشف الحبوب والبقول والتوابل والتقاليد التي شكلت المطبخ المصري." : "Explore the grains, legumes, spices and traditions that have shaped Egypt’s cuisine."} />
        {featured && <article className="mt-10 grid overflow-hidden rounded-xl bg-[#0c131f] text-[#e8dcbe] shadow-lg lg:grid-cols-12">
          <div className="relative min-h-0 aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[420px] lg:col-span-7"><ArchivePhoto id={featured.id} ar={ar} className="absolute inset-0 h-full w-full object-cover" /><div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c131f]/50 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0c131f]/40" /></div>
          <div className="flex min-w-0 flex-col justify-center gap-5 p-5 sm:p-7 lg:col-span-5 lg:p-10">
            <p className="text-[11px] font-bold uppercase tracking-widest text-gold">{ar ? "تراث حي" : "Living Heritage"}</p>
            <h3 className="font-display text-[clamp(1.75rem,3vw,2.25rem)] leading-tight text-[#fbf7ee] rtl:font-body">{featured.title[language]}</h3>
            <p className="text-[15px] leading-6">{featured.description[language]}</p>
            <div className="rounded bg-[#121b2a] p-4 text-sm text-gold-light">{ar ? "القمح والنخالة • الخَبز التقليدي" : "Wheat & bran · traditional baking"}</div>
            <button type="button" onClick={() => onDetails(featured)} className="self-start max-w-full rounded bg-gold px-4 py-3 text-sm font-semibold text-[#0c131f] transition-colors hover:bg-gold-light">{ar ? "تفاصيل الخبز المصري" : "Egyptian bread details"}</button>
          </div>
        </article>}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-5">{items.map((item) => (
          <article key={item.id} className="group min-w-0 flex flex-col rounded-lg border border-divider bg-background p-4 shadow-sm transition-shadow hover:shadow-lg">
            <div className={`relative overflow-hidden rounded bg-surface-secondary ${compact ? "h-32" : "h-44"}`}><ArchivePhoto id={item.id} ar={ar} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /><span className={`absolute start-2 top-2 rounded px-2 py-1 text-[10px] font-bold ${item.id === "molokhia" ? "bg-[#2e5d65] text-white" : item.id === "taameya" ? "bg-[#b85d3b] text-white" : item.id === "basbousa" ? "bg-gold text-[#0c131f]" : "bg-[#0c131f]/90 text-white"}`}>{ar ? item.badgeAr || item.badge : item.badge}</span></div>
            <h3 className="mt-4 font-display text-xl text-foreground rtl:font-body">{item.title[language]}</h3>
            <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{item.description[language]}</p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-divider pt-3 text-[11px] text-muted"><span>{ar ? item.periodAr : item.period}</span><button type="button" onClick={() => onDetails(item)} aria-label={`${ar ? "تفاصيل" : "Details"} ${item.title[language]}`} className="inline-flex min-h-11 items-center gap-1 rounded px-2 py-1 hover:bg-surface-secondary"><span>{ar ? "التفاصيل" : "Details"}</span><ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" /></button></div>
          </article>
        ))}</div>
      </div>
    </section>
  );
}

export function SymbolsCollection({ items, ar, compact, onDetails }) {
  const language = ar ? "ar" : "en";
  if (!items.length) return null;
  return (
    <section id="sacred-symbols" className="scroll-mt-[155px] bg-[#0c131f] py-16 md:py-24 text-[#e8dcbe]">
      <div className={CONTAINER}>
        <CollectionHeading dark label={ar ? "البعد الثالث • الرموز المقدسة" : "Dimension III • Sacred Symbols"} title={ar ? "الرموز المقدسة والدلالات الهيروغليفية" : "Sacred Symbols & Hieroglyphic Metaphors"} subtitle={!ar && "رموز الحضارة والمعتقد"} description={ar ? "اكتشف الرموز المصرية القديمة التي تربط التراث بالمعتقدات والحياة اليومية." : "Discover the ancient symbols connecting Egypt’s heritage, beliefs and daily life."} />
        <div className={`mt-10 grid gap-6 sm:grid-cols-2 ${compact ? "lg:grid-cols-3 xl:grid-cols-4" : "lg:grid-cols-3"}`}>{items.map((item) => (
          <article key={item.id} className="group min-w-0 flex flex-col rounded-lg border border-gold/10 bg-[#121b2a] p-4 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-lg motion-reduce:transform-none">
            <div className="flex flex-wrap items-start justify-between gap-2"><span className="flex h-14 w-14 items-center justify-center rounded-lg bg-[#0c131f] text-gold-light"><ArchiveGlyph id={item.id} className="h-10 w-10" /></span></div>
            <h3 className="mt-5 font-display text-2xl text-[#fbf7ee] rtl:font-body">{item.title[language]} {!ar && <span lang="ar" dir="rtl" className="font-body text-xs font-normal text-[#e8dcbe]/65">({item.title.ar})</span>}</h3>
            
            <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-gold-light">{ar ? item.meaningAr : item.meaning}</p>
            <p className="mt-3 flex-1 text-[13px] leading-6 text-[#e8dcbe]/80">{item.description[language]}</p>
            <button type="button" onClick={() => onDetails(item)} className="mt-5 flex min-h-11 items-center justify-between gap-2 border-t border-gold/20 pt-3 text-start text-xs font-semibold text-gold-light hover:text-white">{ar ? "تفاصيل الرمز" : "Symbol details"}<ArrowRight className="h-4 w-4 rtl:rotate-180" /></button>
          </article>
        ))}</div>
      </div>
    </section>
  );
}
