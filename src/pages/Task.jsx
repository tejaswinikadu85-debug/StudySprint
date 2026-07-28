import {
  AlertTriangle,
  CheckCircle2,
  CircleDashed,
  ListTodo,
  Plus,
  RotateCcw,
  Search,
} from "lucide-react";
import {
  useState,
} from "react";
import {
  useDispatch,
  useSelector,
} from "react-redux";

import TaskCard from "../components/tasks/TaskCard";
import TaskFormModal from "../components/tasks/TaskFormModal";
import { selectCompactTaskCards } from "../features/settings/settingsSlice";
import {
  clearFilters,
  selectTaskFilters,
  selectTaskSort,
  selectTaskSubjects,
  selectTaskSummary,
  selectVisibleTasks,
  setPriorityFilter,
  setSearchQuery,
  setSortBy,
  setStatusFilter,
  setSubjectFilter,
} from "../features/tasks/tasksSlice";

const summaryCards = [
  {
    key: "total",
    label: "Total tasks",
    icon: ListTodo,
    iconClass:
      "bg-blue-50 text-blue-600",
  },
  {
    key: "pending",
    label: "Pending",
    icon: CircleDashed,
    iconClass:
      "bg-amber-50 text-amber-600",
  },
  {
    key: "completed",
    label: "Completed",
    icon: CheckCircle2,
    iconClass:
      "bg-green-50 text-green-600",
  },
  {
    key: "overdue",
    label: "Overdue",
    icon: AlertTriangle,
    iconClass:
      "bg-red-50 text-red-600",
  },
];

function Tasks() {
  const dispatch = useDispatch();

  const tasks = useSelector(
    selectVisibleTasks,
  );

  const filters = useSelector(
    selectTaskFilters,
  );

  const sortBy = useSelector(
    selectTaskSort,
  );

  const subjects = useSelector(
    selectTaskSubjects,
  );

  const summary = useSelector(
    selectTaskSummary,
  );

  const compactTaskCards =
    useSelector(
      selectCompactTaskCards,
    );

  const [
    taskFormOpen,
    setTaskFormOpen,
  ] = useState(false);

  const [
    editingTask,
    setEditingTask,
  ] = useState(null);

  function openNewTaskForm() {
    setEditingTask(null);
    setTaskFormOpen(true);
  }

  function openEditTaskForm(task) {
    setEditingTask(task);
    setTaskFormOpen(true);
  }

  function closeTaskForm() {
    setTaskFormOpen(false);
    setEditingTask(null);
  }

  function handleResetFilters() {
    dispatch(
      clearFilters(),
    );
  }

  return (
    <>
      <section className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-600">
              StudySprint tasks
            </p>

            <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
              Plan your study work
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              Add assignments, organise deadlines and track your completed study tasks.
            </p>
          </div>

          <button
            type="button"
            onClick={openNewTaskForm}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
          >
            <Plus
              size={18}
              aria-hidden="true"
            />

            Add Task
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          {summaryCards.map(
            (card) => {
              const Icon =
                card.icon;

              return (
                <article
                  key={card.key}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm text-slate-500">
                        {card.label}
                      </p>

                      <p className="mt-1 text-2xl font-bold text-slate-900">
                        {
                          summary[
                            card.key
                          ]
                        }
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

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="grid gap-3 lg:grid-cols-[minmax(220px,1fr)_repeat(4,minmax(130px,auto))]">
            <label className="relative">
              <span className="sr-only">
                Search tasks
              </span>

              <Search
                size={18}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />

              <input
                type="search"
                value={
                  filters.searchQuery
                }
                onChange={(event) => {
                  dispatch(
                    setSearchQuery(
                      event.target.value,
                    ),
                  );
                }}
                placeholder="Search tasks..."
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
            </label>

            <select
              aria-label="Filter tasks by status"
              value={filters.status}
              onChange={(event) => {
                dispatch(
                  setStatusFilter(
                    event.target.value,
                  ),
                );
              }}
              className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            >
              <option value="all">
                All statuses
              </option>

              <option value="pending">
                Pending
              </option>

              <option value="completed">
                Completed
              </option>
            </select>

            <select
              aria-label="Filter tasks by subject"
              value={
                filters.subject
              }
              onChange={(event) => {
                dispatch(
                  setSubjectFilter(
                    event.target.value,
                  ),
                );
              }}
              className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            >
              <option value="all">
                All subjects
              </option>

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

            <select
              aria-label="Filter tasks by priority"
              value={
                filters.priority
              }
              onChange={(event) => {
                dispatch(
                  setPriorityFilter(
                    event.target.value,
                  ),
                );
              }}
              className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            >
              <option value="all">
                All priorities
              </option>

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

            <select
              aria-label="Sort tasks"
              value={sortBy}
              onChange={(event) => {
                dispatch(
                  setSortBy(
                    event.target.value,
                  ),
                );
              }}
              className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            >
              <option value="dueDate">
                Due date
              </option>

              <option value="priority">
                Priority
              </option>

              <option value="newest">
                Newest
              </option>

              <option value="title">
                Title
              </option>
            </select>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <p className="text-xs text-slate-500">
                Showing {tasks.length} task
                {tasks.length === 1
                  ? ""
                  : "s"}
              </p>

              {compactTaskCards && (
                <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-blue-700">
                  Compact view
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={
                handleResetFilters
              }
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-100"
            >
              <RotateCcw
                size={14}
                aria-hidden="true"
              />

              Reset filters
            </button>
          </div>
        </div>

        {tasks.length > 0 ? (
          <div
            className={[
              "grid gap-4",
              compactTaskCards
                ? "xl:grid-cols-2 2xl:grid-cols-3"
                : "xl:grid-cols-2",
            ].join(" ")}
          >
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                compact={
                  compactTaskCards
                }
                onEdit={
                  openEditTaskForm
                }
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
              <ListTodo
                size={23}
                aria-hidden="true"
              />
            </div>

            <h2 className="mt-4 font-semibold text-slate-900">
              No tasks found
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Change the filters or add a new study task.
            </p>

            <button
              type="button"
              onClick={openNewTaskForm}
              className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
            >
              <Plus
                size={17}
                aria-hidden="true"
              />

              Add Task
            </button>
          </div>
        )}
      </section>

      <TaskFormModal
        open={taskFormOpen}
        editingTask={editingTask}
        onClose={closeTaskForm}
      />
    </>
  );
}

export default Tasks;