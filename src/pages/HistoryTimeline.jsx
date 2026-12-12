import { useEffect, useState } from "react";

import TimelineHero from "../components/timeline/TimelineHero";
import EraRail from "../components/timeline/EraRail";
import EraFeature from "../components/timeline/EraFeature";
import EraNavigation from "../components/timeline/EraNavigation";
import RelatedTimelineContent from "../components/timeline/RelatedTimelineContent";

import { getTimeline, getApiError } from "../services/heritageApi";

const fallbackImage = "/story/592b737b45f754171d2663cd232cf9bd1602e461.jpg";

const HistoryTimeline = () => {
  const [eras, setEras] = useState([]);
  const [activeId, setActiveId] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadTimeline = async () => {
      try {
        const data = await getTimeline();

        if (cancelled) return;

        const records = data.map((era) => ({
          ...era,
          id: era.slug,
        }));

        setEras(records);

        const defaultEra =
          records.find((era) => era.slug === "old-kingdom") || records[0];

        setActiveId(defaultEra?.slug || "");
      } catch (error) {
        if (!cancelled) {
          setError(getApiError(error));
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadTimeline();

    return () => {
      cancelled = true;
    };
  }, []);

  const activeIndex = eras.findIndex((era) => era.id === activeId);

  const activeEra = eras[activeIndex];

  const selectEra = (index) => {
    if (!eras.length) return;

    const safeIndex = Math.max(0, Math.min(eras.length - 1, index));

    setActiveId(eras[safeIndex].id);
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <TimelineHero />

      {loading && (
        <p className="mx-auto max-w-[1180px] px-5 py-10">
          Loading historical eras...
        </p>
      )}

      {error && (
        <p className="mx-auto max-w-[1180px] px-5 py-10 text-destructive">
          {error}
        </p>
      )}

      {!loading && !error && !activeEra && (
        <p className="mx-auto max-w-[1180px] px-5 py-10">
          No published eras available.
        </p>
      )}

      {activeEra && (
        <>
          <EraRail
            eras={eras}
            activeId={activeId}
            activeIndex={activeIndex}
            onSelect={selectEra}
          />

          <EraFeature
            era={activeEra}
            image={activeEra.image || fallbackImage}
          />

          <EraNavigation
            eras={eras}
            activeIndex={activeIndex}
            onSelect={selectEra}
          />

          <RelatedTimelineContent image={activeEra.image || fallbackImage} />
        </>
      )}
    </main>
  );
};

export default HistoryTimeline;
