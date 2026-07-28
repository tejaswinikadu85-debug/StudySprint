import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  CircleDashed,
  ListTodo,
  Plus,
  TrendingUp,
} from "lucide-react";
import { useSelector } from "react-redux";
import { Link } from "react-router";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import StudyTipCard from "../components/dashboard/StudyTipCard";
import {
  selectSubjectProgress,
  selectTaskCompletionRate,
  selectTaskSummary,
  selectUpcomingTasks,
} from "../features/tasks/tasksSlice";

const completionColours = [
  "#2563eb",
  "#e2e8f0",
];

function formatDueDate(dateValue) {
  if (!dateValue) {
    return "No due date";
  }

  const date = new Date(
    `${dateValue}T12:00:00`,
  );

  if (
    Number.isNaN(
      date.getTime(),
    )
  ) {
    return "Invalid date";
  }

  return date.toLocaleDateString(
    "en-GB",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    },
  );
}

function getDueStatus(task) {
  if (!task.dueDate) {
    return {
      label: "No due date",
      className:
        "bg-slate-100 text-slate-600",
    };
  }

  const today = new Date();

  today.setHours(
    0,
    0,
    0,
    0,
  );

  const dueDate = new Date(
    `${task.dueDate}T00:00:00`,
  );

  if (
    Number.isNaN(
      dueDate.getTime(),
    )
  ) {
    return {
      label: "Invalid date",
      className:
        "bg-slate-100 text-slate-600",
    };
  }

  const difference =
    dueDate.getTime() -
    today.getTime();

  const daysRemaining =
    Math.round(
      difference /
        (1000 *
          60 *
          60 *
          24),
    );

  if (daysRemaining < 0) {
    return {
      label: "Overdue",
      className:
        "bg-red-50 text-red-700",
    };
  }

  if (daysRemaining === 0) {
    return {
      label: "Due today",
      className:
        "bg-amber-50 text-amber-700",
    };
  }

  if (daysRemaining === 1) {
    return {
      label: "Due tomorrow",
      className:
        "bg-blue-50 text-blue-700",
    };
  }

  return {
    label: `${daysRemaining} days left`,
    className:
      "bg-slate-100 text-slate-600",
  };
}

