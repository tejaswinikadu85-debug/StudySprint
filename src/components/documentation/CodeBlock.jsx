import {
  Check,
  Copy,
} from "lucide-react";
import {
  useState,
} from "react";
import toast from "react-hot-toast";

function CodeBlock({
  title,
  language = "text",
  code,
}) {
  const [copied, setCopied] =
    useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(
        code,
      );

      setCopied(true);

      toast.success(
        "Code copied.",
      );

      window.setTimeout(() => {
        setCopied(false);
      }, 1500);
    } catch (error) {
      console.error(
        "Unable to copy code:",
        error,
      );

      toast.error(
        "Code could not be copied.",
      );
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
      <div className="flex items-center justify-between gap-4 border-b border-slate-800 px-4 py-3">
        <div>
          {title && (
            <p className="text-xs font-semibold text-slate-200">
              {title}
            </p>
          )}

          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            {language}
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="documentation-print-hidden inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-700 px-2.5 text-xs font-semibold text-slate-300 transition hover:border-slate-600 hover:bg-slate-800 hover:text-white focus:outline-none focus:ring-4 focus:ring-slate-700"
        >
          {copied ? (
            <Check
              size={14}
              aria-hidden="true"
            />
          ) : (
            <Copy
              size={14}
              aria-hidden="true"
            />
          )}

          {copied
            ? "Copied"
            : "Copy"}
        </button>
      </div>

      <pre className="overflow-x-auto p-4 text-sm leading-7 text-slate-200">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default CodeBlock;