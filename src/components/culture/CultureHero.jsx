import { CONTAINER, EYEBROW } from "./cultureStyles";
import { SiteLink, ButtonLink, HeritagePhoto } from "./CultureUI";

export default function CultureHero({ language, ui }) {
  return (
    <section className="relative isolate overflow-hidden bg-secondary text-background dark:bg-background dark:text-foreground" aria-labelledby="culture-title">
      <HeritagePhoto file="karnak.jpg" eager alt={language === "en" ? "Carved sandstone columns in Karnak’s Great Hypostyle Hall" : "أعمدة حجرية منقوشة في قاعة الأعمدة الكبرى بالكرنك"} className="absolute inset-0 -z-20 h-full object-[50%_44%]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#0c131ff5_0%,#0c131fe3_32%,#0c131f5c_72%,#0c131f30_100%)] rtl:bg-[linear-gradient(270deg,#0c131ff5_0%,#0c131fe3_32%,#0c131f5c_72%,#0c131f30_100%)]" />
      <div className={`${CONTAINER} flex min-h-[620px] flex-col pb-[48px] pt-[32px] md:min-h-[550px] md:pb-[48px] md:pt-[56px]`}>
        <nav className="mb-[48px] flex flex-wrap items-center gap-[4px] text-[11px] leading-[1.6] text-[#d2c9ba] md:text-[13px]" aria-label="Breadcrumb">
          <SiteLink href="/" className="hover:text-gold">{ui.home}</SiteLink><span aria-hidden="true">/</span><span aria-current="page">{ui.culture}</span>
        </nav>
        <div className="max-w-[660px]">
          <p className={`${EYEBROW.replace("text-muted", "text-gold")}`}>{ui.heroLabel}</p>
          <h1 id="culture-title" className="mt-[24px] font-display text-[36px] font-semibold leading-[44px] tracking-[-0.6px] md:text-[56px] md:leading-[68px] rtl:font-body rtl:leading-[1.5]">{ui.heroTitle}</h1>
          <p className="mt-[20px] font-display text-[28px] leading-[36px] md:mt-[24px] md:text-[32px] md:leading-[40px] rtl:font-body">{ui.heroSubtitle}</p>
          <p className="mt-[20px] text-[14px] leading-[22px] text-[#c7c1b4] md:mt-[24px] md:text-[15px] md:leading-[24px]">{ui.heroText}</p>
          <ButtonLink href="#categories" className="mt-[24px]">{ui.exploreCategories}</ButtonLink>
        </div>
        <div className="mt-auto flex items-end justify-between gap-[20px] pt-[28px]">
          <span className={`${EYEBROW.replace("text-muted", "text-gold")}`}>{ui.heroFoot}</span><span className="text-end text-[10px] leading-[16px] text-[#e1d9cb]">{ui.inFrame} {ui.karnak}</span>
        </div>
      </div>
    </section>
  );
}