function Dashboard() {
  const summary = useSelector(
    selectTaskSummary,
  );

  const completionRate =
    useSelector(
      selectTaskCompletionRate,
    );

  const upcomingTasks =
    useSelector(
      selectUpcomingTasks,
    );

  const subjectProgress =
    useSelector(
      selectSubjectProgress,
    );

  const completionChartData = [
    {
      name: "Completed",
      value: summary.completed,
    },
    {
      name: "Pending",
      value: summary.pending,
    },
  ];

  const summaryCards = [
    {
      label: "Total tasks",
      value: summary.total,
      helper: "All study tasks",
      icon: ListTodo,
      iconClass:
        "bg-blue-50 text-blue-600",
    },
    {
      label: "Pending",
      value: summary.pending,
      helper:
        "Still to complete",
      icon: CircleDashed,
      iconClass:
        "bg-amber-50 text-amber-600",
    },
    {
      label: "Completed",
      value:
        summary.completed,
      helper: `${completionRate}% completion`,
      icon: CheckCircle2,
      iconClass:
        "bg-green-50 text-green-600",
    },
    {
      label: "Overdue",
      value: summary.overdue,
      helper:
        summary.overdue === 0
          ? "Everything on track"
          : "Needs attention",
      icon: AlertTriangle,
      iconClass:
        "bg-red-50 text-red-600",
    },
  ];

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-blue-600">
            Study overview
          </p>

          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Welcome back
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Review your study progress, upcoming deadlines and completed
            work.
          </p>
        </div>

        <Link
          to="/tasks"
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
        >
          <Plus
            size={18}
            aria-hidden="true"
          />

          Manage Tasks
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {summaryCards.map(
          (card) => {
            const Icon =
              card.icon;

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
                    <Icon
                      size={20}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </article>
            );
          },
        )}
      </div>

      <StudyTipCard />

      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div>
            <h2 className="font-bold text-slate-900">
              Task completion
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Overall completion progress
            </p>
          </div>

          {summary.total > 0 ? (
            <>
              <div className="relative mx-auto mt-4 h-52 w-full max-w-xs">
                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >
                  <PieChart accessibilityLayer>
                    <Pie
                      data={
                        completionChartData
                      }
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={65}
                      outerRadius={88}
                      paddingAngle={3}
                      stroke="none"
                    >
                      {completionChartData.map(
                        (
                          item,
                          index,
                        ) => (
                          <Cell
                            key={
                              item.name
                            }
                            fill={
                              completionColours[
                                index
                              ]
                            }
                          />
                        ),
                      )}
                    </Pie>

                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>

                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold text-slate-900">
                    {
                      completionRate
                    }
                    %
                  </span>

                  <span className="text-xs text-slate-500">
                    completed
                  </span>
                </div>
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-center gap-5 text-xs">
                <div className="flex items-center gap-2 text-slate-600">
                  <span
                    className="size-2.5 rounded-full bg-blue-600"
                    aria-hidden="true"
                  />

                  Completed (
                  {summary.completed})
                </div>

                <div className="flex items-center gap-2 text-slate-600">
                  <span
                    className="size-2.5 rounded-full bg-slate-200"
                    aria-hidden="true"
                  />

                  Pending (
                  {summary.pending})
                </div>
              </div>
            </>
          ) : (
            <div className="flex min-h-64 flex-col items-center justify-center text-center">
              <ListTodo
                size={30}
                className="text-slate-300"
                aria-hidden="true"
              />

              <p className="mt-3 text-sm font-medium text-slate-700">
                No task data yet
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Add tasks to see your completion chart.
              </p>
            </div>
          )}
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div>
            <h2 className="font-bold text-slate-900">
              Subject progress
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Completion percentage for each subject
            </p>
          </div>

          {subjectProgress.length >
          0 ? (
            <div className="mt-5 h-72 w-full">
              <ResponsiveContainer
                width="100%"
                height="100%"
              >
                <BarChart
                  accessibilityLayer
                  data={
                    subjectProgress
                  }
                  margin={{
                    top: 5,
                    right: 5,
                    left: -20,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#e2e8f0"
                  />

                  <XAxis
                    dataKey="subject"
                    tick={{
                      fontSize: 11,
                      fill: "#64748b",
                    }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(
                      value,
                    ) =>
                      value.length >
                      10
                        ? `${value.slice(
                            0,
                            10,
                          )}…`
                        : value
                    }
                  />

                  <YAxis
                    domain={[0, 100]}
                    tick={{
                      fontSize: 11,
                      fill: "#64748b",
                    }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(
                      value,
                    ) =>
                      `${value}%`
                    }
                  />

                  <Tooltip
                    formatter={(
                      value,
                    ) => [
                      `${value}%`,
                      "Completed",
                    ]}
                  />

                  <Bar
                    dataKey="percentage"
                    fill="#2563eb"
                    radius={[
                      6,
                      6,
                      0,
                      0,
                    ]}
                    maxBarSize={48}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex h-72 flex-col items-center justify-center text-center">
              <BookOpen
                size={30}
                className="text-slate-300"
                aria-hidden="true"
              />

              <p className="mt-3 text-sm font-medium text-slate-700">
                No subjects found
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Add tasks to see subject progress.
              </p>
            </div>
          )}
        </article>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4">
            <div>
              <h2 className="font-bold text-slate-900">
                Upcoming tasks
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Your closest pending deadlines
              </p>
            </div>

            <Link
              to="/tasks"
              className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-blue-600 hover:underline focus:outline-none focus:ring-4 focus:ring-blue-100"
            >
              View all

              <ArrowRight
                size={16}
                aria-hidden="true"
              />
            </Link>
          </div>

          {upcomingTasks.length >
          0 ? (
            <div className="divide-y divide-slate-100">
              {upcomingTasks.map(
                (task) => {
                  const dueStatus =
                    getDueStatus(
                      task,
                    );

                  return (
                    <div
                      key={task.id}
                      className="flex flex-col gap-3 px-5 py-4 transition hover:bg-slate-50 sm:flex-row sm:items-center"
                    >
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <BookOpen
                          size={19}
                          aria-hidden="true"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-slate-900">
                          {task.title}
                        </p>

                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                          <span>
                            {
                              task.subject
                            }
                          </span>

                          <span className="inline-flex items-center gap-1">
                            <CalendarDays
                              size={13}
                              aria-hidden="true"
                            />

                            {formatDueDate(
                              task.dueDate,
                            )}
                          </span>
                        </div>
                      </div>

                      <span
                        className={[
                          "w-fit shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold",
                          dueStatus.className,
                        ].join(" ")}
                      >
                        {
                          dueStatus.label
                        }
                      </span>
                    </div>
                  );
                },
              )}
            </div>
          ) : (
            <div className="px-6 py-12 text-center">
              <CheckCircle2
                size={32}
                className="mx-auto text-green-500"
                aria-hidden="true"
              />

              <h3 className="mt-3 font-semibold text-slate-900">
                Everything is complete
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                You have no pending tasks.
              </p>
            </div>
          )}
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <TrendingUp
                size={20}
                aria-hidden="true"
              />
            </div>

            <div>
              <h2 className="font-bold text-slate-900">
                Study progress
              </h2>

              <p className="text-sm text-slate-500">
                Subject breakdown
              </p>
            </div>
          </div>

          {subjectProgress.length >
          0 ? (
            <div className="mt-5 space-y-4">
              {subjectProgress
                .slice(0, 5)
                .map(
                  (subject) => (
                    <div
                      key={
                        subject.subject
                      }
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="truncate text-sm font-medium text-slate-700">
                          {
                            subject.subject
                          }
                        </span>

                        <span className="shrink-0 text-xs font-semibold text-slate-500">
                          {
                            subject.completed
                          }
                          /
                          {
                            subject.total
                          }
                        </span>
                      </div>

                      <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-blue-600 transition-all"
                          style={{
                            width: `${subject.percentage}%`,
                          }}
                        />
                      </div>
                    </div>
                  ),
                )}
            </div>
          ) : (
            <div className="mt-5 rounded-xl bg-slate-50 p-5 text-center">
              <BookOpen
                size={26}
                className="mx-auto text-slate-300"
                aria-hidden="true"
              />

              <p className="mt-3 text-sm text-slate-500">
                Add tasks to see subject progress.
              </p>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}

export default Dashboard;