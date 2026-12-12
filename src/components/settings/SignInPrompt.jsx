import { Link } from "react-router-dom";
import { FiLock } from "react-icons/fi";
import SettingsCard from "./SettingsCard";

export default function SignInPrompt({
  title = "Account",
  description = "Sign in to manage your account and sync your settings.",
}) {
  return (
    <SettingsCard title={title} description={description} icon={FiLock}>
      <p className="text-sm text-muted-foreground">
        You're not signed in. Sign in to view and edit your profile.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        <Link
          to="/login"
          className="rounded-lg bg-primary px-4 py-2 text-xs font-bold text-secondary transition hover:bg-primary-hover"
        >
          Sign in
        </Link>

        <Link
          to="/create-account"
          className="rounded-lg border border-border px-4 py-2 text-xs font-semibold transition hover:border-primary hover:bg-surface"
        >
          Create account
        </Link>
      </div>
    </SettingsCard>
  );
}