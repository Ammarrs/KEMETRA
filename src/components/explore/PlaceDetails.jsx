import { useEffect, useState } from "react"
import { FaBookmark, FaRegBookmark } from "react-icons/fa"
import PlaceSelector from "./PlaceSelector"
import { useAuth } from "../../context/Authentication/authContext"
import {
  getSavedPlaces,
  savePlace,
  removeSavedPlace,
} from "../../services/profileApi"

const API_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_API_URL ||
  "http://localhost:3000/api/v1"
).replace(/\/+$/, "")

function PlaceDetails({
  places,
  selectedPlace,
  onSelectPlace,
}) {
  const { token } = useAuth()

  const [temples, setTemples] = useState([])
  const [savedIds, setSavedIds] = useState([])
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(true)
  const [savedLoading, setSavedLoading] = useState(false)
  const [error, setError] = useState("")
  const [savedError, setSavedError] = useState("")

  useEffect(() => {
    const controller = new AbortController()

    async function loadTemples() {
      try {
        const response = await fetch(`${API_URL}/temples`, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error("Unable to load places")
        }

        const result = await response.json()

        if (!controller.signal.aborted) {
          setTemples(
            (result.data || []).filter(
              (temple) => temple.isPublished === true
            )
          )
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadTemples()

    return () => controller.abort()
  }, [])

  useEffect(() => {
    let active = true

    setSavedIds([])
    setSavedError("")

    if (!token) {
      setSavedLoading(false)
      return
    }

    setSavedLoading(true)

    getSavedPlaces(token)
      .then((data) => {
        if (active) {
          setSavedIds(
            (data || [])
              .map((item) => item.temple?._id)
              .filter(Boolean)
          )
        }
      })
      .catch((err) => {
        if (active) setSavedError(err.message)
      })
      .finally(() => {
        if (active) setSavedLoading(false)
      })

    return () => {
      active = false
    }
  }, [token])

  const matchedTemple = temples.find(
    (temple) =>
      temple.name?.trim().toLowerCase() ===
      selectedPlace?.name?.trim().toLowerCase()
  )

  const templeId = matchedTemple?._id
  const isSaved = savedIds.includes(templeId)

  async function handleSavePlace() {
    if (!token || !templeId || saving || savedLoading) return

    setSaving(true)
    setSavedError("")

    try {
      if (isSaved) {
        await removeSavedPlace(token, templeId)

        setSavedIds((previous) =>
          previous.filter((id) => id !== templeId)
        )
      } else {
        await savePlace(token, templeId)

        setSavedIds((previous) => [
          ...new Set([...previous, templeId]),
        ])
      }
    } catch (err) {
      setSavedError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <aside className="flex min-h-0 flex-col gap-[10px] overflow-y-auto rounded-[18px] border border-border bg-card p-4 max-[850px]:overflow-visible">

      <PlaceSelector
        places={places}
        selectedPlace={selectedPlace}
        onSelectPlace={onSelectPlace}
      />

      {places.length > 0 ? (
        <>
          <div className="flex h-[220px] w-full shrink-0 items-center justify-center overflow-hidden rounded-[12px] border border-border bg-surface">
            <img
              className="block h-full w-full object-cover"
              src={selectedPlace.image}
              alt={selectedPlace.name}
            />
          </div>

          <h2 className="box-border m-0 w-fit max-w-full self-start rounded-[10px] border border-primary bg-[#171717] px-[16px] py-[9px] font-display text-[21px] font-bold text-[#D8B45A]">
            {selectedPlace.name}
          </h2>

          <p className="m-0 font-body text-[12px] leading-[1.6] text-muted-foreground">
            {selectedPlace.description}
          </p>

          <div className="grid grid-cols-2 gap-[8px] max-[480px]:grid-cols-1">

            <div className="rounded-[8px] bg-surface p-[9px]">
              <span className="mb-[4px] block text-[10px] text-muted">
                LOCATION
              </span>
              <strong className="text-[11px] text-foreground">
                {selectedPlace.location}
              </strong>
            </div>

            <div className="rounded-[8px] bg-surface p-[9px]">
              <span className="mb-[4px] block text-[10px] text-muted">
                HISTORICAL ERA
              </span>
              <strong className="text-[11px] text-foreground">
                {selectedPlace.era}
              </strong>
            </div>

            <div className="rounded-[8px] bg-surface p-[9px]">
              <span className="mb-[4px] block text-[10px] text-muted">
                PLACE TYPE
              </span>
              <strong className="text-[11px] text-foreground">
                {selectedPlace.type}
              </strong>
            </div>

          </div>

          <p className="m-0 text-[11px] leading-[1.6] text-muted">
            {places.length} historical places found
          </p>

          <div className="flex flex-col gap-[7px]">

            <button
              type="button"
              className="w-full cursor-pointer rounded-[8px] border border-primary bg-primary p-[9px] font-body text-[11px] font-semibold text-white transition-all duration-200 ease-in-out hover:bg-primary-hover hover:text-white"
            >
              Launch 3D Explorer
            </button>

            <button
              type="button"
              className="w-full cursor-pointer rounded-[8px] border border-primary bg-card p-[9px] font-body text-[11px] font-semibold text-foreground transition-all duration-200 ease-in-out hover:bg-primary-hover hover:text-white"
            >
              Hear the Story
            </button>

            <button
              type="button"
              className="w-full cursor-pointer rounded-[8px] border border-primary bg-card p-[9px] font-body text-[11px] font-semibold text-foreground transition-all duration-200 ease-in-out hover:bg-primary-hover hover:text-white"
            >
              Download Field Navigation Guide
            </button>

            <button
              type="button"
              onClick={handleSavePlace}
              disabled={
                !token ||
                !templeId ||
                saving ||
                loading ||
                savedLoading ||
                Boolean(savedError)
              }
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-[8px] border border-primary bg-card p-[9px] font-body text-[11px] font-semibold text-foreground transition-all duration-200 ease-in-out hover:bg-primary-hover hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSaved ? <FaBookmark /> : <FaRegBookmark />}

              {saving
                ? "Please wait..."
                : isSaved
                  ? "Remove from Saved Places"
                  : "Save Place"}
            </button>

            {!token && (
              <p className="text-center text-[11px] text-muted-foreground">
                Log in to save places.
              </p>
            )}

            {token && !loading && !templeId && !error && (
              <p className="text-center text-[11px] text-muted-foreground">
                This place is not available for saving yet.
              </p>
            )}

            {(error || savedError) && (
              <p role="alert" className="text-center text-[11px] text-red-500">
                {error || savedError}
              </p>
            )}

          </div>
        </>
      ) : (
        <div className="py-[15px]">
          <h2 className="m-0 box-border w-fit max-w-full self-start rounded-[10px] border border-primary bg-[#171717] px-[16px] py-[9px] font-display text-[19px] font-bold text-[#D8B45A]">
            No places found
          </h2>

          <p className="m-0 font-body text-[12px] leading-[1.6] text-muted-foreground">
            Try changing your search or filters.
          </p>
        </div>
      )}
    </aside>
  )
}

export default PlaceDetails
