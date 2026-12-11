import { useEffect, useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";

import { useAuth } from "../../context/Authentication/authContext";
import * as profileApi from "../../services/profileApi";

function formatVisitDate(value) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  const today = new Date();
  const yesterday = new Date();

  yesterday.setDate(yesterday.getDate() - 1);

  if (date.toDateString() === today.toDateString()) {
    return "Today";
  }

  if (date.toDateString() === yesterday.toDateString()) {
    return "Yesterday";
  }

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function RecentlyExplored() {
  const { token } = useAuth();

  const [recentlyExploredPlaces, setRecentlyExploredPlaces] =
    useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    setRecentlyExploredPlaces([]);
    setError("");

    if (!token) {
      setLoading(false);
      return;
    }

    setLoading(true);

    profileApi
      .getRecentlyExplored(token)
      .then((data) => {
        if (active) {
          setRecentlyExploredPlaces(
            Array.isArray(data) ? data : []
          );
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

  return (
    <section className="w-full">
      {/* Section Heading */}
      <div className="mb-5">
        <h2 className="font-serif text-2xl font-bold text-[#29251F]">
          Recently explored
        </h2>

        <p className="mt-1 text-sm text-[#756D60]">
          Pick up the thread of your latest discoveries.
        </p>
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

      {!token ? (
        <div className="rounded-md bg-[#F3ECDD] p-8 text-center text-[#756D60]">
          Please log in to view your recently explored places.
        </div>
      ) : loading ? (
        <div className="rounded-md bg-[#F3ECDD] p-8 text-center text-[#756D60]">
          Loading recently explored places...
        </div>
      ) : recentlyExploredPlaces.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {recentlyExploredPlaces.map((item) => {
            const place = item.temple;

            if (!place) return null;

            return (
              <article
                key={item._id}
                className="flex min-w-0 items-center gap-4 rounded-md border border-[#E6D9C1] bg-[#FFFCF7] p-3 transition-all duration-300 hover:border-[#C9AA78] hover:shadow-md"
              >
                {/* Place Image */}
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-md bg-[#F3ECDD]">
                  {place.thumbnail?.image_url ? (
                    <img
                      src={place.thumbnail.image_url}
                      alt={place.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <FaMapMarkerAlt className="text-2xl text-[#A67C45]" />
                    </div>
                  )}
                </div>

                {/* Place Information */}
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-[#756D60]">
                    {formatVisitDate(item.visitedAt)}
                  </p>

                  <h3 className="mt-1 text-sm font-semibold text-[#29251F]">
                    {place.name}
                  </h3>

                  <p className="mt-1 text-xs text-[#756D60]">
                    {[place.location, place.period]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      ) : !error ? (
        <div className="rounded-md bg-[#F3ECDD] p-8 text-center text-[#756D60]">
          No recently explored places yet.
        </div>
      ) : null}
    </section>
  );
}