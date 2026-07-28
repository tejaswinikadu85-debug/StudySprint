import { AlertCircle } from "lucide-react";

function AuthField({
  id,
  label,
  type = "text",
  placeholder,
  autoComplete,
  icon: Icon,
  registration,
  error,
  disabled = false,
}) {
  const errorId = `${id}-error`;

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-slate-700"
      >
        {label}
      </label>

      <div className="relative">
        {Icon && (
          <Icon
            size={18}
            aria-hidden="true"
            className={[
              "pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2",
              error ? "text-red-500" : "text-slate-400",
            ].join(" ")}
          />
        )}

        <input
          id={id}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          {...registration}
          className={[
            "h-11 w-full rounded-xl border bg-white pl-11 pr-4",
            "text-sm text-slate-900 outline-none transition",
            "placeholder:text-slate-400",
            "disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500",
            error
              ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-100"
              : "border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100",
          ].join(" ")}
        />
      </div>

      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 flex items-center gap-1.5 text-xs leading-4 text-red-600"
        >
          <AlertCircle size={14} aria-hidden="true" />
          {error.message}
        </p>
      )}
    </div>
  );
}

export default AuthField;
