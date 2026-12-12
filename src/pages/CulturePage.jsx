import { useEffect, useState } from "react";
import { Grid2X2 } from "lucide-react";
import { useSettings } from "../context/Settings/SettingsContext";
import { CONTAINER } from "../components/Shared";
import ArchiveHero from "../components/culture/ArchiveHero";
import { CraftsCollection, CulinaryCollection, SymbolsCollection } from "../components/culture/ArchiveCollections";
import ArchiveDetails from "../components/culture/ArchiveDetails";
import ArchiveVoices from "../components/culture/ArchiveVoices";
import { CRAFTS, FOODS, SYMBOLS, FEATURED_FOOD, VOICE, matchesCultureItem } from "../data/cultureArchiveData";
import "../components/culture/culture.css";

export default function CulturePage() {
  const { language } = useSettings();
  const ar = language === "العربية";
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [era, setEra] = useState("all");
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState("all-dimensions");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const id = window.location.hash.slice(1);
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  function reset() {
    setQuery("");
    setCategory("all");
    setEra("all");
    setActive("all-dimensions");
  }

  function matches(item) {
    return matchesCultureItem(item, query, category, era);
  }

  const crafts = CRAFTS.filter(matches);
  const foods = FOODS.filter(matches);
  const symbols = SYMBOLS.filter(matches);
  const featured = matches(FEATURED_FOOD);
  const voices = matches(VOICE);
  const links = [
    ["all-dimensions", ar ? "كل الأبعاد" : "All Dimensions", true],
    ["traditional-crafts", ar ? "الحرف التقليدية والحرفيون" : "Traditional Crafts & Artisans", crafts.length > 0],
    ["culinary-eternity", ar ? "المطبخ الأصيل" : "Traditional Cuisine", foods.length > 0 || featured],
    ["sacred-symbols", ar ? "الرموز المقدسة" : "Sacred Symbols & Meanings", symbols.length > 0],
    ["voices-journey", ar ? "أصوات السوق والنيل" : "Voices of the Souq & Nile", voices]
  ];

  return (
    <main lang={ar ? "ar" : "en"} dir={ar ? "rtl" : "ltr"} className="culture-page min-h-screen bg-background font-body text-foreground">
      <ArchiveHero ar={ar} query={query} setQuery={setQuery} category={category} setCategory={setCategory} era={era} setEra={setEra} reset={reset} count={crafts.length + foods.length + symbols.length + Number(featured) + Number(voices)} />
      <div className="culture-nav sticky top-[87px] z-30 border-b border-divider bg-surface shadow-sm">
        <div className={`${CONTAINER} flex min-w-0 items-center justify-between gap-2 py-2`}>
          <nav className="culture-nav-scroll flex min-w-0 flex-1 items-center gap-1 overflow-x-auto whitespace-nowrap py-1" aria-label={ar ? "أقسام الثقافة" : "Culture sections"}>
            {links.filter((link) => link[2]).map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => { if (id === "all-dimensions") reset(); else setActive(id); }} aria-current={(links.some((link) => link[0] === active && link[2]) ? active : "all-dimensions") === id ? "location" : undefined} className={`shrink-0 rounded px-3 py-2.5 text-[13px] font-semibold transition-colors ${(links.some((link) => link[0] === active && link[2]) ? active : "all-dimensions") === id ? "bg-gold text-[#0c131f]" : "text-foreground hover:bg-surface-secondary"}`}>{label}</a>)}
          </nav>
          <button type="button" aria-label={ar ? "عرض شبكي مضغوط" : "Compact grid"} aria-pressed={compact} title={ar ? "تغيير حجم العرض" : "Toggle compact grid"} onClick={() => setCompact(!compact)} className={`shrink-0 rounded p-3 ${compact ? "bg-gold text-[#0c131f]" : "bg-surface-secondary"}`}><Grid2X2 className="h-4 w-4" /></button>
        </div>
      </div>
      <CraftsCollection items={crafts} ar={ar} compact={compact} onDetails={setSelected} />
      <CulinaryCollection items={foods} featured={featured ? FEATURED_FOOD : null} ar={ar} compact={compact} onDetails={setSelected} />
      <SymbolsCollection items={symbols} ar={ar} compact={compact} onDetails={setSelected} />
      {voices && <ArchiveVoices ar={ar} />}
      {!crafts.length && !foods.length && !symbols.length && !featured && !voices && <div className={`${CONTAINER} py-20 text-center`}><p className="text-lg">{ar ? "لا توجد نتائج مطابقة." : "No matching results."}</p><button type="button" onClick={reset} className="mt-4 rounded bg-gold px-4 py-2 font-semibold text-[#0c131f]">{ar ? "إعادة ضبط عوامل التصفية" : "Reset filters"}</button></div>}
      {selected && <ArchiveDetails item={selected} ar={ar} onClose={() => setSelected(null)} />}
    </main>
  );
}
