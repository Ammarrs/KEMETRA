
import axios from "axios";

const BASE = (
  import.meta.env.VITE_API_BASE_URL ||
  "http://localhost:3000/api/v1"
).replace(/\/+$/, "");

const api = axios.create({
  baseURL: BASE,
  headers: {
    "Content-Type": "application/json",
  },
});

const normalizeEra = (value) => {
  const era = (value || "").toLowerCase();

  if (/coptic/.test(era)) return "coptic";
  if (/islamic|mamluk|ottoman/.test(era)) return "islamic";
  if (/greco|roman/.test(era)) return "greco-roman";
  if (/pharaonic|kingdom|dynastic/.test(era)) return "pharaonic";

  return era;
};

export const getStories = async () => {
  const response = await api.get("api/v1/stories");
  const data = response.data.data;
  const stories = data.allStories || data.stories || [];

  return stories
    .filter((story) =>
      !story.story_status || story.story_status === "Published"
    )
    .map((story) => {
      const title = Array.isArray(story.story_title)
        ? story.story_title.join(" ")
        : story.story_title || story.title || "";

      return {
        ...story,
        id: story._id || story.id,
        title,
        image: story.story_cover?.image_url || story.image || "",
        alt: story.alt || title,
        era: normalizeEra(story.story_era || story.era),
        excerpt: story.story_summary || story.excerpt || "",
      };
    });
};

export const getPlaces = async () => {
  const response = await api.get("api/v1/places");
  const data = response.data.data;
  const places = Array.isArray(data) ? data : data.places || [];

  return places.map((place) => ({
    ...place,
    id: place._id || place.id,
    image: place.thumbnail?.image_url || place.image || "",
    alt: place.alt || place.name,
    region: place.location || place.region || "",
    era: normalizeEra(place.era || place.period),
  }));
};

export const getMapPlaces = async () => {
  const response = await api.get("api/v1/places");
  const data = response.data.data;

  return (Array.isArray(data) ? data : data.places || []).map(
    (place) => ({
      ...place,
      era:
        place.era?.toLowerCase() ||
        place.period?.toLowerCase() ||
        "",
    })
  );
};

export const getTimeline = async () => {
  const response = await api.get("api/v1/timeline");
  const data = response.data.data;
  const timeline = Array.isArray(data) ? data : data.timeline || [];

  return timeline.map((item) => ({
    ...item,
    id: item._id || item.id,
    title: item.name || item.title,
    era: normalizeEra(item.category || item.era),
  }));
};

export default api;
