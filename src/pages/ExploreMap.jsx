
import { useMemo, useState, useEffect } from "react"

import { useAuth } from "../context/Authentication/authContext"
import { recordVisit } from "../services/profileApi"
import { getMapPlaces } from "../services/api"

import ExploreHeader from "../components/explore/ExploreHeader"
import ExploreFilters from "../components/explore/ExploreFilters"
import EgyptMap from "../components/explore/EgyptMap"
import PlaceDetails from "../components/explore/PlaceDetails"

const API_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  "http://localhost:3000/api/v1"
).replace(/\/+$/, "")
const normalizeName = (name) =>
  (name || "").trim().toLowerCase()

const placeMetadata = {
  "giza-pyramids": {
    mapId: 1,
    region: "lower",
    type: "Pyramid",
    typeFilter: "pyramid",
  },
  "karnak-temple": {
    mapId: 2,
    region: "upper",
    type: "Temple",
    typeFilter: "temple",
  },
  "philae-temple": {
    mapId: 5,
    region: "upper",
    type: "Temple",
    typeFilter: "temple",
  },
  "saints-sergius-and-bacchus": {
    mapId: 6,
    region: "lower",
    type: "Church",
    typeFilter: "church",
  },
  "sultan-hassan": {
    mapId: 7,
    region: "lower",
    type: "Mosque",
    typeFilter: "mosque",
  },
  "the-hanging-church": {
    mapId: 8,
    region: "lower",
    type: "Church",
    typeFilter: "church",
  },
}

function ExploreMap() {
  const { token } = useAuth()

  const [places, setPlaces] = useState([])
  const [selectedPlace, setSelectedPlace] = useState(null)
  const [search, setSearch] = useState("")
  const [selectedEra, setSelectedEra] = useState("all")
  const [selectedType, setSelectedType] = useState("all")
  const [selectedRegion, setSelectedRegion] = useState("all")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    let active = true

    async function loadPlaces() {
      try {
        setLoading(true)
        setError("")

        const data = await getMapPlaces()

        const formattedPlaces = data.map((place) => {
          const metadata = placeMetadata[place.slug] || {}
          const era = place.era || place.period || "Not specified"
          const eraText = era.toLowerCase()

          const eraFilter = /coptic/.test(eraText)
            ? "coptic"
            : /mamluk|islamic|ottoman/.test(eraText)
              ? "islamic"
              : /kingdom|pharaonic|greco|ancient|dynasty/.test(eraText)
                ? "ancient"
                : eraText

          return {
            id: place._id,
            templeId: place._id,
            mapId: metadata.mapId,
            slug: place.slug,
            name: place.name,
            image: place.thumbnail?.image_url || "",
            alt: place.name,
            location: place.location || "Egypt",
            era,
            eraFilter,
            region: metadata.region || "",
            type: metadata.type || "Not specified",
            typeFilter: metadata.typeFilter || "",
            description: place.description || "",
          }
        })

        if (active) {
          setPlaces(formattedPlaces)
          setSelectedPlace(formattedPlaces[0] || null)
        }
      } catch (err) {
        if (active) {
          setError("Unable to load historical places.")
          console.error(err)
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadPlaces()

    return () => {
      active = false
    }
  }, [])

  const handleSelectPlace = async (place) => {
    if (!place) return

    setSelectedPlace(place)

    if (!token || !place.templeId) return

    try {
      await recordVisit(token, place.templeId)
    } catch (err) {
      console.error("Failed to record visit:", err)
    }
  }

  const filteredPlaces = useMemo(() => {
    return places.filter((place) =>
      normalizeName(place.name).includes(normalizeName(search)) &&
      (selectedEra === "all" || place.eraFilter === selectedEra) &&
      (selectedType === "all" || place.typeFilter === selectedType) &&
      (selectedRegion === "all" || place.region === selectedRegion)
    )
  }, [places, search, selectedEra, selectedType, selectedRegion])

  useEffect(() => {
    if (!filteredPlaces.some((place) => place.id === selectedPlace?.id)) {
      setSelectedPlace(filteredPlaces[0] || null)
    }
  }, [filteredPlaces, selectedPlace])

  const currentPlace =
    filteredPlaces.find((place) => place.id === selectedPlace?.id) ||
    filteredPlaces[0] ||
    null

  return (
    <main className="box-border min-h-screen bg-background px-[32px] py-[22px] font-body text-foreground max-[850px]:px-[18px]">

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

      {loading ? (
        <p className="py-10 text-center text-muted-foreground">
          Loading historical places...
        </p>
      ) : error ? (
        <p role="alert" className="py-10 text-center text-red-500">
          {error}
        </p>
      ) : (
        <section className="grid h-[calc(100vh-190px)] min-h-[450px] grid-cols-[minmax(0,1.7fr)_minmax(280px,0.85fr)] gap-[18px] max-[850px]:h-auto max-[850px]:grid-cols-1">

          <div className="block min-h-0 overflow-hidden rounded-[18px] border border-border bg-[#F2EBDD] p-0 max-[850px]:min-h-[400px]">
            {currentPlace ? (
              <EgyptMap
                places={filteredPlaces}
                selectedPlace={currentPlace}
                onSelectPlace={handleSelectPlace}
              />
            ) : (
              <p className="p-6 text-center text-[#514A3D]">
                No historical places found.
              </p>
            )}
          </div>

          <PlaceDetails
            places={filteredPlaces}
            selectedPlace={currentPlace}
            onSelectPlace={handleSelectPlace}
          />

        </section>
      )}
    </main>
  )
}

export default ExploreMap

