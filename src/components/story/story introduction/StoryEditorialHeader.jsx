import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaBookmark, FaRegBookmark } from "react-icons/fa";
import { useAuth } from "../../../context/Authentication/authContext";
import {
  getSavedStories,
  saveStory,
  removeSavedStory,
} from "../../../services/profileApi";

const API_URL = (
  import.meta.env.VITE_API_URL ||
  "http://localhost:3000/api/v1"
).replace(/\/+$/, "");

const StoryEditorialHeader = () => {
  const { id } = useParams();
  const { token } = useAuth();

  const [story, setStory] = useState(null);
  const [savedIds, setSavedIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savedLoading, setSavedLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [savedError, setSavedError] = useState("");
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    setStory(null);
    setError("");
    setActionError("");
    setLoading(true);

    async function loadStory() {
      try {
        if (!/^[a-f0-9]{24}$/i.test(id || "")) {
          throw new Error("Story is not available yet.");
        }

        const response = await fetch(
          `${API_URL}/stories/${id}`,
          { signal: controller.signal }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message || "Unable to load story"
          );
        }

        if (
          result.data?.story_status !== "Published" ||
          result.data?._id !== id
        ) {
          throw new Error("Story is not available.");
        }

        if (!controller.signal.aborted) {
          setStory(result.data);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadStory();

    return () => controller.abort();
  }, [id]);

  useEffect(() => {
    let active = true;

    setSavedIds([]);
    setSavedError("");

    if (!token) {
      setSavedLoading(false);
      return;
    }

    setSavedLoading(true);

    getSavedStories(token)
      .then((data) => {
        if (active) {
          setSavedIds(
            (data || [])
              .map((item) => item.story?._id)
              .filter(Boolean)
          );
        }
      })
      .catch((err) => {
        if (active) setSavedError(err.message);
      })
      .finally(() => {
        if (active) setSavedLoading(false);
      });

    return () => {
      active = false;
    };
  }, [token]);

  const isSaved = savedIds.includes(story?._id);

  async function handleSaveStory() {
    if (
      !token ||
      !story?._id ||
      story._id !== id ||
      saving ||
      savedLoading
    ) return;

    setSaving(true);
    setActionError("");

    try {
      if (isSaved) {
        await removeSavedStory(token, story._id);

        setSavedIds((previous) =>
          previous.filter(
            (savedId) => savedId !== story._id
          )
        );
      } else {
        await saveStory(token, story._id);

        setSavedIds((previous) => [
          ...new Set([...previous, story._id]),
        ]);
      }
    } catch (err) {
      setActionError(err.message);
    } finally {
      setSaving(false);
    }
  }

  const storyTitle = Array.isArray(story?.story_title)
    ? story.story_title.join(" ")
    : story?.story_title;

  return (
    <section className="bg-background px-4 pt-5 sm:px-6 lg:px-8">
      <div className="mb-7 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">

        <div>
          <div className="mb-5 flex flex-wrap items-center gap-3">

            <span className="rounded-full bg-secondary px-3 py-1 font-medium tracking-[0.18em] text-primary text-[0.7em]">
              {story?.story_era?.toUpperCase() || "STORY"}
            </span>

            <span className="font-semibold tracking-[0.16em] text-muted-foreground text-[0.6em]">
              {story?.story_related_place?.toUpperCase() || ""}
            </span>

          </div>

          <h1 className="font-display text-5xl font-semibold leading-[0.95] tracking-tight text-foreground sm:text-6xl lg:text-[64px]">
            {loading
              ? "Loading story..."
              : storyTitle || "Story unavailable"}
          </h1>
        </div>

        <div className="flex flex-col gap-5 lg:pt-1">

          <p className="max-w-lg text-lg leading-6 text-muted-foreground sm:text-base sm:leading-7">
            {story?.story_summary || ""}
          </p>

          <div className="flex flex-wrap items-center gap-5 text-[11px] font-semibold tracking-[0.16em] text-muted-foreground flex-col md:flex-row">

            <span>WRITTEN STORY</span>
            <span>AUDIO · SAMPLE EPISODE</span>

            <button
              type="button"
              onClick={handleSaveStory}
              disabled={
                !token ||
                !story ||
                story._id !== id ||
                loading ||
                saving ||
                savedLoading ||
                Boolean(savedError)
              }
              className="flex items-center justify-center gap-2 rounded-lg border border-primary px-4 py-2 text-primary transition-all hover:bg-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSaved ? <FaBookmark /> : <FaRegBookmark />}

              {saving
                ? "Please wait..."
                : isSaved
                  ? "Remove Saved Story"
                  : "Save Story"}
            </button>

          </div>

          {!token && (
            <p className="text-xs text-muted-foreground">
              Log in to save stories.
            </p>
          )}

          {(error || savedError || actionError) && (
            <p role="alert" className="text-xs text-red-500">
              {error || savedError || actionError}
            </p>
          )}

        </div>
      </div>
    </section>
  );
};

export default StoryEditorialHeader;