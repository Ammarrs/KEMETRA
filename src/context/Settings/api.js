const BASE = import.meta.env.VITE_API_BASE_URL;
const keyMap = {
  reducedMotion: "reduced_motion",
  rememberPlayback: "remember_playback",
  profileVisibility: "profile_visibility",
};
const getHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token") || sessionStorage.getItem("token")}`,
});

// back -> front
export const fromApi = (s) => ({
  theme: s.theme,
  reducedMotion: s.reduced_motion,
  contrast: s.contrast,
  textSize: Math.round(s.textSize * 100),
  enabled: s.enabled,
  volume: s.volume,
  track: s.track,
  language: s.language,
  quality: s.quality,
  rememberPlayback: s.remember_playback,
  captions: s.captions,
  profileVisibility: s.profile_visibility,
  analytics: s.analytics,
  personalization: s.personalization,
});

export async function fetchSettings() {
  const res = await fetch(`${BASE}/api/v1/settings`, { headers: getHeaders() });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Failed to load settings");
  return fromApi(json.data);

}




export async function patchSettings(changes) {
  const body = {};
  Object.entries(changes).forEach(([key, value]) => {
    body[keyMap[key] || key] = key === "textSize" ? value / 100 : value;
  })

  const res = await fetch(`${BASE}/api/v1/settings`, {
    method: "PATCH",
    headers: getHeaders(),
    body: JSON.stringify(body),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Failed to update settings");
  return fromApi(json.data);

}
