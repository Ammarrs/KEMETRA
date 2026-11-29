import { CONTAINER, EYEBROW, HEADING } from "./cultureStyles";

export default function ConnectionCard({ ui }) {
  return <section className="flex min-h-[274px] items-center border-y border-divider bg-surface py-[48px]" aria-labelledby="connections-title"><div className={CONTAINER}>
    <p className={EYEBROW}>{ui.connections}</p>
    <h2 id="connections-title" className={`${HEADING} mt-[24px]`}>{ui.connectionsTitle}</h2>
    <p className="mt-[16px] max-w-[970px] text-[14px] leading-[22px] text-muted-foreground md:text-[15px] md:leading-[24px]">{ui.connectionsText}</p>
  </div></section>;
}
