
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});

const MAP_API_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "http://localhost:3000/api/v1";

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

export const getMapPlaces = async () => {
  const response = await axios.get(`${MAP_API_URL}/places`);

  return (response.data.data || []).map((place) => ({
    ...place,
    era:
      place.era?.toLowerCase() ||
      place.period?.toLowerCase() ||
      "",
  }));
};

export const getTimeline = async () => {
  const response = await api.get("/timeline");
  return response.data.data.timeline.map(normalizeEra);
};

export default api;
