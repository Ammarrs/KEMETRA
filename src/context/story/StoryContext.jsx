
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { useParams } from "react-router-dom";
const BASE = import.meta.env.VITE_API_BASE_URL;


const StoryContext = createContext(null);
export function StoryProvider({ children }) {
  const [story, setStory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { id = "6b16c3bca60c58c280efa01a" } = useParams();

  const fetchStory = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        `${BASE}/stories/${id}`
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to fetch story");
      }

      setStory(result.data);
    } catch (err) {
      console.error("Failed to fetch story:", err.message);

      setError(err.message);
      setStory(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchStory();
    }
  }, [id]);

  return (
    <StoryContext.Provider
      value={{
        story,
        loading,
        error,
        fetchStory,
      }}
    >
      {children}
    </StoryContext.Provider>
  );
}

export function useStory() {
  const context = useContext(StoryContext);

  if (!context) {
    throw new Error("useStory must be used inside StoryProvider");
  }

  return context;
}

