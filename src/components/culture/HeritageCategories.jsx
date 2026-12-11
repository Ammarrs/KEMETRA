import { CONTAINER, EYEBROW } from "./cultureStyles";
import { Badge, SiteLink, HeritagePhoto, SectionHeading, TextLink } from "./CultureUI";
import { cultures } from "../../data/cultureData";

const photoDescriptions = {
  en: { pharaonic: "Rock-cut statues at the Great Temple of Abu Simbel", coptic: "Columns and wooden pews inside the Hanging Church", islamic: "The courtyard and stone arches of Sultan Hassan Mosque" },
  ar: { pharaonic: "تماثيل معبد أبو سمبل الكبير", coptic: "أعمدة ومقاعد خشبية داخل الكنيسة المعلقة", islamic: "فناء وأقواس مسجد السلطان حسن" }
};

function HeritageCategoryCard({ culture, language, ui }) {
  const details = [[ui.themes, culture.themes], [ui.material, culture.material], [ui.places, culture.places]];
  return (
    <article className="group/card min-w-0 md:max-lg:last:col-span-2 md:max-lg:last:grid md:max-lg:last:grid-cols-2 md:max-lg:last:gap-[24px]">
      <SiteLink href="/timeline" className="group block h-[300px] overflow-hidden rounded-t-[180px] rounded-b-[4px] md:h-[280px] lg:h-[330px] lg:rounded-t-[220px] md:max-lg:group-last/card:h-full md:max-lg:group-last/card:min-h-[500px]" aria-label={`${ui.explore} ${culture.name[language]} ${ui.heritage}`}>
        <HeritagePhoto file={culture.image} alt={photoDescriptions[language][culture.id]} className="h-full transition-transform duration-300 group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none" />
      </SiteLink>
      <div className="flex flex-col items-start gap-[14px] pt-[24px]">
        <Badge culture={culture} language={language} />
        <h3 className="font-display text-[30px] font-semibold leading-[40px] md:text-[32px] rtl:font-body"><SiteLink href="/timeline" className="transition-colors hover:text-muted">{culture.name[language]}</SiteLink></h3>
        <p className="font-display text-[20px] leading-[28px] rtl:font-body">{culture.tagline[language]}</p>
        <p className="text-[14px] leading-[22px] text-muted-foreground md:text-[15px] md:leading-[24px]">{culture.description[language]}</p>
        <dl className="flex w-full flex-col gap-[16px] border-t border-divider pt-[16px]">
          {details.map(([label, value]) => <div key={label} className="flex flex-col gap-[12px]"><dt className={EYEBROW}>{label}</dt><dd className="text-[13px] leading-[20px] text-muted-foreground">{value[language]}</dd></div>)}
        </dl>
        <TextLink href="/timeline">{ui.explore} {culture.name[language]} {ui.heritage}</TextLink>
      </div>
    </article>
  );
}

export default function HeritageCategories({ language, ui }) {
  return <section id="categories" className="scroll-mt-[104px] py-[64px] md:py-[80px] lg:min-h-[1169px]" aria-labelledby="heritage-heading"><div className={CONTAINER}>
    <SectionHeading id="heritage-heading" label={ui.choose} title={ui.heritageTitle} description={ui.heritageText} />
    <div className="mt-[40px] grid grid-cols-1 items-start gap-x-[24px] gap-y-[48px] md:grid-cols-2 lg:grid-cols-3">{cultures.map(culture => <HeritageCategoryCard key={culture.id} culture={culture} language={language} ui={ui} />)}</div>
  </div></section>;
}
