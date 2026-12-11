import { useEffect, useState } from "react";
import { FaBookmark, FaArrowRight } from "react-icons/fa";

import { useAuth } from "../../context/Authentication/authContext";
import * as profileApi from "../../services/profileApi";

export default function SavedStories() {
  const { token } = useAuth();

  const [savedStories, setSavedStories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [removingId, setRemovingId] = useState(null);

  useEffect(() => {
    let active = true;

    setSavedStories([]);
    setError("");

    if (!token) {
      setLoading(false);
      return;
    }

    setLoading(true);

    profileApi
      .getSavedStories(token)
      .then((data) => {
        if (active) {
          setSavedStories(Array.isArray(data) ? data : []);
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

  const removeStory = async (storyId) => {
    setError("");
    setRemovingId(storyId);

    try {
      await profileApi.removeSavedStory(token, storyId);

      setSavedStories((previous) =>
        previous.filter(
          (item) => item.story?._id !== storyId
        )
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setRemovingId(null);
    }
  };

  return (
    <section className="w-full">
      {/* Section Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[#493722]">
          Saved Stories
        </h2>

        <p className="mt-2 text-sm text-[#806D55]">
          Stories you bookmarked to explore later.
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
          Please log in to view your saved stories.
        </div>
      ) : loading ? (
        <div className="rounded-md bg-[#F3ECDD] p-8 text-center text-[#756D60]">
          Loading saved stories...
        </div>
      ) : (
        <>
          {/* Stories List */}
          <div className="flex flex-col gap-4">
            {savedStories.map((item) => {
              const story = item.story;

              if (!story) return null;

              return (
                <article
                  key={item._id}
                  className="flex flex-col gap-5 rounded-md border border-[#E6D9C1] bg-[#F3ECDD] p-4 transition-shadow duration-300 hover:shadow-md sm:flex-row sm:items-center"
                >
                  {/* Story Image */}
                  <div className="h-32 w-full shrink-0 overflow-hidden rounded-md sm:h-24 sm:w-24">
                    {story.story_cover?.image_url ? (
                      <img
                        src={story.story_cover.image_url}
                        alt={story.story_title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#E9DCC4]">
                        <FaBookmark className="text-2xl text-[#967018]" />
                      </div>
                    )}
                  </div>

                  {/* Story Content */}
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-medium uppercase tracking-wide text-[#81735E]">
                      {[
                        story.story_era,
                        story.story_related_place,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>

                    <h3 className="mt-2 font-serif text-xl font-semibold text-[#29251F]">
                      {story.story_title}
                    </h3>

                    <p className="mt-2 text-xs text-[#756D60]">
                      {story.story_summary || "Written story"}
                    </p>

                    {/* Read Story */}
                    <span className="group mt-4 inline-flex cursor-default items-center gap-3 rounded-md px-2 py-1.5 text-sm font-semibold text-[#29251F] transition-all duration-300 hover:bg-[#E9DCC4] hover:text-[#967018]">
                      Read story

                      <FaArrowRight
                        size={13}
                        className="text-[#967018] transition-transform duration-300 group-hover:translate-x-1.5"
                      />
                    </span>
                  </div>

                  {/* Saved Button */}
                  <button
                    type="button"
                    onClick={() => removeStory(story._id)}
                    disabled={removingId !== null}
                    className="flex items-center gap-2 self-end text-xs font-medium text-[#967018] transition-colors hover:text-[#654B12] disabled:cursor-not-allowed disabled:opacity-50"
                    aria-label={`Remove ${story.story_title} from saved stories`}
                  >
                    <FaBookmark size={13} />

                    {removingId === story._id
                      ? "Removing..."
                      : "Saved"}
                  </button>
                </article>
              );
            })}
          </div>

          {/* Empty State */}
          {savedStories.length === 0 && !error && (
            <div className="rounded-md bg-[#F3ECDD] p-8 text-center text-[#756D60]">
              No saved stories yet.
            </div>
          )}
        </>
      )}
    </section>
  );
}