import { CONTAINER, EYEBROW } from "./cultureStyles";
import { SectionHeading, ButtonLink, SiteLink } from "./CultureUI";
import { cultures } from "../../data/cultureData";

const dotColors = { pharaonic: "bg-muted", coptic: "bg-terracotta", islamic: "bg-teal" };

function HistoryItem({ culture, language }) {
  return <SiteLink href="/timeline" className="group block min-w-0">
    <div className="relative mb-[22px] mt-[8px] h-px bg-divider"><span className={`absolute -top-[3px] start-0 size-[7px] rounded-full ${dotColors[culture.id]}`} /></div>
    <h3 className="font-display text-[24px] leading-[32px] transition-colors group-hover:text-muted rtl:font-body">{culture.name[language]}</h3>
    <p className={`${EYEBROW} my-[16px]`}>{culture.period[language]}</p>
    <p className="text-[14px] leading-[24px] text-muted-foreground md:text-[15px]">{culture.preview[language]}</p>
  </SiteLink>;
}

export default function HistorySection({ language, ui }) {
  return <section className="bg-surface py-[64px] md:py-[74px] lg:min-h-[558px]"><div className={CONTAINER}>
    <SectionHeading label={ui.beyond} title={ui.historyTitle} description={ui.historyText} />
    <div className="mt-[32px] grid grid-cols-1 gap-[32px] md:mt-[24px] md:grid-cols-3">{cultures.map(culture => <HistoryItem key={culture.id} culture={culture} language={language} />)}</div>
    <p className="my-[24px] text-[12px] leading-[20px] text-[#665d50] md:my-[32px]">{ui.historyNote}</p>
    <ButtonLink href="/timeline">{ui.discoverHistories}</ButtonLink>
  </div></section>;
}
