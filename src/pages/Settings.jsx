import { useState } from "react";
import SettingsNav from "./../components/settings/SettingsNav";
import AccountSettings from "./../components/settings/AccountSettings";
import LanguageSettings from "./../components/settings/LanguageSettings";
import AmbientMusicSettings from "./../components/settings/AmbientMusicSettings";
import PlaybackSettings from "./../components/settings/PlaybackSettings";
import AccessibilitySettings from "./../components/settings/AccessibilitySettings";
import PrivacySettings from "./../components/settings/PrivacySettings";
import ThemeSettings from "../components/settings/ThemeSettings";
import { useSettings } from "../context/Settings/SettingsContext";
import { useAuth } from "../context/Authentication/authContext";
import SignInPrompt from './../components/settings/SignInPrompt';

const Settings = () => {
  const [activeSection, setActiveSection] = useState("account");
  const { saveSettings, saving, saved, loading, error } = useSettings();
  const { connected } = useAuth();
  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background text-foreground">
        <p>Loading...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background px-4 py-6 font-body text-foreground sm:px-6 lg:px-8">
      <div className="mx-auto max-w-360">
        <div className="mb-5">
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
            Your experience, thoughtfully tuned
          </p>

          <h1 className="text-3xl font-semibold sm:text-4xl">Settings</h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            Make Kemetra feel like your own space. Manage your account,
            experience, and preferences.
          </p>
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-[250px_minmax(0,1fr)] ">
          <SettingsNav
            activeSection={activeSection}
            setActiveSection={setActiveSection}
          />

          <div className="min-w-0 space-y-4">
            {connected || <SignInPrompt />}
            {(activeSection === "account" && connected) && <AccountSettings />}
            {activeSection === "language" && <LanguageSettings />}
            {activeSection === "theme" && <ThemeSettings />}
            {activeSection === "ambient" && <AmbientMusicSettings />}
            {activeSection === "playback" && <PlaybackSettings />}
            {activeSection === "accessibility" && <AccessibilitySettings />}
            {activeSection === "privacy" && <PrivacySettings />}

            {error && <p className="text-sm text-red-500">{error}</p>}

            {(activeSection !== "account" && connected) && (
              <div className="flex justify-end">
                <button
                  onClick={saveSettings}
                  disabled={saving}
                  className="rounded-lg bg-black px-5 py-2 text-white transition disabled:opacity-50"
                >
                  {saving ? "Saving..." : saved ? "Saved ✓" : "Save"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default Settings;