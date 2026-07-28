import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Circle,
  ListTodo,
} from "lucide-react";
import {
  useMemo,
  useState,
} from "react";
import toast from "react-hot-toast";
import {
  useDispatch,
  useSelector,
} from "react-redux";
import { Link } from "react-router";

import { selectWeekStartsOn } from "../features/settings/settingsSlice";
import {
  selectTaskDateSummary,
  selectTasksByDate,
  toggleTask,
} from "../features/tasks/tasksSlice";

const mondayWeekDays = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
];

const sundayWeekDays = [
  "Sun",
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
];

const priorityStyles = {
  high: {
    label: "High",
    className:
      "border-red-200 bg-red-50 text-red-700",
  },

  medium: {
    label: "Medium",
    className:
      "border-amber-200 bg-amber-50 text-amber-700",
  },

  low: {
    label: "Low",
    className:
      "border-green-200 bg-green-50 text-green-700",
  },
};

function getDateKey(date) {
  const year =
    date.getFullYear();

  const month = String(
    date.getMonth() + 1,
  ).padStart(2, "0");

  const day = String(
    date.getDate(),
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getMonthDays(
  monthDate,
  weekStartsOn,
) {
  const year =
    monthDate.getFullYear();

  const month =
    monthDate.getMonth();

  const firstDay = new Date(
    year,
    month,
    1,
  );

  /*
    JavaScript uses:
    Sunday = 0
    Monday = 1

    For Sunday-first calendars, the native day value
    is already the correct offset.

    For Monday-first calendars, Sunday must move to
    the final column.
  */
  const gridOffset =
    weekStartsOn === "sunday"
      ? firstDay.getDay()
      : (firstDay.getDay() + 6) %
        7;

  const gridStart = new Date(
    year,
    month,
    1 - gridOffset,
  );

  return Array.from(
    {
      length: 42,
    },
    (_, index) => {
      const date = new Date(
        gridStart,
      );

      date.setDate(
        gridStart.getDate() +
          index,
      );

      return {
        date,
        dateKey:
          getDateKey(date),

        isCurrentMonth:
          date.getMonth() ===
          month,
      };
    },
  );
}

function formatMonth(monthDate) {
  return monthDate.toLocaleDateString(
    "en-GB",
    {
      month: "long",
      year: "numeric",
    },
  );
}

function formatSelectedDate(
  dateKey,
) {
  return new Date(
    `${dateKey}T12:00:00`,
  ).toLocaleDateString(
    "en-GB",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    },
  );
}

function Calendar() {
  const dispatch = useDispatch();

  const weekStartsOn =
    useSelector(
      selectWeekStartsOn,
    );

  const weekDays =
    weekStartsOn === "sunday"
      ? sundayWeekDays
      : mondayWeekDays;

  const today = useMemo(
    () => new Date(),
    [],
  );

  const todayKey = useMemo(
    () => getDateKey(today),
    [today],
  );

  const [
    displayedMonth,
    setDisplayedMonth,
  ] = useState(
    () =>
      new Date(
        today.getFullYear(),
        today.getMonth(),
        1,
      ),
  );

  const [
    selectedDate,
    setSelectedDate,
  ] = useState(todayKey);

  const taskDateSummary =
    useSelector(
      selectTaskDateSummary,
    );

  const selectedTasks =
    useSelector((state) =>
      selectTasksByDate(
        state,
        selectedDate,
      ),
    );

  const calendarDays =
    useMemo(
      () =>
        getMonthDays(
          displayedMonth,
          weekStartsOn,
        ),
      [
        displayedMonth,
        weekStartsOn,
      ],
    );

  const selectedSummary =
    taskDateSummary[
      selectedDate
    ] ?? {
      total: 0,
      completed: 0,
      pending: 0,
    };

  function showPreviousMonth() {
    setDisplayedMonth(
      (currentMonth) =>
        new Date(
          currentMonth.getFullYear(),
          currentMonth.getMonth() -
            1,
          1,
        ),
    );
  }

  function showNextMonth() {
    setDisplayedMonth(
      (currentMonth) =>
        new Date(
          currentMonth.getFullYear(),
          currentMonth.getMonth() +
            1,
          1,
        ),
    );
  }

  function showCurrentMonth() {
    setDisplayedMonth(
      new Date(
        today.getFullYear(),
        today.getMonth(),
        1,
      ),
    );

    setSelectedDate(todayKey);
  }

  function handleSelectDate(day) {
    setSelectedDate(
      day.dateKey,
    );

    if (!day.isCurrentMonth) {
      setDisplayedMonth(
        new Date(
          day.date.getFullYear(),
          day.date.getMonth(),
          1,
        ),
      );
    }
  }

  function handleToggleTask(
    task,
  ) {
    dispatch(
      toggleTask(task.id),
    );

    toast.success(
      task.completed
        ? "Task marked as pending."
        : "Task completed!",
    );
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-blue-600">
            Study schedule
          </p>

          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Calendar
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Review upcoming deadlines and manage tasks by their due dates.
          </p>
        </div>

        <Link
          to="/tasks"
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
        >
          <ListTodo
            size={18}
            aria-hidden="true"
          />

          Manage Tasks
        </Link>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-4 sm:px-5">
            <div>
              <h2 className="font-bold text-slate-900">
                {formatMonth(
                  displayedMonth,
                )}
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Select a date to view its study tasks
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={showCurrentMonth}
                className="h-9 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-blue-100"
              >
                Today
              </button>

              <button
                type="button"
                onClick={showPreviousMonth}
                aria-label="Previous month"
                className="flex size-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-blue-100"
              >
                <ChevronLeft
                  size={18}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={showNextMonth}
                aria-label="Next month"
                className="flex size-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-blue-100"
              >
                <ChevronRight
                  size={18}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50">
            {weekDays.map((day) => (
              <div
                key={day}
                className="px-1 py-3 text-center text-xs font-semibold uppercase tracking-wider text-slate-500"
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7">
            {calendarDays.map(
              (day) => {
                const summary =
                  taskDateSummary[
                    day.dateKey
                  ];

                const isToday =
                  day.dateKey ===
                  todayKey;

                const isSelected =
                  day.dateKey ===
                  selectedDate;

                return (
                  <button
                    key={day.dateKey}
                    type="button"
                    onClick={() => {
                      handleSelectDate(
                        day,
                      );
                    }}
                    aria-pressed={
                      isSelected
                    }
                    aria-label={`${formatSelectedDate(
                      day.dateKey,
                    )}${
                      summary
                        ? `, ${summary.total} tasks`
                        : ", no tasks"
                    }`}
                    className={[
                      "relative min-h-24 border-b border-r border-slate-100 p-2 text-left transition sm:min-h-28 sm:p-3",
                      "hover:bg-blue-50/60 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500",
                      !day.isCurrentMonth
                        ? "bg-slate-50/60 text-slate-400"
                        : "bg-white text-slate-800",
                      isSelected
                        ? "z-10 bg-blue-50 ring-2 ring-inset ring-blue-500"
                        : "",
                    ].join(" ")}
                  >
                    <span
                      className={[
                        "flex size-7 items-center justify-center rounded-full text-xs font-semibold sm:size-8 sm:text-sm",
                        isToday
                          ? "bg-blue-600 text-white"
                          : "",
                      ].join(" ")}
                    >
                      {day.date.getDate()}
                    </span>

                    {summary && (
                      <div className="mt-2 space-y-1">
                        <div className="flex items-center gap-1">
                          <span className="size-1.5 rounded-full bg-blue-600" />

                          <span className="truncate text-[10px] font-medium text-slate-600 sm:text-xs">
                            {summary.total}{" "}
                            task
                            {summary.total ===
                            1
                              ? ""
                              : "s"}
                          </span>
                        </div>

                        {summary.completed >
                          0 && (
                          <div className="hidden items-center gap-1 sm:flex">
                            <span className="size-1.5 rounded-full bg-green-500" />

                            <span className="text-[10px] text-slate-500">
                              {
                                summary.completed
                              }{" "}
                              completed
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </button>
                );
              },
            )}
          </div>
        </article>

        <aside className="space-y-4">
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <CalendarDays
                  size={20}
                  aria-hidden="true"
                />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                  Selected date
                </p>

                <h2 className="mt-1 font-bold leading-6 text-slate-900">
                  {formatSelectedDate(
                    selectedDate,
                  )}
                </h2>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2">
              <div className="rounded-xl bg-slate-50 p-3 text-center">
                <p className="text-xl font-bold text-slate-900">
                  {
                    selectedSummary.total
                  }
                </p>

                <p className="mt-1 text-[11px] text-slate-500">
                  Total
                </p>
              </div>

              <div className="rounded-xl bg-amber-50 p-3 text-center">
                <p className="text-xl font-bold text-amber-700">
                  {
                    selectedSummary.pending
                  }
                </p>

                <p className="mt-1 text-[11px] text-amber-700">
                  Pending
                </p>
              </div>

              <div className="rounded-xl bg-green-50 p-3 text-center">
                <p className="text-xl font-bold text-green-700">
                  {
                    selectedSummary.completed
                  }
                </p>

                <p className="mt-1 text-[11px] text-green-700">
                  Done
                </p>
              </div>
            </div>
          </article>

          <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div>
                <h2 className="font-bold text-slate-900">
                  Tasks
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  Due on this date
                </p>
              </div>

              <Link
                to="/tasks"
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
              >
                View all

                <ArrowRight
                  size={14}
                  aria-hidden="true"
                />
              </Link>
            </div>

            {selectedTasks.length >
            0 ? (
              <div className="divide-y divide-slate-100">
                {selectedTasks.map(
                  (task) => {
                    const priority =
                      priorityStyles[
                        task.priority
                      ] ??
                      priorityStyles.medium;

                    return (
                      <div
                        key={task.id}
                        className="p-4"
                      >
                        <div className="flex items-start gap-3">
                          <button
                            type="button"
                            onClick={() => {
                              handleToggleTask(
                                task,
                              );
                            }}
                            aria-label={
                              task.completed
                                ? `Mark ${task.title} as pending`
                                : `Complete ${task.title}`
                            }
                            className={[
                              "mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border transition",
                              task.completed
                                ? "border-green-600 bg-green-600 text-white"
                                : "border-slate-300 text-slate-400 hover:border-blue-500 hover:text-blue-600",
                            ].join(" ")}
                          >
                            {task.completed ? (
                              <Check
                                size={15}
                                strokeWidth={2.5}
                                aria-hidden="true"
                              />
                            ) : (
                              <Circle
                                size={15}
                                aria-hidden="true"
                              />
                            )}
                          </button>

                          <div className="min-w-0 flex-1">
                            <p
                              className={[
                                "text-sm font-semibold text-slate-900",
                                task.completed
                                  ? "text-slate-500 line-through"
                                  : "",
                              ].join(" ")}
                            >
                              {task.title}
                            </p>

                            <div className="mt-2 flex flex-wrap items-center gap-2">
                              <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                                <BookOpen
                                  size={13}
                                  aria-hidden="true"
                                />

                                {
                                  task.subject
                                }
                              </span>

                              <span
                                className={[
                                  "rounded-full border px-2 py-0.5 text-[10px] font-semibold",
                                  priority.className,
                                ].join(" ")}
                              >
                                {
                                  priority.label
                                }
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  },
                )}
              </div>
            ) : (
              <div className="px-5 py-12 text-center">
                <CalendarDays
                  size={30}
                  className="mx-auto text-slate-300"
                  aria-hidden="true"
                />

                <h3 className="mt-3 text-sm font-semibold text-slate-800">
                  No tasks due
                </h3>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                  There are no study tasks scheduled for this date.
                </p>
              </div>
            )}
          </article>
        </aside>
      </div>
    </section>
  );
}

export default Calendar;