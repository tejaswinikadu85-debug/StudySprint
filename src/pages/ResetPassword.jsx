import { useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  LoaderCircle,
} from "lucide-react";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import {
  Link,
  useLocation,
  useNavigate,
} from "react-router";

import PasswordField from "../components/auth/PasswordField";
import PasswordStrength from "../components/auth/PasswordStrength";

function wait(milliseconds) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, milliseconds);
  });
}

function ResetPassword() {
  const location = useLocation();
  const navigate = useNavigate();

  const email =
    location.state?.email ??
    "your StudySprint account";

  const [
    passwordVisible,
    setPasswordVisible,
  ] = useState(false);

  const [
    confirmPasswordVisible,
    setConfirmPasswordVisible,
  ] = useState(false);

  const [passwordUpdated, setPasswordUpdated] =
    useState(false);

  const {
    register,
    handleSubmit,
    watch,
    getValues,
    clearErrors,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm({
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
    mode: "onTouched",
  });

  const password = watch("password", "");

  function onInvalid() {
    toast.error(
      "Please correct the highlighted fields.",
    );
  }

  async function onSubmit() {
    const loadingToastId = toast.loading(
      "Updating your password…",
    );

    try {
      await wait(700);

      /*
        Frontend demonstration only.

        The new password is validated but is never saved.
      */
      setPasswordUpdated(true);

      toast.success(
        "Password updated successfully.",
        {
          id: loadingToastId,
        },
      );
    } catch (error) {
      console.error(
        "Unable to update password:",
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

  function goToSignIn() {
    navigate("/signin", {
      replace: true,
    });
  }

  if (passwordUpdated) {
    return (
      <section className="mx-auto w-full max-w-[400px] text-center">
        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-green-100 text-green-700">
          <CheckCircle2
            size={28}
            aria-hidden="true"
          />
        </div>

        <h1 className="mt-5 text-[28px] font-bold leading-9 tracking-tight text-slate-900">
          Password updated
        </h1>

        <p className="mt-2 text-sm leading-6 text-slate-600">
          Your password has been reset successfully. You can now
          return to the Sign In page.
        </p>

        <button
          type="button"
          onClick={goToSignIn}
          className="mt-6 flex h-11 w-full items-center justify-center rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
        >
          Go to Sign In
        </button>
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

      <div className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 lg:hidden">
          StudySprint
        </p>

        <h1 className="mt-1 text-[28px] font-bold leading-9 tracking-tight text-slate-900">
          Create a new password
        </h1>

        <p className="mt-2 text-sm leading-6 text-slate-600">
          Choose a secure password for{" "}
          <span className="font-medium text-slate-800">
            {email}
          </span>
          .
        </p>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit(
          onSubmit,
          onInvalid,
        )}
        className="mt-5 space-y-3"
      >
        <div className="space-y-2">
          <PasswordField
            id="new-password"
            label="New password"
            placeholder="Create a new password"
            autoComplete="new-password"
            disabled={isSubmitting}
            visible={passwordVisible}
            onToggleVisibility={() => {
              setPasswordVisible(
                (current) => !current,
              );
            }}
            registration={register(
              "password",
              {
                required:
                  "Password is required",

                minLength: {
                  value: 8,
                  message:
                    "Password must contain at least 8 characters",
                },

                validate: {
                  uppercase: (value) =>
                    /[A-Z]/.test(value) ||
                    "Add at least one uppercase letter",

                  number: (value) =>
                    /[0-9]/.test(value) ||
                    "Add at least one number",

                  specialCharacter: (
                    value,
                  ) =>
                    /[^A-Za-z0-9]/.test(
                      value,
                    ) ||
                    "Add at least one special character",
                },

                onChange: () => {
                  clearErrors(
                    "confirmPassword",
                  );
                },
              },
            )}
            error={errors.password}
          />

          <PasswordStrength
            password={password}
          />
        </div>

        <PasswordField
          id="confirm-new-password"
          label="Confirm new password"
          placeholder="Enter the password again"
          autoComplete="new-password"
          disabled={isSubmitting}
          visible={confirmPasswordVisible}
          onToggleVisibility={() => {
            setConfirmPasswordVisible(
              (current) => !current,
            );
          }}
          registration={register(
            "confirmPassword",
            {
              required:
                "Confirm your password",

              validate: (value) =>
                value ===
                  getValues("password") ||
                "Passwords do not match",
            },
          )}
          error={errors.confirmPassword}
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
              Updating password…
            </>
          ) : (
            "Reset Password"
          )}
        </button>
      </form>

      <p className="mt-3 text-center text-[10px] leading-4 text-slate-400">
        Frontend demonstration only. The password is validated but
        not stored.
      </p>
    </section>
  );
}

export default ResetPassword;