import {
  Check,
  Circle,
} from "lucide-react";

function getPasswordChecks(password) {
  return [
    {
      id: "length",
      label: "At least 8 characters",
      passed: password.length >= 8,
    },
    {
      id: "uppercase",
      label: "One uppercase letter",
      passed: /[A-Z]/.test(password),
    },
    {
      id: "number",
      label: "One number",
      passed: /[0-9]/.test(password),
    },
    {
      id: "special",
      label: "One special character",
      passed: /[^A-Za-z0-9]/.test(password),
    },
  ];
}

function getStrengthDetails(passedCount, hasPassword) {
  if (!hasPassword) {
    return {
      label: "Enter a password",
      textClass: "text-slate-500",
      barClass: "bg-slate-200",
    };
  }

  if (passedCount <= 1) {
    return {
      label: "Weak",
      textClass: "text-red-600",
      barClass: "bg-red-500",
    };
  }

  if (passedCount <= 3) {
    return {
      label: "Medium",
      textClass: "text-amber-600",
      barClass: "bg-amber-500",
    };
  }

  return {
    label: "Strong",
    textClass: "text-green-600",
    barClass: "bg-green-500",
  };
}

function PasswordStrength({
  password = "",
}) {
  const checks = getPasswordChecks(password);

  const passedCount = checks.filter(
    (check) => check.passed,
  ).length;

  const strength = getStrengthDetails(
    passedCount,
    password.length > 0,
  );

  return (
    <div
      aria-live="polite"
      className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5"
    >
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-slate-600">
          Password strength
        </p>

        <p
          className={[
            "text-xs font-semibold",
            strength.textClass,
          ].join(" ")}
        >
          {strength.label}
        </p>
      </div>

      <div className="mt-2 grid grid-cols-4 gap-1.5">
        {[1, 2, 3, 4].map((segment) => {
          const isActive =
            password.length > 0 &&
            segment <= passedCount;

          return (
            <div
              key={segment}
              className={[
                "h-1.5 rounded-full transition-colors",
                isActive
                  ? strength.barClass
                  : "bg-slate-200",
              ].join(" ")}
            />
          );
        })}
      </div>

      <div className="mt-2 grid gap-x-3 gap-y-1 sm:grid-cols-2">
        {checks.map((check) => (
          <div
            key={check.id}
            className={[
              "flex items-center gap-1.5 text-[11px]",
              check.passed
                ? "text-green-700"
                : "text-slate-500",
            ].join(" ")}
          >
            {check.passed ? (
              <Check
                size={13}
                strokeWidth={2.5}
                aria-hidden="true"
              />
            ) : (
              <Circle
                size={10}
                aria-hidden="true"
              />
            )}

            <span>{check.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PasswordStrength;