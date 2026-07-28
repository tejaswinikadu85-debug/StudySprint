import { useState } from "react";
import { Info, LoaderCircle, Mail } from "lucide-react";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";

import AuthField from "../components/auth/AuthField";
import PasswordField from "../components/auth/PasswordField";
import { saveAuthSession } from "../utils/authSession";

const DEMO_ACCOUNT = {
  email: "demo@studysprint.app",
  password: "demo123",
};

function wait(milliseconds) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, milliseconds);
  });
}

function GoogleIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5">
      <path
        fill="#4285F4"
        d="M21.6 12.23c0-.71-.06-1.39-.18-2.05H12v3.87h5.38a4.6 4.6 0 0 1-2 3.02v2.51h3.24c1.9-1.75 2.98-4.32 2.98-7.35Z"
      />
      <path
        fill="#34A853"
        d="M12 22c2.7 0 4.97-.9 6.62-2.42l-3.24-2.51c-.9.6-2.03.96-3.38.96-2.6 0-4.81-1.76-5.6-4.12H3.06v2.58A10 10 0 0 0 12 22Z"
      />
      <path
        fill="#FBBC05"
        d="M6.4 13.91A6.03 6.03 0 0 1 6.08 12c0-.67.12-1.31.32-1.91V7.51H3.06A10 10 0 0 0 2 12c0 1.61.39 3.14 1.06 4.49l3.34-2.58Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.97c1.47 0 2.79.51 3.83 1.49l2.86-2.87A9.57 9.57 0 0 0 12 2a10 10 0 0 0-8.94 5.51L6.4 10.1C7.19 7.73 9.4 5.97 12 5.97Z"
      />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-5 fill-current"
    >
      <path d="M12 .7C5.7.7.6 5.8.6 12.1c0 5 3.3 9.3 7.8 10.8.6.1.8-.3.8-.6v-2.2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.4-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.5-.3-5.2-1.3-5.2-5.6 0-1.2.4-2.2 1.2-3-.1-.3-.5-1.5.1-3 0 0 1-.3 3.1 1.2a10.8 10.8 0 0 1 5.7 0C17.2 5 18.2 5.3 18.2 5.3c.6 1.5.2 2.7.1 3 .8.8 1.2 1.8 1.2 3 0 4.4-2.7 5.3-5.2 5.6.4.4.8 1.1.8 2.1v3.2c0 .3.2.7.8.6a11.5 11.5 0 0 0 7.8-10.8C23.4 5.8 18.3.7 12 .7Z" />
    </svg>
  );
}

