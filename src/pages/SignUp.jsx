import { useState } from "react";
import {
  LoaderCircle,
  Mail,
  UserRound,
} from "lucide-react";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import {
  Link,
  useNavigate,
} from "react-router";

import AuthField from "../components/auth/AuthField";
import PasswordField from "../components/auth/PasswordField";
import PasswordStrength from "../components/auth/PasswordStrength";
import { saveAuthSession } from "../utils/authSession";

const RESERVED_EMAIL =
  "demo@studysprint.app";

function wait(milliseconds) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, milliseconds);
  });
}

function SignUp() {
  const navigate = useNavigate();

  const [
    passwordVisible,
    setPasswordVisible,
  ] = useState(false);

  const [
    confirmPasswordVisible,
    setConfirmPasswordVisible,
  ] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    getValues,
    setError,
    clearErrors,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    },
    mode: "onTouched",
  });

  const password = watch("password", "");

  function onInvalid() {
    toast.error(
      "Please correct the highlighted fields.",
    );
  }

  async function onSubmit(data) {
    const loadingToastId = toast.loading(
      "Creating your account…",
    );

    try {
      await wait(700);

      const email = data.email
        .trim()
        .toLowerCase();

      if (email === RESERVED_EMAIL) {
        setError("email", {
          type: "manual",
          message:
            "This email is already registered",
        });

        toast.error(
          "An account already exists with this email.",
          {
            id: loadingToastId,
          },
        );

        return;
      }

      const session = {
        user: {
          name: data.fullName.trim(),
          email,
          role: "Student",
        },
        authenticatedAt:
          new Date().toISOString(),
      };

      /*
        This is a frontend demonstration.

        Only the safe user profile is stored.
        The password is never saved.
      */
      saveAuthSession(session, false);

      toast.success(
        "Account created successfully!",
        {
          id: loadingToastId,
        },
      );

      await wait(600);

      navigate("/dashboard", {
        replace: true,
      });
    } catch (error) {
      console.error(
        "Account creation failed:",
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

  return (
    <section className="mx-auto w-full max-w-[420px] py-2">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 lg:hidden">
          StudySprint
        </p>

        <h1 className="mt-1 text-[28px] font-bold leading-9 tracking-tight text-slate-900 lg:mt-0">
          Create your account
        </h1>

        <p className="mt-1.5 text-sm leading-5 text-slate-600">
          Start organising your studies and
          building stronger learning habits.
        </p>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit(
          onSubmit,
          onInvalid,
        )}
        className="mt-4 space-y-3"
      >
        <AuthField
          id="fullName"
          label="Full name"
          type="text"
          icon={UserRound}
          placeholder="Enter your full name"
          autoComplete="name"
          disabled={isSubmitting}
          registration={register(
            "fullName",
            {
              required:
                "Full name is required",

              validate: (value) =>
                value.trim().length >= 2 ||
                "Enter at least 2 characters",
            },
          )}
          error={errors.fullName}
        />

        <AuthField
          id="email"
          label="Email address"
          type="email"
          icon={Mail}
          placeholder="you@example.com"
          autoComplete="email"
          disabled={isSubmitting}
          registration={register(
            "email",
            {
              required:
                "Email address is required",

              pattern: {
                value:
                  /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message:
                  "Enter a valid email address",
              },

              onChange: () => {
                clearErrors("email");
              },
            },
          )}
          error={errors.email}
        />

        <div className="space-y-2">
          <PasswordField
            id="signup-password"
            label="Password"
            placeholder="Create a password"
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
          id="confirm-password"
          label="Confirm password"
          placeholder="Enter your password again"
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

        <div>
          <label className="flex cursor-pointer items-start gap-2.5">
            <input
              type="checkbox"
              disabled={isSubmitting}
              {...register("acceptTerms", {
                validate: (value) =>
                  value || "Accept the terms to continue",
              })}
              className="mt-0.5 size-4 shrink-0 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />

            <span className="text-xs leading-5 text-slate-600">
              I agree to the{" "}
              <button
                type="button"
                onClick={() => {
                  toast(
                    "Terms of Use are a placeholder for this frontend project.",
                    {
                      icon: "ℹ️",
                    },
                  );
                }}
                className="font-medium text-blue-600 hover:underline"
              >
                Terms of Use
              </button>{" "}
              and{" "}
              <button
                type="button"
                onClick={() => {
                  toast(
                    "Privacy Policy is a placeholder for this frontend project.",
                    {
                      icon: "ℹ️",
                    },
                  );
                }}
                className="font-medium text-blue-600 hover:underline"
              >
                Privacy Policy
              </button>
              .
            </span>
          </label>

          {errors.acceptTerms && (
            <p
              role="alert"
              className="mt-1.5 text-xs text-red-600"
            >
              {errors.acceptTerms.message}
            </p>
          )}
        </div>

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
                aria-hidden="true"
              />

              Creating account…
            </>
          ) : (
            "Create Account"
          )}
        </button>
      </form>

      <p className="mt-3 text-center text-xs text-slate-600">
        Already have an account?{" "}
        <Link
          to="/signin"
          className="font-semibold text-blue-600 hover:underline"
        >
          Sign in
        </Link>
      </p>

      <p className="mt-1.5 text-center text-[10px] leading-4 text-slate-400">
        Frontend demonstration only. Your
        password is never stored.
      </p>
    </section>
  );
}

export default SignUp;