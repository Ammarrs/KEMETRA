import { useEffect, useState } from "react";
import {
  FaBookmark,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";

import { useAuth } from "../../context/Authentication/authContext";
import * as profileApi from "../../services/profileApi";

export default function SavedPlaces() {
  const { token } = useAuth();

  const [savedPlaces, setSavedPlaces] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [removingId, setRemovingId] = useState(null);

  useEffect(() => {
    let active = true;

    setSavedPlaces([]);
    setError("");

    if (!token) {
      setLoading(false);
      return;
    }

    setLoading(true);

    profileApi
      .getSavedPlaces(token)
      .then((data) => {
        if (active) {
          setSavedPlaces(Array.isArray(data) ? data : []);
        }
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [token]);

  const removePlace = async (templeId) => {
    setError("");
    setRemovingId(templeId);

    try {
      await profileApi.removeSavedPlace(token, templeId);

      setSavedPlaces((previousPlaces) =>
        previousPlaces.filter(
          (item) => item.temple?._id !== templeId
        )
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setRemovingId(null);
    }
  };

  return (
    <section className="rounded-2xl border border-[#E8DDCB] bg-white p-5 shadow-sm sm:p-7">
      {/* Section Header */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#493722]">
            Saved Places
          </h2>

          <p className="mt-1 text-sm text-[#806D55]">
            Your favorite historical destinations.
          </p>
        </div>

        <span className="w-fit rounded-full bg-[#F5EBD9] px-4 py-2 text-sm font-medium text-[#9B713D]">
          {savedPlaces.length} Saved Places
        </span>
      </div>

      {/* Error */}
      {error && (
        <p
          role="alert"
          className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-600"
        >
          {error}
        </p>
      )}

      {/* Places Grid */}
      {!token ? (
        <p className="py-8 text-center text-sm text-[#806D55]">
          Please log in to view your saved places.
        </p>
      ) : loading ? (
        <p className="py-8 text-center text-sm text-[#806D55]">
          Loading saved places...
        </p>
      ) : savedPlaces.length > 0 ? (
        <div className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {savedPlaces.map((item) => {
            const place = item.temple;

            if (!place) return null;

            return (
              <article
                key={item._id}
                className="overflow-hidden rounded-xl border border-[#E8DDCB] bg-white transition-shadow hover:shadow-md"
              >
                {/* Place Image */}
                <div className="relative bg-[#F5EBD9]">
                  {place.thumbnail?.image_url ? (
                    <img
                      src={place.thumbnail.image_url}
                      alt={place.name}
                      className="block h-auto w-full"
                    />
                  ) : (
                    <div className="flex h-40 items-center justify-center">
                      <FaMapMarkerAlt className="text-3xl text-[#A67C45]" />
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => removePlace(place._id)}
                    disabled={removingId !== null}
                    title={`Remove ${place.name} from saved places`}
                    aria-label={`Remove ${place.name} from saved places`}
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#A67C45] shadow-md transition-colors hover:bg-[#F5EBD9] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <FaBookmark size={15} />
                  </button>
                </div>

                {/* Place Details */}
                <div className="p-4">
                  <span className="text-xs font-semibold text-[#A67C45]">
                    {place.period || "Historical Heritage"}
                  </span>

                  <h3 className="mt-2 text-lg font-bold text-[#493722]">
                    {place.name}
                  </h3>

                  <p className="mt-2 flex items-center gap-2 text-sm text-[#806D55]">
                    <FaMapMarkerAlt className="shrink-0" />
                    {place.location || "Location unavailable"}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[#EDE5D8] pt-4">
                    <span className="text-sm font-medium text-[#9B713D]">
                      {removingId === place._id
                        ? "Removing..."
                        : "Saved Destination"}
                    </span>

                    <FaArrowRight className="text-[#A67C45]" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : !error ? (
        <div className="flex flex-col items-center justify-center rounded-xl bg-[#FAF7F0] px-5 py-12 text-center">
          <FaBookmark className="mb-4 text-3xl text-[#A67C45]" />

          <h3 className="text-lg font-bold text-[#493722]">
            No Saved Places Yet
          </h3>

          <p className="mt-2 text-sm text-[#806D55]">
            Your saved destinations will appear here.
          </p>
        </div>
      ) : null}
    </section>
  );
}