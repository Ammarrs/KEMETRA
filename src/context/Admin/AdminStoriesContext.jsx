
import { createContext, useCallback, useContext, useState } from "react";
import api from "../../services/api";

const AdminStoriesContext = createContext(null);
const BASE = import.meta.VITE_API_BASE_URL

// Convert backend story fields into frontend fields
const formatStory = (story) => ({
  id: story._id,
  title: story.story_title,
  language: story.story_language,
  era: story.story_era,
  place: story.story_related_place,
  status: story.story_status,
  summary: story.story_summary,
  image: story.story_cover?.image_url || null,
  updated: story.updatedAt
    ? story.updatedAt.slice(0, 10)
    : "",
  updatedLabel: story.updatedAt
    ? new Date(story.updatedAt).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "",
  version: 1,
});

// Convert frontend fields into backend FormData
const createStoryFormData = (story) => {
  const formData = new FormData();

  formData.append("story_title", story.title);
  formData.append("story_language", story.language);
  formData.append("story_era", story.era);
  formData.append("story_related_place", story.place);
  formData.append("story_status", story.status);
  formData.append("story_summary", story.summary || "");

  if (story.story_content) {
    formData.append("story_content", story.story_content);
  }

  if (story.image instanceof File) {
    formData.append("story_cover", story.image);
  }

  return formData;
};

export function AdminStoriesProvider({ children }) {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // GET all stories
  const fetchStories = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await api.get(`${BASE}/api/v1/stories`);
      // console.log("full response",  response.data)

      const formattedStories = response.data.data.allStories.map(formatStory);

      setStories(formattedStories);
    } catch (err) {
      setError(
        err.response?.data?.message || err.message
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // POST new story
  const addStory = async (story) => {
    try {
      setError(null);

      const formData = createStoryFormData(story);

      const response = await api.post(
        "/stories/add",
        formData
      );

      const newStory = formatStory(response.data.data);

      setStories((current) => [newStory, ...current]);

      return newStory;
    } catch (err) {
      setError(
        err.response?.data?.message || err.message
      );
      throw err;
    }
  };

  // PATCH existing story
  const updateStory = async (id, story) => {
    try {
      setError(null);

      const formData = createStoryFormData(story);

      const response = await api.patch(
        `/stories/${id}`,
        formData
      );

      const updatedStory = formatStory(response.data.data);

      setStories((current) =>
        current.map((item) =>
          item.id === id ? updatedStory : item
        )
      );

      return updatedStory;
    } catch (err) {
      setError(
        err.response?.data?.message || err.message
      );
      throw err;
    }
  };

  // DELETE story
  const deleteStory = async (id) => {
    try {
      setError(null);

      await api.delete(`/stories/${id}`);

      setStories((current) =>
        current.filter((story) => story.id !== id)
      );
    } catch (err) {
      setError(
        err.response?.data?.message || err.message
      );
      throw err;
    }
  };

  return (
    <AdminStoriesContext.Provider
      value={{
        stories,
        loading,
        error,
        fetchStories,
        addStory,
        updateStory,
        deleteStory,
      }}
    >
      {children}
    </AdminStoriesContext.Provider>
  );
}

export const useAdminStories = () =>
  useContext(AdminStoriesContext);

export default AdminStoriesContext;
