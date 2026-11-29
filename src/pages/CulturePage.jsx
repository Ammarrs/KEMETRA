import { useSettings } from "../context/Settings/SettingsContext";
import { text } from "../data/cultureText";
import CultureHero from "../components/culture/CultureHero";
import HeritageCategories from "../components/culture/HeritageCategories";
import ConnectionCard from "../components/culture/ConnectionCard";
import MuseumStories from "../components/culture/MuseumStories";
import HistorySection from "../components/culture/HistorySection";
import MapSection from "../components/culture/MapSection";

export default function CulturePage() {
  const settings = useSettings();
  const language = settings.language === "العربية" ? "ar" : "en";
  const ui = text[language];
  return <main id="main-content" tabIndex={-1} lang={language} dir={language === "ar" ? "rtl" : "ltr"} className="min-h-screen bg-background font-body text-[15px] text-foreground outline-none antialiased select-none [&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-offset-4 [&_a]:focus-visible:outline-gold" onCopy={event => event.preventDefault()}>
    <CultureHero language={language} ui={ui} />
    <HeritageCategories language={language} ui={ui} />
    <ConnectionCard ui={ui} />
    <MuseumStories language={language} ui={ui} />
    <HistorySection language={language} ui={ui} />
    <MapSection language={language} ui={ui} />
  </main>;
}
