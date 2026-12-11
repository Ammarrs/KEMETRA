import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { EYEBROW, HEADING } from "./cultureStyles";


export function SiteLink({ href, children, ...props }) {
  return href.startsWith("#") ? <a href={href} {...props}>{children}</a> : <Link to={href} {...props}>{children}</Link>;
}

export function ButtonLink({ href, children, className = "" }) {
  return <SiteLink href={href} className={`inline-flex min-h-[48px] items-center justify-center gap-[20px] rounded-[3px] bg-gold dark:text-background px-[20px] py-[13px] text-[13px] font-semibold leading-[1.5] text-secondary transition-colors hover:bg-[#d4af60] ${className}`}>{children}<ArrowRight size={20} strokeWidth={1.4} className="shrink-0 rtl:rotate-180" aria-hidden="true" /></SiteLink>;
}

export function TextLink({ href, children, className = "" }) {
  return <SiteLink href={href} className={`inline-flex min-h-[44px] items-center gap-[16px] text-[12px] font-semibold text-foreground transition-colors hover:text-muted ${className}`}>{children}<ArrowRight size={20} strokeWidth={1.4} className="shrink-0 text-gold rtl:rotate-180" aria-hidden="true" /></SiteLink>;
}

const badgeColors = { pharaonic: "bg-secondary text-gold dark:bg-background", coptic: "bg-terracotta text-background dark:text-secondary", islamic: "bg-teal text-background dark:text-secondary" };

export function Badge({ culture, language }) {
  return <span className={`inline-block rounded-full px-[12px] py-[5px] text-[11px] font-bold uppercase leading-[14px] tracking-[0.08em] rtl:tracking-normal ${badgeColors[culture.id]}`}>{culture.name[language]}</span>;
}

export function SectionHeading({ id, label, title, description }) {
  return <div className="flex flex-col items-start gap-[12px]"><p className={EYEBROW}>{label}</p><h2 id={id} className={HEADING}>{title}</h2>{description && <p className="max-w-[920px] text-[14px] leading-[22px] text-muted-foreground md:text-[15px] md:leading-[24px]">{description}</p>}</div>;
}

const imageSizes = {
  "abu-simbel.jpg": [1200, 896], "coptic-category.jpg": [1200, 896], "islamic-category.jpg": [1200, 896],
  "giza-story.jpg": [1376, 768], "coptic-story.jpg": [1376, 768], "islamic-story.jpg": [1376, 768],
  "karnak.jpg": [1584, 672], "philae.jpg": [1376, 768]
};

export function HeritagePhoto({ file, alt, className = "h-full", eager = false }) {
  const [width, height] = imageSizes[file];
  return <img src={`/culture/${file}`} alt={alt} width={width} height={height} className={`block w-full object-cover ${className}`} loading={eager ? "eager" : "lazy"} decoding="async" fetchPriority={eager ? "high" : "auto"} draggable={false} />;
}
