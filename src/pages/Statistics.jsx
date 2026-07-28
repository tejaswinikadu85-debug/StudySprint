import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  CircleDashed,
  ListTodo,
  TrendingUp,
} from "lucide-react";
import {
  useSelector,
} from "react-redux";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  selectPriorityStatistics,
  selectStatisticsOverview,
  selectSubjectProgress,
  selectWeeklyCompletions,
} from "../features/tasks/tasksSlice";

const priorityColours = {
  high: "#ef4444",
  medium: "#f59e0b",
  low: "#22c55e",
};

function Statistics() {
  const overview = useSelector(
    selectStatisticsOverview,
  );

  const priorityStatistics =
    useSelector(
      selectPriorityStatistics,
    );

  const weeklyCompletions =
    useSelector(
      selectWeeklyCompletions,
    );

  const subjectProgress =
    useSelector(
      selectSubjectProgress,
    );

  const hasPriorityData =
    priorityStatistics.some(
      (item) => item.value > 0,
    );

  const maximumSubjectTasks =
    Math.max(
      ...subjectProgress.map(
        (subject) =>
          subject.total,
      ),
      1,
    );

  const summaryCards = [
    {
      label: "Total tasks",
      value: overview.total,
      helper:
        "All recorded tasks",
      icon: ListTodo,
      className:
        "bg-blue-50 text-blue-600",
    },
    {
      label: "Completion rate",
      value: `${overview.completionRate}%`,
      helper: `${overview.completed} completed`,
      icon: TrendingUp,
      className:
        "bg-green-50 text-green-600",
    },
    {
      label:
        "Completed this week",
      value:
        overview.completedThisWeek,
      helper:
        "Last seven days",
      icon: CheckCircle2,
      className:
        "bg-indigo-50 text-indigo-600",
    },
    {
      label:
        "High priority pending",
      value:
        overview.highPriorityPending,
      helper:
        overview.highPriorityPending ===
        0
          ? "Nothing urgent"
          : "Needs attention",
      icon: AlertTriangle,
      className:
        "bg-red-50 text-red-600",
    },
  ];

  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-blue-600">
          Study analytics
        </p>

        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
          Statistics
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
          Understand your task
          completion, study workload
          and progress across subjects.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {summaryCards.map(
          (card) => {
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
                      card.className,
                    ].join(" ")}
                  >
                    <Icon size={20} />
                  </div>
                </div>
              </article>
            );
          },
        )}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div>
            <h2 className="font-bold text-slate-900">
              Weekly completions
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Tasks completed during
              the last seven days
            </p>
          </div>

          <div className="mt-5 h-72 w-full">
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <BarChart
                accessibilityLayer
                data={
                  weeklyCompletions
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
                  dataKey="day"
                  tick={{
                    fontSize: 12,
                    fill: "#64748b",
                  }}
                  tickLine={false}
                  axisLine={false}
                />

                <YAxis
                  allowDecimals={false}
                  tick={{
                    fontSize: 12,
                    fill: "#64748b",
                  }}
                  tickLine={false}
                  axisLine={false}
                />

                <Tooltip
                  labelFormatter={(
                    label,
                    payload,
                  ) => {
                    const item =
                      payload?.[0]
                        ?.payload;

                    return item
                      ? `${label}, ${item.date}`
                      : label;
                  }}
                  formatter={(
                    value,
                  ) => [
                    value,
                    "Completed tasks",
                  ]}
                />

                <Bar
                  dataKey="completed"
                  name="Completed tasks"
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
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div>
            <h2 className="font-bold text-slate-900">
              Priority distribution
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Tasks grouped by
              priority level
            </p>
          </div>

          {hasPriorityData ? (
            <div className="mt-4 h-72 w-full">
              <ResponsiveContainer
                width="100%"
                height="100%"
              >
                <PieChart
                  accessibilityLayer
                >
                  <Pie
                    data={
                      priorityStatistics
                    }
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="46%"
                    innerRadius={55}
                    outerRadius={90}
                    paddingAngle={3}
                    stroke="none"
                  >
                    {priorityStatistics.map(
                      (item) => (
                        <Cell
                          key={item.key}
                          fill={
                            priorityColours[
                              item.key
                            ]
                          }
                        />
                      ),
                    )}
                  </Pie>

                  <Tooltip
                    formatter={(
                      value,
                    ) => [
                      value,
                      "Tasks",
                    ]}
                  />

                  <Legend
                    verticalAlign="bottom"
                    iconType="circle"
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex h-72 flex-col items-center justify-center text-center">
              <BarChart3
                size={32}
                className="text-slate-300"
              />

              <p className="mt-3 text-sm font-medium text-slate-700">
                No priority data
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Add tasks to see this
                chart.
              </p>
            </div>
          )}
        </article>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <article className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="font-bold text-slate-900">
              Subject performance
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Completion progress for
              every subject
            </p>
          </div>

          {subjectProgress.length >
          0 ? (
            <div className="divide-y divide-slate-100">
              {subjectProgress.map(
                (subject) => (
                  <div
                    key={
                      subject.subject
                    }
                    className="px-5 py-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {
                            subject.subject
                          }
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {
                            subject.completed
                          }{" "}
                          completed ·{" "}
                          {
                            subject.pending
                          }{" "}
                          pending
                        </p>
                      </div>

                      <span className="text-sm font-bold text-blue-600">
                        {
                          subject.percentage
                        }
                        %
                      </span>
                    </div>

                    <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-100">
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
            <div className="px-6 py-12 text-center">
              <CircleDashed
                size={30}
                className="mx-auto text-slate-300"
              />

              <p className="mt-3 text-sm font-medium text-slate-700">
                No subject data
              </p>
            </div>
          )}
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-bold text-slate-900">
            Workload by subject
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Relative number of tasks
            in each subject
          </p>

          {subjectProgress.length >
          0 ? (
            <div className="mt-5 space-y-4">
              {subjectProgress.map(
                (subject) => {
                  const workloadPercentage =
                    Math.round(
                      (subject.total /
                        maximumSubjectTasks) *
                        100,
                    );

                  return (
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
                            subject.total
                          }{" "}
                          task
                          {subject.total ===
                          1
                            ? ""
                            : "s"}
                        </span>
                      </div>

                      <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-indigo-500 transition-all"
                          style={{
                            width: `${workloadPercentage}%`,
                          }}
                        />
                      </div>
                    </div>
                  );
                },
              )}
            </div>
          ) : (
            <p className="mt-5 text-sm text-slate-500">
              Add tasks to compare
              subject workloads.
            </p>
          )}
        </article>
      </div>
    </section>
  );
}

export default Statistics;