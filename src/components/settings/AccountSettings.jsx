import { useState } from "react";
import { Link } from "react-router-dom";
import SettingsCard from "./SettingsCard";
import SettingsRow from "./SettingsRow";
import { FiUser, FiLoader } from "react-icons/fi";
import { useAuth } from "../../context/Authentication/authContext";

const inputClass = (hasError) =>
  `mt-1 w-full rounded-lg border bg-background px-3 py-2.5 text-sm text-foreground outline-none ${hasError ? "border-red-500" : "border-border focus:border-primary"
  }`;

export default function AccountSettings() {
  const { user, logout, updateProfile, savingProfile, validateEmail } = useAuth();

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [formError, setFormError] = useState("");
  const [saved, setSaved] = useState(false);

  const validateName = (value) => {
    if (!value.trim()) return "Name is required";
    if (value.trim().length < 2) return "Name must be at least 2 characters";
    return "";
  };

  const startEditing = () => {
    setName(user.name || "");
    setEmail(user.email || "");
    setNameError("");
    setEmailError("");
    setFormError("");
    setSaved(false);
    setEditing(true);
  };

  const cancelEditing = () => {
    if (savingProfile) return;
    setEditing(false);
  };

  const hasChanges =
    name.trim() !== (user?.name || "") || email.trim() !== (user?.email || "");

  const saveProfile = async (e) => {
    e.preventDefault();
    if (savingProfile) return;

    const nameValidation = validateName(name);
    const emailValidation = validateEmail(email);

    setNameError(nameValidation);
    setEmailError(emailValidation);
    setFormError("");

    if (nameValidation || emailValidation) return;

    const result = await updateProfile({
      name: name.trim(),
      email: email.trim(),
    });

    if (result.success) {
      setEditing(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } else {
      setFormError(result.message);
    }
  };

  // اليوزر مش مسجّل دخول
  if (!user) {
    return (
      <SettingsCard
        title="Account"
        description="Manage your personal information and account security."
        icon={FiUser}
      >
        <p className="text-sm text-muted-foreground">
          Sign in to manage your account.
        </p>
        <Link
          to="/login"
          className="mt-3 inline-block rounded-lg bg-primary px-4 py-2 text-xs font-bold text-secondary hover:bg-primary-hover"
        >
          Sign in
        </Link>
      </SettingsCard>
    );
  }

  return (
    <SettingsCard
      title="Account"
      description="Manage your personal information and account security."
      icon={FiUser}
    >
      {editing ? (
        <form onSubmit={saveProfile} aria-busy={savingProfile} className="space-y-3">
          <label className="block text-xs font-semibold text-muted-foreground">
            Full name
            <input
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setNameError("");
              }}
              disabled={savingProfile}
              aria-invalid={Boolean(nameError)}
              className={inputClass(nameError)}
            />
            {nameError && (
              <span className="mt-1 block text-[11px] font-medium text-red-500">
                {nameError}
              </span>
            )}
          </label>

          <label className="block text-xs font-semibold text-muted-foreground">
            Email address
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setEmailError("");
              }}
              disabled={savingProfile}
              aria-invalid={Boolean(emailError)}
              className={inputClass(emailError)}
            />
            {emailError && (
              <span className="mt-1 block text-[11px] font-medium text-red-500">
                {emailError}
              </span>
            )}
          </label>

          {formError && (
            <p
              role="alert"
              className="rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs font-medium text-red-500"
            >
              {formError}
            </p>
          )}

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={savingProfile || !hasChanges}
              className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-bold text-secondary transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
            >
              {savingProfile && <FiLoader className="animate-spin" />}
              {savingProfile ? "Saving..." : "Save changes"}
            </button>

            <button
              type="button"
              onClick={cancelEditing}
              disabled={savingProfile}
              className="rounded-lg border border-border px-4 py-2 text-xs font-semibold disabled:opacity-60"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
                Full name
              </p>
              <p className="mt-1 text-sm font-semibold">{user.name}</p>
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
                Email address
              </p>
              <p className="mt-1 break-all text-sm font-semibold">{user.email}</p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={startEditing}
              className="rounded-lg border border-border px-4 py-2 text-xs font-semibold transition hover:border-primary hover:bg-surface"
            >
              Edit profile
            </button>

            {saved && (
              <span role="status" className="text-xs font-medium text-green-600">
                Profile updated ✓
              </span>
            )}
          </div>
        </>
      )}

      <div className="mt-4 border-t border-divider pt-3">
        <SettingsRow
          title="Sign out"
          description="Sign out of your current Kemetra account."
        >
          <button
            type="button"
            onClick={() => logout()}
            className="rounded-lg border border-border px-4 py-2 text-xs font-semibold hover:border-primary"
          >
            Sign out
          </button>
        </SettingsRow>
      </div>
    </SettingsCard>
  );
}