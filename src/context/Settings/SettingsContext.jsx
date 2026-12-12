import { createContext, useContext, useEffect, useState } from "react";
import getTheme from './getTheme';
import { fetchSettings, patchSettings } from "./api";
import { useAuth } from './../Authentication/authContext';

const SettingsContext = createContext();


export function SettingsProvider({ children }) {
  const [theme, setTheme] = useState("Light");
  const [reducedMotion, setReducedMotion] = useState(true);
  const [contrast, setContrast] = useState(true);
  const [textSize, setTextSize] = useState(100);
  const [enabled, setEnabled] = useState(false);
  const [volume, setVolume] = useState(50);
  const [track, setTrack] = useState("Ancient Egypt");
  const [language, setLanguage] = useState("English");
  const [quality, setQuality] = useState("normal");
  const [rememberPlayback, setRememberPlayback] = useState(false);
  const [captions, setCaptions] = useState(true);
  const [profileVisibility, setProfileVisibility] = useState("private");
  const [analytics, setAnalytics] = useState(false);
  const [personalization, setPersonalization] = useState(true);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const { connected } = useAuth();



  const applySettings = (s) => {
    if (!s) return;
    setTheme(s.theme);
    setReducedMotion(s.reducedMotion);
    setContrast(s.contrast);
    setTextSize(s.textSize);
    setEnabled(s.enabled);
    setVolume(s.volume);
    setTrack(s.track);
    setLanguage(s.language);
    setQuality(s.quality);
    setRememberPlayback(s.rememberPlayback);
    setCaptions(s.captions);
    setProfileVisibility(s.profileVisibility);
    setAnalytics(s.analytics);
    setPersonalization(s.personalization);
  };




  useEffect(() => {
    let ignore = false;
    if (localStorage.getItem("token")) {
      fetchSettings()
        .then((s) => !ignore && applySettings(s))
        .catch((err) => !ignore && setError(err.message))
        .finally(() => !ignore && setLoading(false));
    } else {
      setLoading(!ignore && false)
    }
    return () => {
      ignore = true;
    };
  }, [connected]);

  const saveSettings = async () => {
    setSaving(true);
    setSaved(false);
    setError("");
    try {
      const s = await patchSettings({
        theme,
        reducedMotion,
        contrast,
        textSize,
        enabled,
        volume,
        track,
        language,
        quality,
        rememberPlayback,
        captions,
        profileVisibility,
        analytics,
        personalization,
      });
      applySettings(s);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };






  const value = {
    getTheme,
    theme, setTheme,
    reducedMotion, setReducedMotion,
    contrast, setContrast,
    textSize, setTextSize,
    enabled, setEnabled,
    volume, setVolume,
    track, setTrack,
    language, setLanguage,
    quality, setQuality,
    rememberPlayback, setRememberPlayback,
    captions, setCaptions,
    profileVisibility, setProfileVisibility,
    analytics, setAnalytics,
    personalization, setPersonalization,
    loading, saving, saved, error,
    saveSettings,
  };




  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}

export default SettingsContext;