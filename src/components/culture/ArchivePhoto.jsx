import { useState } from "react";
import { ImageOff } from "lucide-react";
import { CULTURE_IMAGES } from "../../data/cultureArchiveData";

export default function ArchivePhoto({ id, ar = false, className = "" }) {
  const image = CULTURE_IMAGES[id];
  const [failed, setFailed] = useState(false);

  if (!image || failed) {
    return (
      <div className={`${className} flex items-center justify-center bg-[#283141] text-[#edc06d]`} role="img" aria-label={(ar ? image?.altAr : image?.alt) || (ar ? "صورة تراثية" : "Heritage image")}>
        <ImageOff className="h-8 w-8 opacity-70" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={image.url}
      alt={ar ? image.altAr : image.alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
