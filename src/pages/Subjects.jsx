import {
  BookOpen,
  CalendarDays,
  CheckCircle2,
  CircleDashed,
  FileText,
  GraduationCap,
  Layers3,
  Pin,
  Search,
} from "lucide-react";
import {
  useMemo,
  useState,
} from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router";

import {
  selectSubjectsOverview,
  selectSubjectsSummary,
} from "../features/subjects/subjectsSelectors";

function formatDate(dateValue) {
  if (!dateValue) {
    return "No pending deadline";
  }

  return new Date(
    `${dateValue}T12:00:00`,
  ).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function Subjects() {
  const subjects = useSelector(
    selectSubjectsOverview,
  );

  const summary = useSelector(
    selectSubjectsSummary,
  );

  const [searchQuery, setSearchQuery] =
    useState("");

  const [sortBy, setSortBy] =
    useState("workload");

  const visibleSubjects = useMemo(() => {
    const normalisedSearch =
      searchQuery
        .trim()
        .toLowerCase();

    const filteredSubjects =
      subjects.filter((subject) =>
        subject.subject
          .toLowerCase()
          .includes(normalisedSearch),
      );

    return [...filteredSubjects].sort(
      (first, second) => {
        if (sortBy === "alphabetical") {
          return first.subject.localeCompare(
            second.subject,
          );
        }

        if (sortBy === "completion") {
          return (
            second.completionRate -
              first.completionRate ||
            first.subject.localeCompare(
              second.subject,
            )
          );
        }

        if (sortBy === "pending") {
          return (
            second.pendingTasks -
              first.pendingTasks ||
            first.subject.localeCompare(
              second.subject,
            )
          );
        }

        return (
          second.totalResources -
            first.totalResources ||
          first.subject.localeCompare(
            second.subject,
          )
        );
      },
    );
  }, [
    subjects,
    searchQuery,
    sortBy,
  ]);

  const summaryCards = [
    {
      label: "Subjects",
      value: summary.totalSubjects,
      helper: "Active study areas",
      icon: GraduationCap,
      iconClass:
        "bg-blue-50 text-blue-600",
    },
    {
      label: "Tasks",
      value: summary.totalTasks,
      helper: `${summary.completedTasks} completed`,
      icon: CheckCircle2,
      iconClass:
        "bg-green-50 text-green-600",
    },
    {
      label: "Notes",
      value: summary.totalNotes,
      helper: "Saved study notes",
      icon: FileText,
      iconClass:
        "bg-indigo-50 text-indigo-600",
    },
    {
      label: "Completion",
      value: `${summary.overallCompletion}%`,
      helper: "Across all subjects",
      icon: Layers3,
      iconClass:
        "bg-amber-50 text-amber-600",
    },
  ];

  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-blue-600">
          Study organisation
        </p>

        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
          Subjects
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
          View task progress, notes and upcoming
          deadlines across your subjects.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {summaryCards.map((card) => {
          const Icon = card.icon;

          return (
            <article
              key={card.label}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm text-slate-500">
                    {card.label}
                  </p>

                  <p className="mt-1 text-2xl font-bold text-slate-900">
                    {card.value}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {card.helper}
                  </p>
                </div>

                <div
                  className={[
                    "flex size-10 shrink-0 items-center justify-center rounded-xl",
                    card.iconClass,
                  ].join(" ")}
                >
                  <Icon size={20} />
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="grid gap-3 sm:grid-cols-[1fr_190px]">
          <label className="relative">
            <span className="sr-only">
              Search subjects
            </span>

            <Search
              size={18}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(
                  event.target.value,
                );
              }}
              placeholder="Search subjects..."
              className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />
          </label>

          <select
            aria-label="Sort subjects"
            value={sortBy}
            onChange={(event) => {
              setSortBy(event.target.value);
            }}
            className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          >
            <option value="workload">
              Most resources
            </option>

            <option value="completion">
              Highest completion
            </option>

            <option value="pending">
              Most pending
            </option>

            <option value="alphabetical">
              Alphabetical
            </option>
          </select>
        </div>

        <p className="mt-3 text-xs text-slate-500">
          Showing {visibleSubjects.length} subject
          {visibleSubjects.length === 1 ? "" : "s"}
        </p>
      </div>

      {visibleSubjects.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visibleSubjects.map((subject) => (
            <article
              key={subject.subject}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md"
            >
              <div className="flex items-start gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <BookOpen size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <h2 className="truncate font-bold text-slate-900">
                    {subject.subject}
                  </h2>

                  <p className="mt-1 text-xs text-slate-500">
                    {subject.totalResources} resource
                    {subject.totalResources === 1
                      ? ""
                      : "s"}
                  </p>
                </div>

                <span className="shrink-0 text-sm font-bold text-blue-600">
                  {subject.completionRate}%
                </span>
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-600">
                    Task progress
                  </span>

                  <span className="text-slate-500">
                    {subject.completedTasks}/
                    {subject.taskCount}
                  </span>
                </div>

                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all"
                    style={{
                      width: `${subject.completionRate}%`,
                    }}
                  />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-slate-50 p-3">
                  <div className="flex items-center gap-2 text-slate-500">
                    <CircleDashed size={15} />

                    <span className="text-xs">
                      Pending
                    </span>
                  </div>

                  <p className="mt-1 text-xl font-bold text-slate-900">
                    {subject.pendingTasks}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-3">
                  <div className="flex items-center gap-2 text-slate-500">
                    <FileText size={15} />

                    <span className="text-xs">
                      Notes
                    </span>
                  </div>

                  <p className="mt-1 text-xl font-bold text-slate-900">
                    {subject.noteCount}
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-2 text-xs text-slate-500">
                <div className="flex items-center gap-2">
                  <CalendarDays
                    size={15}
                    className="shrink-0"
                  />

                  <span>
                    Next deadline:{" "}
                    <span className="font-medium text-slate-700">
                      {formatDate(
                        subject.nextDueDate,
                      )}
                    </span>
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Pin
                    size={15}
                    className="shrink-0"
                  />

                  <span>
                    {subject.pinnedNotes} pinned note
                    {subject.pinnedNotes === 1
                      ? ""
                      : "s"}
                  </span>
                </div>
              </div>

              <div className="mt-auto grid grid-cols-2 gap-2 border-t border-slate-100 pt-4">
                <Link
                  to="/tasks"
                  className="flex h-9 items-center justify-center rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                >
                  View Tasks
                </Link>

                <Link
                  to="/notes"
                  className="flex h-9 items-center justify-center rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                >
                  View Notes
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
            <GraduationCap size={24} />
          </div>

          <h2 className="mt-4 font-semibold text-slate-900">
            No subjects found
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Add tasks or notes to create subject activity.
          </p>
        </div>
      )}
    </section>
  );
}

export default Subjects;