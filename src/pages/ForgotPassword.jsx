import { useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  LoaderCircle,
  Mail,
} from "lucide-react";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import {
  Link,
  useNavigate,
} from "react-router";

import AuthField from "../components/auth/AuthField";

function wait(milliseconds) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, milliseconds);
  });
}

function ForgotPassword() {
  const navigate = useNavigate();

  const [submittedEmail, setSubmittedEmail] =
    useState("");

  const {
    register,
    handleSubmit,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm({
    defaultValues: {
      email: "",
    },
    mode: "onTouched",
  });

  function onInvalid() {
    toast.error(
      "Please enter a valid email address.",
    );
  }

  async function onSubmit(data) {
    const loadingToastId = toast.loading(
      "Sending reset instructions…",
    );

    try {
      await wait(700);

      const email = data.email
        .trim()
        .toLowerCase();

      setSubmittedEmail(email);

      toast.success(
        "Password reset instructions sent.",
        {
          id: loadingToastId,
        },
      );
    } catch (error) {
      console.error(
        "Unable to send reset instructions:",
        error,
      );

      toast.error(
        "Something went wrong. Please try again.",
        {
          id: loadingToastId,
        },
      );
    }
  }

  function resendInstructions() {
    toast.success(
      "Reset instructions sent again.",
    );
  }

  function continueToReset() {
    navigate("/reset-password", {
      state: {
        email: submittedEmail,
      },
    });
  }

  if (submittedEmail) {
    return (
      <section className="mx-auto w-full max-w-[400px] text-center">
        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-green-100 text-green-700">
          <CheckCircle2
            size={28}
            aria-hidden="true"
          />
        </div>

        <h1 className="mt-5 text-[28px] font-bold leading-9 tracking-tight text-slate-900">
          Check your inbox
        </h1>

        <p className="mt-2 text-sm leading-6 text-slate-600">
          We sent password reset instructions to:
        </p>

        <p className="mt-2 break-all font-semibold text-slate-900">
          {submittedEmail}
        </p>

        <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-4 text-left">
          <p className="text-sm leading-6 text-slate-600">
            This is a frontend demonstration, so no real email was
            sent. Continue to the reset page to complete the demo
            flow.
          </p>
        </div>

        <button
          type="button"
          onClick={continueToReset}
          className="mt-5 flex h-11 w-full items-center justify-center rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
        >
          Continue to Reset Password
        </button>

        <button
          type="button"
          onClick={resendInstructions}
          className="mt-3 h-10 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Resend Instructions
        </button>

        <Link
          to="/signin"
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:underline"
        >
          <ArrowLeft size={17} />
          Back to Sign In
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-[400px]">
      <Link
        to="/signin"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-blue-600"
      >
        <ArrowLeft size={17} />
        Back to Sign In
      </Link>

      <div className="mt-5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 lg:hidden">
          StudySprint
        </p>

        <h1 className="mt-1 text-[28px] font-bold leading-9 tracking-tight text-slate-900">
          Reset your password
        </h1>

        <p className="mt-2 text-sm leading-6 text-slate-600">
          Enter your email address and we’ll send you instructions
          to reset your password.
        </p>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit(
          onSubmit,
          onInvalid,
        )}
        className="mt-6 space-y-4"
      >
        <AuthField
          id="reset-email"
          label="Email address"
          type="email"
          icon={Mail}
          placeholder="you@example.com"
          autoComplete="email"
          disabled={isSubmitting}
          registration={register("email", {
            required:
              "Email address is required",

            pattern: {
              value:
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message:
                "Enter a valid email address",
            },
          })}
          error={errors.email}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <LoaderCircle
                size={18}
                className="animate-spin"
              />
              Sending instructions…
            </>
          ) : (
            "Send Reset Instructions"
          )}
        </button>
      </form>

      <p className="mt-5 text-center text-xs leading-5 text-slate-500">
        Remembered your password?{" "}
        <Link
          to="/signin"
          className="font-semibold text-blue-600 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </section>
  );
}

export default ForgotPassword;