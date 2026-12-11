import { Link } from "react-router-dom";
import InputEmail from "./form/InputEmail";
import InputPassword from "./form/InputPassword";
import { FiArrowRight, FiArrowUpRight, FiLock, FiLoader } from "react-icons/fi";
import { useAuth } from "../../../context/Authentication/authContext";

export default function LoginForm() {
  const {
    login,
    loggingIn,
    userError,
    setUserError,
    email,
    setEmailError,
    password,
    setPasswordError,
    rememberMe,
    setRememberMe,
    validateEmail,
    validatePassword,
  } = useAuth();

  const handleCheckbox = (e) => {
    setRememberMe(e.target.checked);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (loggingIn) return;

    const emailValidation = validateEmail(email);
    const passwordValidation = validatePassword(password);

    setEmailError(emailValidation);
    setPasswordError(passwordValidation);
    setUserError("");

    if (emailValidation || passwordValidation) return;

    login(email, password, rememberMe);
  };

  return (
    <section className="mx-auto w-full max-w-xl font-body border-2 border-border p-5 rounded-3xl shadow-2xl">
      {/* Heading */}
      <div className="mb-8 space-y-3">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Your KEMETRA collection
        </span>

        <h1 className="font-display text-4xl font-bold text-foreground sm:text-5xl">
          Welcome back.
        </h1>

        <p className="text-sm leading-relaxed text-muted-foreground">
          Sign in to return to your saved places, stories and discoveries.
        </p>
      </div>

      {/* Form */}
      <form className="space-y-6" onSubmit={handleSubmit} aria-busy={loggingIn}>
        <InputEmail />
        <InputPassword />

        {/* Remember Me & Forgot Password */}
        <div className="flex items-center justify-between gap-3">
          <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-foreground">
            <input
              type="checkbox"
              name="rememberMe"
              checked={rememberMe}
              onChange={handleCheckbox}
              disabled={loggingIn}
              className="size-4 cursor-pointer rounded border-border accent-primary focus:ring-primary"
            />
            Remember me
          </label>

          <Link
            to="/forgot-password"
            className="text-xs font-medium text-muted transition-colors hover:text-primary hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        {/* Server error */}
        {userError && (
          <p
            role="alert"
            className="rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs font-medium text-red-500"
          >
            {userError}
          </p>
        )}

        {/* Sign In Button */}
        <button
          type="submit"
          disabled={loggingIn}
          className="flex h-12 w-full items-center justify-center gap-3 rounded-md bg-primary text-sm font-semibold text-secondary transition-all duration-300 hover:bg-primary-hover active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-primary disabled:active:scale-100"
        >
          {loggingIn ? (
            <>
              <FiLoader className="animate-spin text-base" />
              Signing in...
            </>
          ) : (
            <>
              <FiArrowRight className="text-base" />
              Sign In
            </>
          )}
        </button>
      </form>

      {/* Divider */}
      <div className="my-8 border-t border-divider" />

      {/* Create Account */}
      <div className="space-y-3 text-center">
        <p className="text-xs text-muted-foreground">New to KEMETRA?</p>

        <Link
          to="/create-account"
          className="inline-flex items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-primary"
        >
          Create Account
          <FiArrowUpRight className="text-base" />
        </Link>
      </div>

      {/* Privacy */}
      <div className="mt-10 flex items-center justify-center gap-2 text-xs text-muted-foreground">
        <FiLock className="shrink-0 text-sm" />
        <span>Your collection is private and stays yours.</span>
      </div>
    </section>
  );
}