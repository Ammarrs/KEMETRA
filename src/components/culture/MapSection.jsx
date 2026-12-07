import { CONTAINER, EYEBROW, HEADING } from "./cultureStyles";
import { ButtonLink, HeritagePhoto } from "./CultureUI";

export default function MapSection({ language, ui }) {
  return <section className="bg-secondary py-[48px] text-background dark:bg-background dark:text-foreground md:py-[64px]" aria-labelledby="landscape-title"><div className={`${CONTAINER} grid items-center gap-[32px] md:grid-cols-[minmax(0,300px)_minmax(0,1fr)] lg:grid-cols-[minmax(0,544px)_minmax(0,1fr)] lg:gap-[72px]`}>
    <HeritagePhoto file="philae.jpg" className="h-[220px] rounded-[4px] md:h-[330px] lg:h-[360px]" alt={language === "en" ? "Philae Temple seen across the Nile in Aswan" : "معبد فيلة من مياه النيل في أسوان"} />
    <div><p className={`${EYEBROW.replace("text-muted", "text-gold")}`}>{ui.landscape}</p><h2 id="landscape-title" className={`${HEADING} mt-[24px] md:max-lg:text-[32px] md:max-lg:leading-[40px]`}>{ui.mapTitle}</h2><p className="mt-[16px] max-w-[620px] text-[15px] leading-[24px] text-[#c3bfb6]">{ui.mapText}</p><p className="my-[16px] text-[13px] leading-[20px] text-[#c3bfb6]">{ui.mapPlaces}</p><ButtonLink href="/explore-map">{ui.exploreMap}</ButtonLink></div>
  </div></section>;
}
