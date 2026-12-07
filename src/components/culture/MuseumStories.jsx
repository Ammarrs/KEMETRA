import { CONTAINER, EYEBROW } from "./cultureStyles";
import { Badge, SiteLink, HeritagePhoto, SectionHeading, TextLink } from "./CultureUI";
import { cultures } from "../../data/cultureData";

function StoryCard({ culture, language, ui }) {
  const route = `/story/${culture.story.id}`;
  return <article className="group/card flex min-w-0 flex-col overflow-hidden rounded-[4px] bg-surface md:max-lg:last:col-span-2 md:max-lg:last:grid md:max-lg:last:grid-cols-2 lg:min-h-[539px]">
    <SiteLink href={route} className="group block h-[220px] overflow-hidden rounded-[4px] md:h-[250px] md:max-lg:group-last/card:h-full md:max-lg:group-last/card:min-h-[366px]" aria-label={culture.story.title[language]}><HeritagePhoto file={culture.storyImage} alt={culture.story.location[language]} className="h-full transition-transform duration-300 group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none" /></SiteLink>
    <div className="flex flex-1 flex-col items-start p-[24px]">
      <Badge culture={culture} language={language} />
      <p className={`${EYEBROW} mt-[16px]`}>{culture.story.location[language]}</p>
      <h3 className="mt-[12px] font-display text-[24px] font-semibold leading-[32px] rtl:font-body"><SiteLink href={route} className="hover:text-muted">{culture.story.title[language]}</SiteLink></h3>
      <p className="mt-[16px] pb-[16px] text-[14px] leading-[22px] text-muted-foreground md:text-[15px] md:leading-[24px]">{culture.story.summary[language]}</p>
      <TextLink href={route} className="mt-auto w-full border-t border-divider pt-[16px]">{ui.readStory}</TextLink>
    </div>
  </article>;
}

export default function MuseumStories({ language, ui }) {
  return <section id="stories" className="scroll-mt-[104px] py-[64px] md:py-[80px] lg:min-h-[853px]"><div className={CONTAINER}>
    <SectionHeading label={ui.collection} title={ui.storiesTitle} description={ui.storiesText} />
    <div className="mt-[32px] grid grid-cols-1 gap-[24px] md:mt-[40px] md:grid-cols-2 lg:grid-cols-3">{cultures.map(culture => <StoryCard key={culture.id} culture={culture} language={language} ui={ui} />)}</div>
  </div></section>;
}
