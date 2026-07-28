import {
  CalendarDays,
  LoaderCircle,
  X,
} from "lucide-react";
import {
  useEffect,
} from "react";
import toast from "react-hot-toast";
import {
  useForm,
} from "react-hook-form";
import {
  useDispatch,
} from "react-redux";

import {
  addTask,
  updateTask,
} from "../../features/tasks/tasksSlice";

const subjects = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "English",
  "History",
  "Geography",
  "Computer Science",
  "Other",
];

function getLocalDateKey(date) {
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

function getDefaultDueDate() {
  const date = new Date();

  date.setHours(
    12,
    0,
    0,
    0,
  );

  date.setDate(
    date.getDate() + 1,
  );

  return getLocalDateKey(date);
}

function getEmptyFormValues() {
  return {
    title: "",
    description: "",
    subject: "Mathematics",
    priority: "medium",
    dueDate:
      getDefaultDueDate(),
  };
}

function TaskFormModal({
  open,
  editingTask,
  onClose,
}) {
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    reset,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm({
    defaultValues:
      getEmptyFormValues(),

    mode: "onTouched",
  });

  useEffect(() => {
    if (!open) {
      return;
    }

    if (editingTask) {
      reset({
        title:
          editingTask.title,

        description:
          editingTask.description ??
          "",

        subject:
          editingTask.subject,

        priority:
          editingTask.priority,

        dueDate:
          editingTask.dueDate,
      });

      return;
    }

    reset(
      getEmptyFormValues(),
    );
  }, [
    editingTask,
    open,
    reset,
  ]);

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow =
      "hidden";

    function handleKeyDown(
      event,
    ) {
      if (
        event.key === "Escape"
      ) {
        onClose();
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyDown,
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown,
      );
    };
  }, [
    open,
    onClose,
  ]);

  if (!open) {
    return null;
  }

  function onSubmit(data) {
    if (editingTask) {
      dispatch(
        updateTask({
          id: editingTask.id,

          changes: {
            title: data.title,
            description:
              data.description,
            subject: data.subject,
            priority:
              data.priority,
            dueDate:
              data.dueDate,
          },
        }),
      );

      toast.success(
        "Task updated.",
      );
    } else {
      dispatch(
        addTask({
          title: data.title,
          description:
            data.description,
          subject: data.subject,
          priority:
            data.priority,
          dueDate:
            data.dueDate,
        }),
      );

      toast.success(
        "Task added.",
      );
    }

    onClose();
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close task form"
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/50 backdrop-blur-[1px]"
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-form-title"
        aria-describedby="task-form-description"
        className="relative z-10 max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 sm:px-6">
          <div>
            <h2
              id="task-form-title"
              className="text-lg font-bold text-slate-900"
            >
              {editingTask
                ? "Edit task"
                : "Add a new task"}
            </h2>

            <p
              id="task-form-description"
              className="mt-1 text-sm text-slate-500"
            >
              {editingTask
                ? "Update the task details."
                : "Add a study task to your plan."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close task form"
            className="flex size-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus:outline-none focus:ring-4 focus:ring-blue-100"
          >
            <X
              size={20}
              aria-hidden="true"
            />
          </button>
        </div>

        <form
          noValidate
          onSubmit={handleSubmit(
            onSubmit,
          )}
          className="space-y-4 p-5 sm:p-6"
        >
          <div>
            <label
              htmlFor="task-title"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Task title
            </label>

            <input
              id="task-title"
              type="text"
              placeholder="For example, revise quadratic equations"
              disabled={isSubmitting}
              aria-invalid={
                Boolean(
                  errors.title,
                )
              }
              aria-describedby={
                errors.title
                  ? "task-title-error"
                  : undefined
              }
              {...register("title", {
                required:
                  "Task title is required",

                validate: (value) =>
                  value.trim().length >=
                    3 ||
                  "Enter at least 3 characters",

                maxLength: {
                  value: 100,
                  message:
                    "Use no more than 100 characters",
                },
              })}
              className={[
                "h-11 w-full rounded-xl border px-3.5 text-sm text-slate-900 outline-none transition",
                "placeholder:text-slate-400 disabled:cursor-not-allowed disabled:bg-slate-100",
                errors.title
                  ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-100"
                  : "border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100",
              ].join(" ")}
            />

            {errors.title && (
              <p
                id="task-title-error"
                role="alert"
                className="mt-1 text-xs text-red-600"
              >
                {
                  errors.title.message
                }
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="task-description"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Description
            </label>

            <textarea
              id="task-description"
              rows={3}
              placeholder="Add useful details about this task"
              disabled={isSubmitting}
              aria-invalid={
                Boolean(
                  errors.description,
                )
              }
              aria-describedby={
                errors.description
                  ? "task-description-error"
                  : undefined
              }
              {...register(
                "description",
                {
                  maxLength: {
                    value: 250,
                    message:
                      "Use no more than 250 characters",
                  },
                },
              )}
              className={[
                "w-full resize-none rounded-xl border px-3.5 py-3 text-sm text-slate-900 outline-none transition",
                "placeholder:text-slate-400 disabled:cursor-not-allowed disabled:bg-slate-100",
                errors.description
                  ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-100"
                  : "border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100",
              ].join(" ")}
            />

            {errors.description && (
              <p
                id="task-description-error"
                role="alert"
                className="mt-1 text-xs text-red-600"
              >
                {
                  errors.description
                    .message
                }
              </p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="task-subject"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Subject
              </label>

              <select
                id="task-subject"
                disabled={isSubmitting}
                {...register(
                  "subject",
                  {
                    required:
                      "Subject is required",
                  },
                )}
                className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-100"
              >
                {subjects.map(
                  (subject) => (
                    <option
                      key={subject}
                      value={subject}
                    >
                      {subject}
                    </option>
                  ),
                )}
              </select>
            </div>

            <div>
              <label
                htmlFor="task-priority"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Priority
              </label>

              <select
                id="task-priority"
                disabled={isSubmitting}
                {...register(
                  "priority",
                  {
                    required:
                      "Priority is required",
                  },
                )}
                className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-100"
              >
                <option value="high">
                  High
                </option>

                <option value="medium">
                  Medium
                </option>

                <option value="low">
                  Low
                </option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="task-due-date"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Due date
            </label>

            <div
              className={[
                "flex h-11 w-full items-center gap-2 rounded-xl border px-3.5 transition",
                errors.dueDate
                  ? "border-red-400 focus-within:border-red-500 focus-within:ring-4 focus-within:ring-red-100"
                  : "border-slate-200 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100",
              ].join(" ")}
            >
              <CalendarDays
                size={18}
                className="shrink-0 text-slate-400"
                aria-hidden="true"
              />

              <input
                id="task-due-date"
                type="date"
                disabled={isSubmitting}
                aria-invalid={
                  Boolean(
                    errors.dueDate,
                  )
                }
                aria-describedby={
                  errors.dueDate
                    ? "task-due-date-error"
                    : undefined
                }
                {...register(
                  "dueDate",
                  {
                    required:
                      "Due date is required",
                  },
                )}
                className="block w-full min-w-0 border-0 bg-transparent p-0 text-sm text-slate-900 outline-none disabled:cursor-not-allowed"
              />
            </div>

            {errors.dueDate && (
              <p
                id="task-due-date-error"
                role="alert"
                className="mt-1 text-xs text-red-600"
              >
                {
                  errors.dueDate.message
                }
              </p>
            )}
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="h-11 rounded-xl border border-slate-200 px-5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting && (
                <LoaderCircle
                  size={17}
                  className="animate-spin"
                  aria-hidden="true"
                />
              )}

              {editingTask
                ? "Save Changes"
                : "Add Task"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default TaskFormModal;