import {
  BarChart3,
  CalendarCheck2,
  CheckCircle2,
  GraduationCap,
  Moon,
} from "lucide-react";
import { Link, Outlet, useLocation } from "react-router";

import BrandLogo from "../common/BrandLogo";

const benefits = [
  {
    title: "Manage study tasks",
    description: "Keep assignments and deadlines organised.",
    icon: CheckCircle2,
  },
  {
    title: "Track subject progress",
    description: "Monitor completed and pending study work.",
    icon: BarChart3,
  },
  {
    title: "Stay ahead of deadlines",
    description: "Focus on important upcoming tasks.",
    icon: CalendarCheck2,
  },
];

function AuthLayout() {
  const { pathname } = useLocation();
  const isSignUpPage = pathname === "/signup";
  const isSignInPage = pathname === "/signin";

  return (
    <div className="min-h-dvh bg-white lg:h-dvh lg:overflow-hidden">
      <header className="h-14 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/signin" aria-label="Go to StudySprint sign in">
            <BrandLogo />
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              aria-label="Change appearance"
              title="Theme controls will be connected later"
              className="flex size-9 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-200"
            >
              <Moon size={18} aria-hidden="true" />
            </button>

            <div className="hidden items-center gap-3 sm:flex">
              <span className="text-sm text-slate-500">
                {isSignUpPage
                  ? "Already have an account?"
                  : "New to StudySprint?"}
              </span>

              <Link
                to={isSignUpPage ? "/signin" : "/signup"}
                className="flex h-9 items-center rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-200"
              >
                {isSignUpPage ? "Sign In" : "Create Account"}
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="grid min-h-[calc(100dvh-3.5rem)] lg:h-[calc(100dvh-3.5rem)] lg:min-h-0 lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="relative hidden min-h-0 overflow-hidden border-r border-slate-200 bg-slate-50 lg:flex lg:items-center">
          <div className="absolute -left-32 -top-32 size-80 rounded-full bg-blue-100/70 blur-3xl" />
          <div className="absolute -bottom-32 -right-32 size-80 rounded-full bg-indigo-100/60 blur-3xl" />

          <div className="relative mx-auto w-full max-w-lg px-10 py-5 xl:px-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700">
              <GraduationCap size={15} aria-hidden="true" />
              Student productivity
            </div>

            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-slate-900">
              Plan smarter.
              <br />
              <span className="text-blue-600">Study consistently.</span>
            </h1>

            <p className="auth-left-description mt-3 max-w-md text-sm leading-6 text-slate-600">
              Organise study tasks, monitor your progress and build stronger
              learning habits with StudySprint.
            </p>

            <div className="mt-6 space-y-3.5">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <div key={benefit.title} className="flex items-center gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-blue-600 shadow-sm">
                      <Icon size={18} aria-hidden="true" />
                    </div>

                    <div>
                      <h2 className="text-sm font-semibold text-slate-900">
                        {benefit.title}
                      </h2>
                      <p className="auth-left-optional mt-0.5 text-xs leading-5 text-slate-600">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <blockquote className="auth-left-optional mt-6 rounded-xl border border-slate-200 bg-white p-3.5 text-sm italic leading-5 text-slate-600 shadow-sm">
              “Small progress every day creates big results.”
            </blockquote>
          </div>
        </aside>

        <main
          className={[
            "flex min-h-0 items-center justify-center bg-white px-4 py-6 sm:px-6 lg:px-8 lg:py-3",
            isSignInPage
              ? "lg:overflow-hidden"
              : "overflow-y-auto lg:overflow-y-auto",
          ].join(" ")}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AuthLayout;
