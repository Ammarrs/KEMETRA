import { useEffect, useMemo, useState } from "react";

import ExploreHeader from "../components/explore/ExploreHeader";
import ExploreFilters from "../components/explore/ExploreFilters";
import EgyptMap from "../components/explore/EgyptMap";
import PlaceDetails from "../components/explore/PlaceDetails";

import { getPlaces, getApiError } from "../services/heritageApi";

const getEraFilter = (era = "") => {
  if (["Pharaonic", "Greco-Roman"].includes(era)) {
    return "ancient";
  }

  return era.toLowerCase();
};

const getTypeFilter = (type = "") => {
  const value = type.toLowerCase();

  if (value.includes("pyramid")) return "pyramid";
  if (value.includes("temple")) return "temple";
  if (value.includes("tomb")) return "tomb";
  if (value.includes("necropolis")) return "tomb";
  if (value.includes("museum")) return "museum";
  if (value.includes("church")) return "church";
  if (value.includes("mosque")) return "mosque";

  return value;
};

const getRegion = (location = "") => {
  if (/luxor|aswan|sohag|qena/i.test(location)) {
    return "upper";
  }

  if (/giza|cairo|alexandria|delta/i.test(location)) {
    return "lower";
  }

  return "";
};

function ExploreMap() {
  const [places, setPlaces] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  const [search, setSearch] = useState("");
  const [selectedEra, setSelectedEra] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedRegion, setSelectedRegion] = useState("all");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadPlaces = async () => {
      try {
        const data = await getPlaces();

        if (cancelled) return;

        const records = (Array.isArray(data) ? data : []).map((place) => ({
          ...place,

          id: place._id,

          eraFilter: getEraFilter(place.era),

          typeFilter: getTypeFilter(place.type),

          region: getRegion(place.location),

          image: place.thumbnail?.image_url || "",
        }));

        setPlaces(records);
      } catch (err) {
        if (!cancelled) {
          setError(getApiError(err));
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadPlaces();

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredPlaces = useMemo(() => {
    const query = search.trim().toLowerCase();

    return places.filter((place) => {
      return (
        (!query ||
          place.name.toLowerCase().includes(query) ||
          place.location.toLowerCase().includes(query)) &&
        (selectedEra === "all" || place.eraFilter === selectedEra) &&
        (selectedType === "all" || place.typeFilter === selectedType) &&
        (selectedRegion === "all" || place.region === selectedRegion)
      );
    });
  }, [places, search, selectedEra, selectedType, selectedRegion]);

  const selectedPlace =
    filteredPlaces.find((place) => place.id === selectedId) ||
    filteredPlaces[0] ||
    null;

  const handleSelectPlace = (place) => {
    if (place) {
      setSelectedId(place.id);
    }
  };

  return (
    <main className="box-border min-h-screen bg-background px-[32px] py-[22px] font-body text-foreground max-[850px\]:px-[18px]">
      <ExploreHeader
        title="Explore the Map"
        description="Discover the ancient wonders and historical treasures of Egypt."
      />

      <ExploreFilters
        search={search}
        onSearchChange={setSearch}
        selectedEra={selectedEra}
        onEraChange={setSelectedEra}
        selectedType={selectedType}
        onTypeChange={setSelectedType}
        selectedRegion={selectedRegion}
        onRegionChange={setSelectedRegion}
      />

      {loading && (
        <p role="status" className="my-6 text-sm text-muted-foreground">
          Loading historical places...
        </p>
      )}

      {error && (
        <p role="alert" className="my-6 text-sm text-destructive">
          Unable to load places: {error}
        </p>
      )}

      {!loading && !error && (
        <section className="grid h-[calc(100vh-190px)] min-h-[450px] grid-cols-[minmax(0,1.7fr)_minmax(280px,0.85fr)] gap-[18px] max-[850px\]:h-auto max-[850px\]:grid-cols-1">
          <div className="block min-h-0 overflow-hidden rounded-[18px] border border-border bg-[#F2EBDD] p-0 max-[850px\]:min-h-[400px]">
            <EgyptMap
              places={filteredPlaces}
              selectedPlace={selectedPlace}
              onSelectPlace={handleSelectPlace}
            />
          </div>

          <PlaceDetails
            places={filteredPlaces}
            selectedPlace={selectedPlace}
            onSelectPlace={handleSelectPlace}
          />
        </section>
      )}
    </main>
  );
}

export default ExploreMap;
