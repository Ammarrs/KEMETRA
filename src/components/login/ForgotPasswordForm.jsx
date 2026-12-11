import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@heroui/react";
import { FiLoader } from "react-icons/fi";
import InputEmail from "./body/form/InputEmail";
import { useAuth } from "./../../context/Authentication/authContext";

const ForgotPasswordForm = () => {
  const navigate = useNavigate();
  const {
    email,
    validateEmail,
    setEmailError,
    forgotPassword,
    sendingCode,
    userError,
    setUserError,
  } = useAuth();

  // امسح أي خطأ قديم جاي من صفحة اللوجين
  useEffect(() => {
    setUserError("");
    setEmailError("");
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (sendingCode) return; // امنع الإرسال المتكرر

    const emailValidation = validateEmail(email);
    setEmailError(emailValidation);
    setUserError("");

    if (emailValidation) return;

    const result = await forgotPassword(email.trim());

    if (result.success) {
      navigate("/reset-password", { state: { email: email.trim() } });
    }
  };

  return (
    <section className="mx-auto w-full max-w-xl font-body border-2 border-border p-5 rounded-3xl shadow-2xl">
      <form
        onSubmit={handleSubmit}
        aria-busy={sendingCode}
        className="flex flex-col gap-6"
      >
        <div className="flex flex-col gap-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Account Recovery
          </p>
          <h1 className="text-4xl font-semibold text-foreground md:text-5xl">
            Find your way back.
          </h1>
          <p className="text-muted-foreground">
            Enter your account email. We'll send you a 6-digit code to reset
            your password.
          </p>
        </div>

        <InputEmail />

        {/* Server error */}
        {userError && (
          <p
            role="alert"
            className="rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs font-medium text-red-500"
          >
            {userError}
          </p>
        )}

        <Button
          type="submit"
          isDisabled={sendingCode}
          className="w-full rounded-md bg-primary py-6 font-semibold text-secondary transition-all duration-300 hover:bg-primary-hover active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 dark:text-background"
        >
          {sendingCode ? (
            <>
              <FiLoader className="animate-spin text-base" />
              Sending code...
            </>
          ) : (
            "Send Reset Code"
          )}
        </Button>

        <p className="text-sm text-muted-foreground">
          For your privacy, we show the same confirmation whether or not an
          account exists.
        </p>

        <Button
          type="button"
          variant="outline"
          isDisabled={sendingCode}
          onPress={() => navigate("/login")}
          className="w-full rounded-md border border-primary bg-transparent py-6 font-semibold text-foreground"
        >
          Back to Sign In
        </Button>
      </form>
    </section>
  );
};

export default ForgotPasswordForm;