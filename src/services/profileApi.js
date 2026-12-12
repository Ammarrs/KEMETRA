const API_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_API_URL ||
  "http://localhost:3000/api/v1"
).replace(/\/+$/, "");

async function request(endpoint, token, method = "GET", body) {
  if (!token) {
    throw new Error("Authentication required");
  }

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  const options = {
    method,
    headers,
  };

  if (body instanceof FormData) {
    options.body = body;
  } else if (body !== undefined) {
    headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }

  const response = await fetch(
    `${API_URL}/profile${endpoint}`,
    options
  );

  const result = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      result?.message || `Request failed (${response.status})`
    );
  }

  return result?.data;
}

// Profile Details

export const getProfile = (token) =>
  request("", token);

export const updateProfile = (token, data) =>
  request("", token, "PATCH", data);

// Profile Image

export const updateProfileImage = (token, image) => {
  const formData = new FormData();
  formData.append("image", image);

  return request("/image", token, "PATCH", formData);
};

// Saved Places

export const getSavedPlaces = (token) =>
  request("/saved-places", token);

export const savePlace = (token, templeId) =>
  request(`/saved-places/${templeId}`, token, "POST");

export const removeSavedPlace = (token, templeId) =>
  request(`/saved-places/${templeId}`, token, "DELETE");

// Saved Stories

export const getSavedStories = (token) =>
  request("/saved-stories", token);

export const saveStory = (token, storyId) =>
  request(`/saved-stories/${storyId}`, token, "POST");

export const removeSavedStory = (token, storyId) =>
  request(`/saved-stories/${storyId}`, token, "DELETE");

// Recently Explored

export const getRecentlyExplored = (token) =>
  request("/recently-explored", token);

export const recordVisit = (token, templeId) =>
  request(`/recently-explored/${templeId}`, token, "POST");