import {
  BookOpen,
  CalendarDays,
  Check,
  Circle,
  Pencil,
  Trash2,
} from "lucide-react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";

import {
  deleteTask,
  toggleTask,
} from "../../features/tasks/tasksSlice";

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

function formatDueDate(dateValue) {
  if (!dateValue) {
    return "No due date";
  }

  const date = new Date(
    `${dateValue}T12:00:00`,
  );

  if (Number.isNaN(date.getTime())) {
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

function isTaskOverdue(task) {
  if (
    task.completed ||
    !task.dueDate
  ) {
    return false;
  }

  const dueDate = new Date(
    `${task.dueDate}T23:59:59`,
  );

  if (
    Number.isNaN(
      dueDate.getTime(),
    )
  ) {
    return false;
  }

  return dueDate < new Date();
}

function TaskCard({
  task,
  compact = false,
  onEdit,
}) {
  const dispatch = useDispatch();

  const priority =
    priorityStyles[task.priority] ??
    priorityStyles.medium;

  const overdue =
    isTaskOverdue(task);

  function handleToggle() {
    dispatch(
      toggleTask(task.id),
    );

    toast.success(
      task.completed
        ? "Task marked as pending."
        : "Task completed!",
    );
  }

  function handleDelete() {
    const confirmed =
      window.confirm(
        `Delete "${task.title}"?`,
      );

    if (!confirmed) {
      return;
    }

    dispatch(
      deleteTask(task.id),
    );

    toast.success(
      "Task deleted.",
    );
  }

  function handleEdit() {
    if (
      typeof onEdit === "function"
    ) {
      onEdit(task);
    }
  }

  return (
    <article
      className={[
        "rounded-2xl border bg-white shadow-sm transition",
        compact ? "p-4" : "p-5",
        task.completed
          ? "border-green-200 bg-green-50/30"
          : "border-slate-200 hover:border-blue-200 hover:shadow-md",
      ].join(" ")}
    >
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={handleToggle}
          aria-pressed={
            task.completed
          }
          aria-label={
            task.completed
              ? `Mark ${task.title} as pending`
              : `Complete ${task.title}`
          }
          className={[
            "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border transition",
            "focus:outline-none focus:ring-4 focus:ring-blue-100",
            task.completed
              ? "border-green-600 bg-green-600 text-white"
              : "border-slate-300 bg-white text-slate-400 hover:border-blue-500 hover:text-blue-600",
          ].join(" ")}
        >
          {task.completed ? (
            <Check
              size={17}
              strokeWidth={2.5}
              aria-hidden="true"
            />
          ) : (
            <Circle
              size={17}
              aria-hidden="true"
            />
          )}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <h2
                className={[
                  "break-words font-semibold",
                  task.completed
                    ? "text-slate-500 line-through"
                    : "text-slate-900",
                ].join(" ")}
              >
                {task.title}
              </h2>

              {task.description &&
                !compact && (
                  <p className="mt-1 line-clamp-2 break-words text-sm leading-6 text-slate-600">
                    {
                      task.description
                    }
                  </p>
                )}
            </div>

            <span
              className={[
                "shrink-0 rounded-full border px-2.5 py-1 text-xs font-semibold",
                priority.className,
              ].join(" ")}
            >
              {priority.label}
            </span>
          </div>

          <div
            className={[
              "flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500",
              compact
                ? "mt-3"
                : "mt-4",
            ].join(" ")}
          >
            <span className="inline-flex items-center gap-1.5">
              <BookOpen
                size={15}
                aria-hidden="true"
              />

              {task.subject}
            </span>

            <span
              className={[
                "inline-flex items-center gap-1.5",
                overdue
                  ? "font-semibold text-red-600"
                  : "",
              ].join(" ")}
            >
              <CalendarDays
                size={15}
                aria-hidden="true"
              />

              {overdue
                ? "Overdue · "
                : "Due · "}

              {formatDueDate(
                task.dueDate,
              )}
            </span>
          </div>

          <div
            className={[
              "flex items-center justify-end gap-2 border-t border-slate-100 pt-3",
              compact
                ? "mt-3"
                : "mt-4",
            ].join(" ")}
          >
            <button
              type="button"
              onClick={handleEdit}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold text-slate-600 transition hover:bg-blue-50 hover:text-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-100"
            >
              <Pencil
                size={15}
                aria-hidden="true"
              />

              Edit
            </button>

            <button
              type="button"
              onClick={handleDelete}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold text-slate-600 transition hover:bg-red-50 hover:text-red-600 focus:outline-none focus:ring-4 focus:ring-red-100"
            >
              <Trash2
                size={15}
                aria-hidden="true"
              />

              Delete
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default TaskCard;