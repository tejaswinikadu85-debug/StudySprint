import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Lightbulb,
  LoaderCircle,
  RefreshCw,
} from "lucide-react";
import {
  useEffect,
} from "react";
import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  fetchStudyTips,
  selectActiveStudyTip,
  selectActiveStudyTipPosition,
  selectStudyTipsError,
  selectStudyTipsStatus,
  showNextStudyTip,
  showPreviousStudyTip,
} from "../../features/studyTips/studyTipsSlice";

function StudyTipCard() {
  const dispatch = useDispatch();

  const status = useSelector(
    selectStudyTipsStatus,
  );

  const error = useSelector(
    selectStudyTipsError,
  );

  const activeTip = useSelector(
    selectActiveStudyTip,
  );

  const position = useSelector(
    selectActiveStudyTipPosition,
  );

  useEffect(() => {
    if (status === "idle") {
      dispatch(
        fetchStudyTips(),
      );
    }
  }, [
    dispatch,
    status,
  ]);

  function handleRetry() {
    dispatch(
      fetchStudyTips(),
    );
  }

  if (
    status === "idle" ||
    status === "loading"
  ) {
    return (
      <article className="rounded-2xl border border-blue-100 bg-blue-50 p-5 shadow-sm">
        <div className="flex min-h-40 flex-col items-center justify-center text-center">
          <LoaderCircle
            size={28}
            className="animate-spin text-blue-600"
            aria-hidden="true"
          />

          <p className="mt-3 text-sm font-semibold text-slate-800">
            Loading study tip
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Preparing a helpful study suggestion.
          </p>
        </div>
      </article>
    );
  }

  if (status === "failed") {
    return (
      <article className="rounded-2xl border border-red-200 bg-red-50 p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-red-600">
            <AlertCircle
              size={20}
              aria-hidden="true"
            />
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="font-bold text-slate-900">
              Study tip unavailable
            </h2>

            <p className="mt-1 text-sm leading-6 text-slate-600">
              {error}
            </p>

            <button
              type="button"
              onClick={handleRetry}
              className="mt-4 inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-red-200 bg-white px-3 text-xs font-semibold text-red-700 transition hover:bg-red-100 focus:outline-none focus:ring-4 focus:ring-red-100"
            >
              <RefreshCw
                size={15}
                aria-hidden="true"
              />

              Try Again
            </button>
          </div>
        </div>
      </article>
    );
  }

  if (!activeTip) {
    return null;
  }

  return (
    <article className="rounded-2xl border border-blue-100 bg-blue-50 p-5 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600">
          <Lightbulb
            size={20}
            aria-hidden="true"
          />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            Study tip
          </p>

          <h2 className="mt-1 font-bold text-slate-900">
            {activeTip.title}
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            {activeTip.content}
          </p>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-blue-100 pt-4">
        <p className="text-xs font-medium text-slate-500">
          Tip {position.current} of{" "}
          {position.total}
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              dispatch(
                showPreviousStudyTip(),
              );
            }}
            aria-label="Show previous study tip"
            className="flex size-9 items-center justify-center rounded-lg border border-blue-200 bg-white text-blue-700 transition hover:bg-blue-100 focus:outline-none focus:ring-4 focus:ring-blue-100"
          >
            <ArrowLeft
              size={16}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => {
              dispatch(
                showNextStudyTip(),
              );
            }}
            aria-label="Show next study tip"
            className="flex size-9 items-center justify-center rounded-lg bg-blue-600 text-white transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
          >
            <ArrowRight
              size={16}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </article>
  );
}

export default StudyTipCard;