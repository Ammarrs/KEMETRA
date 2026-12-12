import { useMemo, useState, useEffect } from "react"

import localPlaces from "../data/places"
import { getPlaces } from "../services/api"
import { useAuth } from "../context/Authentication/authContext"
import { recordVisit } from "../services/profileApi"

import ExploreHeader from "../components/explore/ExploreHeader"
import ExploreFilters from "../components/explore/ExploreFilters"
import EgyptMap from "../components/explore/EgyptMap"
import PlaceDetails from "../components/explore/PlaceDetails"

const API_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_API_URL ||
  "http://localhost:3000/api/v1"
).replace(/\/+$/, "")

const normalizeName = (name) =>
  (name || "").trim().toLowerCase()

function ExploreMap() {
  const { token } = useAuth()

  const [places, setPlaces] = useState([])
  const [selectedPlace, setSelectedPlace] = useState(null)
  const [search, setSearch] = useState("")
  const [selectedEra, setSelectedEra] = useState("all")
  const [selectedType, setSelectedType] = useState("all")
  const [selectedRegion, setSelectedRegion] = useState("all")
  const [temples, setTemples] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    let active = true

    async function loadPlaces() {
      try {
        setLoading(true)
        setError("")

        const data = await getPlaces()

        const formattedPlaces = data.map((place) => {
          const local = localPlaces.find(
            (item) =>
              normalizeName(item.name) === normalizeName(place.name)
          )

          const location = place.region || ""
          const era = place.era || ""
          const regionText = location.toLowerCase()

          return {
            id: place.id,
            mapId: local?.id,
            name: place.name,
            image: place.image,
            alt: place.alt || place.name,
            location,
            era: era
              ? era.charAt(0).toUpperCase() + era.slice(1)
              : "Not specified",
            eraFilter: ["pharaonic", "greco-roman"].includes(era)
              ? "ancient"
              : era,
            region: regionText.includes("upper")
              ? "upper"
              : regionText.includes("lower")
                ? "lower"
                : local?.region || "",
            type: place.type || local?.type || "Not specified",
            typeFilter: local?.typeFilter || "",
            description:
              place.description ||
              local?.description ||
              "Discover this historical site in Egypt.",
          }
        })

        if (active) {
          setPlaces(formattedPlaces)
          setSelectedPlace(formattedPlaces[0] || null)
        }
      } catch (err) {
        if (active) {
          setError("Unable to load historical places.")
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

  useEffect(() => {
    const controller = new AbortController()

    async function loadTemples() {
      try {
        const response = await fetch(`${API_URL}/temples`, {
          signal: controller.signal,
        })

        const result = await response.json()

        if (!response.ok) {
          throw new Error("Unable to load temples")
        }

        if (!controller.signal.aborted) {
          setTemples(
            (result.data || []).filter(
              (temple) => temple.isPublished === true
            )
          )
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          console.error("Failed to load temples:", err)
        }
      }
    }

    loadTemples()

    return () => controller.abort()
  }, [])

  const handleSelectPlace = async (place) => {
    if (!place) return

    setSelectedPlace(place)

    if (!token || !place.name) return

    const matches = temples.filter(
      (temple) =>
        normalizeName(temple.name) === normalizeName(place.name)
    )

    if (matches.length !== 1) return

    try {
      await recordVisit(token, matches[0]._id)
    } catch (err) {
      console.error("Failed to record visit:", err)
    }
  }

  const filteredPlaces = useMemo(() => {
    return places.filter((place) => {
      return (
        normalizeName(place.name).includes(normalizeName(search)) &&
        (selectedEra === "all" || place.eraFilter === selectedEra) &&
        (selectedType === "all" || place.typeFilter === selectedType) &&
        (selectedRegion === "all" || place.region === selectedRegion)
      )
    })
  }, [places, search, selectedEra, selectedType, selectedRegion])

  useEffect(() => {
    if (
      !filteredPlaces.some(
        (place) => place.id === selectedPlace?.id
      )
    ) {
      setSelectedPlace(filteredPlaces[0] || null)
    }
  }, [filteredPlaces, selectedPlace])

  const currentPlace =
    filteredPlaces.find(
      (place) => place.id === selectedPlace?.id
    ) || filteredPlaces[0] || null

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