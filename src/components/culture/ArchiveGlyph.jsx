export default function ArchiveGlyph({ id, className = "" }) {
  const shapes = {
    "symbol-1": <><ellipse cx="24" cy="12" rx="7" ry="9"/><path d="M10 23h28M24 21v23"/></>,
    "symbol-2": <><path d="M4 21Q24 1 44 21Q24 36 4 21Z M6 12Q24 0 43 12 M25 29v13 M13 27q0 10 8 8 M31 28q11 2 10 12"/><circle cx="24" cy="21" r="5" fill="currentColor"/></>,
    "symbol-3": <><ellipse cx="24" cy="25" rx="10" ry="14"/><path d="M24 12v27M15 20h18M18 11l-3-5m15 5 3-5M14 19 6 12M14 26 4 24M15 34 7 42M34 19l8-7m-8 14 10-2m-11 10 8 8"/><path d="M18 10q6-7 12 0"/></>,
    "symbol-4": <><path d="M24 4v40M18 44h12M10 42q5-16 14-16t14 16M8 15q8 4 16 13m16-13q-8 4-16 13M8 15l-3-7 7 2 3 7M40 15l3-7-7 2-3 7M16 30h16"/></>,
    "symbol-5": <><path d="M20 7h8v35h-8zM10 8h28M12 15h24M14 22h20M16 29h16M17 42h14"/></>,
    "symbol-6": <><circle cx="24" cy="20" r="15"/><path d="M17 34l-5 7h24l-5-7M18 40h12"/></>
  };

  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {shapes[id]}
    </svg>
  );
}
