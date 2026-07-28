import {
  CalendarDays,
  CheckCircle2,
  LayoutGrid,
  Lightbulb,
  RotateCcw,
  Settings2,
  Trash2,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  useDispatch,
  useSelector,
} from "react-redux";

import { clearStudyData } from "../app/appActions";
import {
  resetSettings,
  selectSettings,
  setCompactTaskCards,
  setShowMotivation,
  setWeekStartsOn,
} from "../features/settings/settingsSlice";

function Settings() {
  const dispatch = useDispatch();

  const settings = useSelector(
    selectSettings,
  );

  function handleReset() {
    const confirmed =
      window.confirm(
        "Reset all StudySprint preferences to their defaults?",
      );

    if (!confirmed) {
      return;
    }

    dispatch(
      resetSettings(),
    );

    toast.success(
      "Settings restored to defaults.",
    );
  }

  function handleClearStudyData() {
    const confirmed =
      window.confirm(
        "Delete all StudySprint tasks and notes and reset your settings? This action cannot be undone.",
      );

    if (!confirmed) {
      return;
    }

    dispatch(
      clearStudyData(),
    );

    toast.success(
      "Study data cleared.",
    );
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-blue-600">
            Application preferences
          </p>

          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Settings
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Personalise how StudySprint displays your study tasks and
            calendar.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
          <CheckCircle2
            size={15}
            aria-hidden="true"
          />

          Saved automatically
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <article className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-start gap-3 border-b border-slate-200 px-5 py-4">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <CalendarDays
                  size={20}
                  aria-hidden="true"
                />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Calendar preferences
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Choose the first day shown in the calendar.
                </p>
              </div>
            </div>

            <div className="p-5">
              <label
                htmlFor="week-start"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Week starts on
              </label>

              <select
                id="week-start"
                value={
                  settings.weekStartsOn
                }
                onChange={(event) => {
                  dispatch(
                    setWeekStartsOn(
                      event.target.value,
                    ),
                  );
                }}
                className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              >
                <option value="monday">
                  Monday
                </option>

                <option value="sunday">
                  Sunday
                </option>
              </select>
            </div>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-start gap-3 border-b border-slate-200 px-5 py-4">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <LayoutGrid
                  size={20}
                  aria-hidden="true"
                />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Task appearance
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Control the spacing used by task cards.
                </p>
              </div>
            </div>

            <label className="flex cursor-pointer items-start justify-between gap-4 p-5">
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Compact task cards
                </p>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Reduce card spacing and hide task descriptions.
                </p>
              </div>

              <input
                type="checkbox"
                checked={
                  settings.compactTaskCards
                }
                onChange={(event) => {
                  dispatch(
                    setCompactTaskCards(
                      event.target.checked,
                    ),
                  );
                }}
                className="mt-1 size-4 shrink-0 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
            </label>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-start gap-3 border-b border-slate-200 px-5 py-4">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <Lightbulb
                  size={20}
                  aria-hidden="true"
                />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Motivation
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Control the study reminder shown in the sidebar.
                </p>
              </div>
            </div>

            <label className="flex cursor-pointer items-start justify-between gap-4 p-5">
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Show motivational reminder
                </p>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Display the “Keep learning” card beneath the
                  navigation.
                </p>
              </div>

              <input
                type="checkbox"
                checked={
                  settings.showMotivation
                }
                onChange={(event) => {
                  dispatch(
                    setShowMotivation(
                      event.target.checked,
                    ),
                  );
                }}
                className="mt-1 size-4 shrink-0 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
            </label>
          </article>
        </div>

        <aside className="space-y-4">
          <article className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-white text-blue-600">
                <Settings2
                  size={20}
                  aria-hidden="true"
                />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Current preferences
                </h2>

                <p className="text-xs text-slate-500">
                  Stored in Redux
                </p>
              </div>
            </div>

            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-slate-600">
                  Week starts
                </dt>

                <dd className="font-semibold capitalize text-slate-900">
                  {settings.weekStartsOn}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3">
                <dt className="text-slate-600">
                  Task cards
                </dt>

                <dd className="font-semibold text-slate-900">
                  {settings.compactTaskCards
                    ? "Compact"
                    : "Comfortable"}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3">
                <dt className="text-slate-600">
                  Motivation card
                </dt>

                <dd className="font-semibold text-slate-900">
                  {settings.showMotivation
                    ? "Visible"
                    : "Hidden"}
                </dd>
              </div>
            </dl>
          </article>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-100"
          >
            <RotateCcw
              size={17}
              aria-hidden="true"
            />

            Restore Defaults
          </button>
        </aside>
      </div>

      <article className="rounded-2xl border border-red-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <Trash2
                size={20}
                aria-hidden="true"
              />
            </div>

            <div>
              <h2 className="font-bold text-slate-900">
                Clear study data
              </h2>

              <p className="mt-1 max-w-xl text-sm leading-6 text-slate-500">
                Permanently remove all tasks and notes and restore
                application preferences to their default values.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={
              handleClearStudyData
            }
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 text-sm font-semibold text-red-700 transition hover:border-red-300 hover:bg-red-100 focus:outline-none focus:ring-4 focus:ring-red-100"
          >
            <Trash2
              size={17}
              aria-hidden="true"
            />

            Clear All Data
          </button>
        </div>
      </article>
    </section>
  );
}

export default Settings;