function SignIn() {
  const navigate = useNavigate();
  const [passwordVisible, setPasswordVisible] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
      remember: false,
    },
    mode: "onTouched",
    reValidateMode: "onChange",
    shouldFocusError: true,
  });

  function fillDemoAccount() {
    reset({
      email: DEMO_ACCOUNT.email,
      password: DEMO_ACCOUNT.password,
      remember: false,
    });
    clearErrors();
    toast.success("Demo account details filled.");
  }

  function handleSocialSignIn(provider) {
    toast(`${provider} sign-in is a visual placeholder.`, {
      icon: "ℹ️",
    });
  }

  function onInvalid() {
    toast.error("Please correct the highlighted fields.");
  }

  async function onSubmit(data) {
    const loadingToastId = toast.loading("Checking your account…");

    try {
      await wait(650);

      const email = data.email.trim().toLowerCase();
      const isValidDemoAccount =
        email === DEMO_ACCOUNT.email &&
        data.password === DEMO_ACCOUNT.password;

      if (!isValidDemoAccount) {
        setError("root.credentials", {
          type: "manual",
          message:
            "Email or password is incorrect. Use the demo account details.",
        });

        toast.error("Email or password is incorrect.", {
          id: loadingToastId,
        });
        return;
      }

      const session = {
        user: {
          name: "Sanskar",
          email,
          role: "Student",
        },
        authenticatedAt: new Date().toISOString(),
      };

      const saved = saveAuthSession(session, data.remember);

      if (!saved) {
        throw new Error("The browser session could not be saved.");
      }

      toast.success("Welcome back! Redirecting to your dashboard.", {
        id: loadingToastId,
      });

      await wait(450);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      console.error("Sign-in failed:", error);
      toast.error("Something went wrong. Please try again.", {
        id: loadingToastId,
      });
    }
  }

  return (
    <section className="auth-signin-shell mx-auto w-full max-w-[400px]">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 lg:hidden">
          StudySprint
        </p>

        <h1 className="mt-1 text-[28px] font-bold leading-9 tracking-tight text-slate-900 lg:mt-0">
          Welcome back
        </h1>

        <p className="auth-signin-description mt-1.5 text-sm leading-5 text-slate-600">
          Sign in to continue organising your studies and tracking your
          progress.
        </p>
      </div>

      <div className="auth-social-section">
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => handleSocialSignIn("Google")}
            className="flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <GoogleIcon />
            Google
          </button>

          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => handleSocialSignIn("GitHub")}
            className="flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <GitHubIcon />
            GitHub
          </button>
        </div>

        <div className="my-3 flex items-center gap-3">
          <div className="h-px flex-1 bg-slate-200" />
          <span className="whitespace-nowrap text-[10px] font-medium uppercase tracking-wider text-slate-400">
            Or continue with email
          </span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit(onSubmit, onInvalid)}
        className="space-y-3"
      >
        <AuthField
          id="email"
          label="Email address"
          type="email"
          icon={Mail}
          placeholder="you@example.com"
          autoComplete="email"
          disabled={isSubmitting}
          registration={register("email", {
            required: "Email address is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid email address",
            },
            onChange: () => clearErrors("root.credentials"),
          })}
          error={errors.email}
        />

        <PasswordField
          id="password"
          label="Password"
          placeholder="Enter your password"
          autoComplete="current-password"
          disabled={isSubmitting}
          visible={passwordVisible}
          onToggleVisibility={() => {
            setPasswordVisible((current) => !current);
          }}
          labelAction={
            <Link
              to="/forgot-password"
              className="text-xs font-medium text-blue-600 hover:underline"
            >
              Forgot password?
            </Link>
          }
          registration={register("password", {
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Password must contain at least 6 characters",
            },
            onChange: () => clearErrors("root.credentials"),
          })}
          error={errors.password}
        />

        {errors.root?.credentials && (
          <div
            role="alert"
            aria-live="polite"
            className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs leading-4 text-red-700"
          >
            {errors.root.credentials.message}
          </div>
        )}

        <label className="flex w-fit cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            disabled={isSubmitting}
            {...register("remember")}
            className="size-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          />
          <span className="text-xs text-slate-600">
            Remember me on this device
          </span>
        </label>

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <LoaderCircle size={18} className="animate-spin" />
              Signing in…
            </>
          ) : (
            "Sign In"
          )}
        </button>
      </form>

      <p className="mt-3 text-center text-xs text-slate-600">
        Don&apos;t have an account?{" "}
        <Link
          to="/signup"
          className="font-semibold text-blue-600 hover:underline"
        >
          Create account
        </Link>
      </p>

      <div className="auth-demo-card mt-3 flex items-center gap-2.5 rounded-xl border border-blue-100 bg-blue-50 px-3 py-2.5">
        <Info size={17} className="shrink-0 text-blue-600" />

        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold text-slate-900">
            Demo account
          </p>
          <p className="truncate text-[11px] text-slate-600">
            demo@studysprint.app / demo123
          </p>
        </div>

        <button
          type="button"
          disabled={isSubmitting}
          onClick={fillDemoAccount}
          className="shrink-0 text-[11px] font-semibold text-blue-600 hover:underline disabled:cursor-not-allowed disabled:opacity-60"
        >
          Fill details
        </button>
      </div>

      <p className="auth-signin-optional mt-1.5 text-center text-[10px] leading-4 text-slate-400">
        Frontend demonstration only. Passwords are not stored.
      </p>
    </section>
  );
}

export default SignIn;
