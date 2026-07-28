import {
  AlertCircle,
  Eye,
  EyeOff,
  LockKeyhole,
} from "lucide-react";

function PasswordField({
  id = "password",
  label = "Password",
  placeholder = "Enter your password",
  autoComplete = "current-password",
  registration,
  error,
  visible = false,
  onToggleVisibility,
  labelAction,
  disabled = false,
}) {
  const errorId = `${id}-error`;

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-4">
        <label htmlFor={id} className="text-sm font-medium text-slate-700">
          {label}
        </label>
        {labelAction}
      </div>

      <div className="relative">
        <LockKeyhole
          size={18}
          aria-hidden="true"
          className={[
            "pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2",
            error ? "text-red-500" : "text-slate-400",
          ].join(" ")}
        />

        <input
          id={id}
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          {...registration}
          className={[
            "h-11 w-full rounded-xl border bg-white pl-11 pr-11",
            "text-sm text-slate-900 outline-none transition",
            "placeholder:text-slate-400",
            "disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500",
            error
              ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-100"
              : "border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100",
          ].join(" ")}
        />

        <button
          type="button"
          disabled={disabled}
          onClick={onToggleVisibility}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute right-1.5 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-200 disabled:pointer-events-none"
        >
          {visible ? (
            <EyeOff size={18} aria-hidden="true" />
          ) : (
            <Eye size={18} aria-hidden="true" />
          )}
        </button>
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

export default PasswordField;
