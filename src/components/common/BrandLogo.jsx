import { BookOpenCheck } from "lucide-react";

function BrandLogo({ compact = false, light = false }) {
  const primaryText = light ? "text-white" : "text-slate-900";
  const secondaryText = light ? "text-blue-100" : "text-slate-500";

  return (
    <div className="flex items-center gap-3">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
        <BookOpenCheck size={22} strokeWidth={2.2} aria-hidden="true" />
      </div>

      {!compact && (
        <div className="leading-none">
          <p className={`text-lg font-bold tracking-tight ${primaryText}`}>
            StudySprint
          </p>
          <p className={`mt-1 text-xs ${secondaryText}`}>
            Plan · Focus · Achieve
          </p>
        </div>
      )}
    </div>
  );
}

export default BrandLogo;
