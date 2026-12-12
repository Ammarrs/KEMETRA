
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Convert API era names to the format used by ERAS
const normalizeEra = (item) => ({
  ...item,
  era: item.era?.toLowerCase(),
});

export const getStories = async () => {
  const response = await api.get("/stories");
  return response.data.data.stories.map(normalizeEra);
};

export const getPlaces = async () => {
  const response = await api.get("/places");
  return response.data.data.places.map(normalizeEra);
};

export const getTimeline = async () => {
  const response = await api.get("/timeline");
  return response.data.data.timeline.map(normalizeEra);
};

export default api;
