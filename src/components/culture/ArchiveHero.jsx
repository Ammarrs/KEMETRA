import { Search, X } from "lucide-react";
import { CONTAINER } from "../Shared";

export default function ArchiveHero({ ar, query, setQuery, category, setCategory, era, setEra, count, reset }) {
  const categories = [["all", "All Categories", "جميع التصنيفات"], ["crafts", "Traditional Crafts & Guilds", "الحرف التقليدية وطوائف الحرفيين"], ["culinary", "Traditional Cuisine", "المطبخ المصري"], ["symbols", "Sacred Symbols", "الرموز المقدسة"], ["voices", "Voices of the Souq", "أصوات السوق"]];
  const eras = [["all", "All Eras (Ancient to Modern)", "كل العصور (من القديم إلى الحديث)"], ["pharaonic", "Pharaonic Antiquity", "العصر الفرعوني"], ["coptic", "Coptic & Byzantine", "العصر القبطي والبيزنطي"], ["islamic", "Islamic", "العصر الإسلامي"], ["living", "Living Heritage", "التراث الحي"]];
  const suggestions = ar ? ["النحاس", "العيش البلدي", "عين حورس", "النخيل"] : ["Copper", "Sun Bread", "Wadjet", "Palm"];
  const inputClass = "w-full min-w-0 max-w-full rounded bg-[#0c131f] min-h-12 px-3 py-3 text-sm text-[#e8dcbe] outline-none focus:ring-1 focus:ring-gold";

  return (
    <section id="all-dimensions" className="relative isolate overflow-hidden scroll-mt-[88px] bg-gradient-to-b from-[#121b2a] to-[#0c131f] pb-16 pt-10 text-[#e8dcbe]">
      <div className="pointer-events-none absolute -end-32 -top-32 -z-10 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -start-20 top-1/2 -z-10 h-80 w-80 rounded-full bg-[#2e5d65]/20 blur-3xl" />
      <div className={CONTAINER}>
        <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] font-bold uppercase tracking-widest text-gold">
          <span>{ar ? "سجل التراث / السلسلة الرابعة / التراث الثقافي" : "Archive Register / Series IV / Cultural Heritage"}</span>
          <span>{ar ? "١٩ عنصرًا ثقافيًا" : "19 cultural entries"}</span>
        </div>
        <div className="my-8 grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="mb-3 inline-block rounded bg-gold/15 px-2 py-1 text-[11px] font-bold uppercase tracking-widest text-gold-light">{ar ? "التراث الحي والتصنيف الثقافي" : "Living Traditions & Taxonomy"}</p>
            <h1 className="font-display text-[clamp(2rem,4.8vw,3.5rem)] font-semibold leading-[1.18] text-[#fbf7ee] rtl:font-body">
              {ar ? "الأبعاد الثقافية و" : "Cultural Dimensions & "}<span className="italic text-[#d4af37]">{ar ? "التراث الحي" : "Living Heritage"}</span>
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 md:text-lg text-[#e8dcbe]/85">{ar ? "اكتشف الحرف المصرية والمطبخ الأصيل والرموز والقصص التي تنتقل عبر الأجيال." : "Explore Egyptian crafts, traditional cuisine, symbols and stories passed down through generations."}</p>
          </div>
          <div className="rounded bg-[#121b2a] p-4 lg:col-span-4">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-widest text-gold">{ar ? "فهرس المجموعة" : "Collection Index"}</p>
            <div className="grid grid-cols-3 gap-2 text-center">
              {[[6, ar ? "حرف" : "Crafts"], [6, ar ? "أطعمة" : "Foods"], [6, ar ? "رموز" : "Symbols"]].map(([count, label]) => (
                <div key={label} className="min-w-0 rounded bg-[#0c131f] p-2 sm:p-3"><p className="font-display text-xl text-gold-light">{count}</p><p className="text-xs">{label}</p></div>
              ))}
            </div>
          </div>
        </div>
        <div className="rounded-lg bg-[#121b2a] p-4 sm:p-6">
          <div className="grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="relative min-w-0 sm:col-span-2">
              <Search className="absolute start-3 top-3.5 h-5 w-5 text-gold" />
              <input aria-label={ar ? "البحث في التراث" : "Search heritage"} value={query} onChange={(event) => setQuery(event.target.value)} placeholder={ar ? "ابحث في أرشيف التراث..." : "Search the heritage archive..."} className={`${inputClass} ps-11 pe-10`} />
              {query && <button type="button" aria-label={ar ? "مسح البحث" : "Clear search"} onClick={() => setQuery("")} className="absolute end-3 top-3.5 text-gold"><X className="h-5 w-5" /></button>}
            </div>
            <select aria-label={ar ? "التصنيف" : "Category"} value={category} onChange={(event) => setCategory(event.target.value)} className={inputClass}>{categories.map(([value, en, arabic]) => <option key={value} value={value}>{ar ? arabic : en}</option>)}</select>
            <select aria-label={ar ? "العصر" : "Era"} value={era} onChange={(event) => setEra(event.target.value)} className={inputClass}>{eras.map(([value, en, arabic]) => <option key={value} value={value}>{ar ? arabic : en}</option>)}</select>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold uppercase text-gold">{ar ? "اقتراحات البحث:" : "Suggested searches:"}</span>
            {suggestions.map((item) => <button key={item} type="button" onClick={() => { setCategory("all"); setEra("all"); setQuery(item); }} className={`rounded px-3 py-2 transition-colors ${query === item ? "bg-gold text-[#0c131f]" : "bg-[#0c131f] hover:bg-gold/20 hover:text-gold"}`}>{item}</button>)}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gold/15 pt-3 text-xs">
            <span role="status">{ar ? "النتائج:" : "Results:"} {count}</span>
            {(query || category !== "all" || era !== "all") && <button type="button" onClick={reset} className="min-h-11 text-gold-light hover:underline">{ar ? "إعادة ضبط عوامل التصفية" : "Reset filters"}</button>}
          </div>
        </div>
      </div>
    </section>
  );
}
