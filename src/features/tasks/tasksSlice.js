import {
  createSelector,
  createSlice,
  nanoid,
} from "@reduxjs/toolkit";

import { clearStudyData } from "../../app/appActions";
import initialTasks from "../../data/initialTasks";

const defaultFilters = {
  status: "all",
  subject: "all",
  priority: "all",
  searchQuery: "",
};

export const tasksInitialState = {
  items: initialTasks,

  filters: {
    ...defaultFilters,
  },

  sortBy: "dueDate",
};

function cleanTaskChanges(changes) {
  const cleanedChanges = {
    ...changes,
  };

  const textFields = [
    "title",
    "description",
    "subject",
  ];

  textFields.forEach((field) => {
    if (typeof cleanedChanges[field] === "string") {
      cleanedChanges[field] =
        cleanedChanges[field].trim();
    }
  });

  return cleanedChanges;
}

const tasksSlice = createSlice({
  name: "tasks",

  initialState: tasksInitialState,

  reducers: {
    addTask: {
      reducer(state, action) {
        state.items.unshift(action.payload);
      },

      prepare(taskData) {
        const timestamp =
          new Date().toISOString();

        return {
          payload: {
            id: nanoid(),

            title:
              taskData.title.trim(),

            description:
              taskData.description?.trim() ?? "",

            subject:
              taskData.subject.trim(),

            priority:
              taskData.priority ?? "medium",

            dueDate:
              taskData.dueDate,

            completed: false,

            createdAt: timestamp,
            updatedAt: timestamp,
            completedAt: null,
          },
        };
      },
    },

    updateTask: {
      reducer(state, action) {
        const {
          id,
          changes,
          updatedAt,
        } = action.payload;

        const existingTask =
          state.items.find(
            (task) => task.id === id,
          );

        if (!existingTask) {
          return;
        }

        Object.assign(
          existingTask,
          changes,
          {
            updatedAt,
          },
        );
      },

      prepare({ id, changes }) {
        return {
          payload: {
            id,

            changes:
              cleanTaskChanges(changes),

            updatedAt:
              new Date().toISOString(),
          },
        };
      },
    },

    deleteTask(state, action) {
      const taskId = action.payload;

      state.items =
        state.items.filter(
          (task) =>
            task.id !== taskId,
        );
    },

    toggleTask: {
      reducer(state, action) {
        const {
          id,
          changedAt,
        } = action.payload;

        const existingTask =
          state.items.find(
            (task) => task.id === id,
          );

        if (!existingTask) {
          return;
        }

        existingTask.completed =
          !existingTask.completed;

        existingTask.completedAt =
          existingTask.completed
            ? changedAt
            : null;

        existingTask.updatedAt =
          changedAt;
      },

      prepare(taskId) {
        return {
          payload: {
            id: taskId,

            changedAt:
              new Date().toISOString(),
          },
        };
      },
    },

    setStatusFilter(state, action) {
      state.filters.status =
        action.payload;
    },

    setSubjectFilter(state, action) {
      state.filters.subject =
        action.payload;
    },

    setPriorityFilter(state, action) {
      state.filters.priority =
        action.payload;
    },

    setSearchQuery(state, action) {
      state.filters.searchQuery =
        action.payload;
    },

    setSortBy(state, action) {
      state.sortBy = action.payload;
    },

    clearFilters(state) {
      state.filters = {
        ...defaultFilters,
      };

      state.sortBy = "dueDate";
    },
  },

  extraReducers: (builder) => {
    builder.addCase(
      clearStudyData,
      () => ({
        ...tasksInitialState,

        items: [],

        filters: {
          ...tasksInitialState.filters,
        },
      }),
    );
  },
});

export const {
  addTask,
  updateTask,
  deleteTask,
  toggleTask,
  setStatusFilter,
  setSubjectFilter,
  setPriorityFilter,
  setSearchQuery,
  setSortBy,
  clearFilters,
} = tasksSlice.actions;

/*
  Basic selectors
*/

export const selectAllTasks = (state) =>
  state.tasks.items;

export const selectTaskFilters = (state) =>
  state.tasks.filters;

export const selectTaskSort = (state) =>
  state.tasks.sortBy;

export const selectTaskById = (
  state,
  taskId,
) =>
  state.tasks.items.find(
    (task) => task.id === taskId,
  );

/*
  Task filtering and summary selectors
*/

export const selectTaskSubjects =
  createSelector(
    [selectAllTasks],
    (tasks) => {
      const subjects =
        tasks
          .map((task) => task.subject)
          .filter(Boolean);

      return [
        ...new Set(subjects),
      ].sort((first, second) =>
        first.localeCompare(second),
      );
    },
  );

export const selectTaskSummary =
  createSelector(
    [selectAllTasks],
    (tasks) => {
      const completed =
        tasks.filter(
          (task) => task.completed,
        ).length;

      const pending =
        tasks.length - completed;

      const now = new Date();

      const overdue =
        tasks.filter((task) => {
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

          return dueDate < now;
        }).length;

      return {
        total: tasks.length,
        completed,
        pending,
        overdue,
      };
    },
  );

export const selectVisibleTasks =
  createSelector(
    [
      selectAllTasks,
      selectTaskFilters,
      selectTaskSort,
    ],
    (
      tasks,
      filters,
      sortBy,
    ) => {
      const searchQuery =
        filters.searchQuery
          .trim()
          .toLowerCase();

      const filteredTasks =
        tasks.filter((task) => {
          const matchesStatus =
            filters.status === "all" ||
            (filters.status ===
              "completed" &&
              task.completed) ||
            (filters.status ===
              "pending" &&
              !task.completed);

          const matchesSubject =
            filters.subject === "all" ||
            task.subject ===
              filters.subject;

          const matchesPriority =
            filters.priority === "all" ||
            task.priority ===
              filters.priority;

          const searchableText = [
            task.title,
            task.description,
            task.subject,
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();

          const matchesSearch =
            !searchQuery ||
            searchableText.includes(
              searchQuery,
            );

          return (
            matchesStatus &&
            matchesSubject &&
            matchesPriority &&
            matchesSearch
          );
        });

      const priorityOrder = {
        high: 1,
        medium: 2,
        low: 3,
      };

      return [
        ...filteredTasks,
      ].sort((first, second) => {
        if (sortBy === "priority") {
          return (
            (priorityOrder[first.priority] ??
              4) -
            (priorityOrder[second.priority] ??
              4)
          );
        }

        if (sortBy === "newest") {
          return (
            new Date(second.createdAt) -
            new Date(first.createdAt)
          );
        }

        if (sortBy === "title") {
          return first.title.localeCompare(
            second.title,
          );
        }

        return (
          new Date(
            `${first.dueDate}T12:00:00`,
          ) -
          new Date(
            `${second.dueDate}T12:00:00`,
          )
        );
      });
    },
  );

/*
  Dashboard selectors
*/

export const selectTaskCompletionRate =
  createSelector(
    [selectTaskSummary],
    (summary) => {
      if (summary.total === 0) {
        return 0;
      }

      return Math.round(
        (summary.completed /
          summary.total) *
          100,
      );
    },
  );

export const selectUpcomingTasks =
  createSelector(
    [selectAllTasks],
    (tasks) =>
      [...tasks]
        .filter(
          (task) =>
            !task.completed &&
            task.dueDate,
        )
        .sort(
          (first, second) =>
            new Date(
              `${first.dueDate}T12:00:00`,
            ) -
            new Date(
              `${second.dueDate}T12:00:00`,
            ),
        )
        .slice(0, 5),
  );

export const selectSubjectProgress =
  createSelector(
    [selectAllTasks],
    (tasks) => {
      const subjectGroups =
        tasks.reduce(
          (groups, task) => {
            const subject =
              task.subject || "Other";

            if (!groups[subject]) {
              groups[subject] = {
                subject,
                total: 0,
                completed: 0,
              };
            }

            groups[subject].total += 1;

            if (task.completed) {
              groups[
                subject
              ].completed += 1;
            }

            return groups;
          },
          {},
        );

      return Object.values(
        subjectGroups,
      )
        .map((subject) => ({
          ...subject,

          pending:
            subject.total -
            subject.completed,

          percentage:
            subject.total === 0
              ? 0
              : Math.round(
                  (subject.completed /
                    subject.total) *
                    100,
                ),
        }))
        .sort(
          (first, second) =>
            second.total -
              first.total ||
            first.subject.localeCompare(
              second.subject,
            ),
        );
    },
  );

/*
  Statistics selectors
*/

function getLocalDateKey(date) {
  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1,
  ).padStart(2, "0");

  const day = String(
    date.getDate(),
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export const selectPriorityStatistics =
  createSelector(
    [selectAllTasks],
    (tasks) => {
      const priorityCounts = {
        high: 0,
        medium: 0,
        low: 0,
      };

      tasks.forEach((task) => {
        if (
          Object.hasOwn(
            priorityCounts,
            task.priority,
          )
        ) {
          priorityCounts[
            task.priority
          ] += 1;
        }
      });

      return [
        {
          key: "high",
          name: "High",
          value:
            priorityCounts.high,
        },
        {
          key: "medium",
          name: "Medium",
          value:
            priorityCounts.medium,
        },
        {
          key: "low",
          name: "Low",
          value:
            priorityCounts.low,
        },
      ];
    },
  );

export const selectWeeklyCompletions =
  createSelector(
    [selectAllTasks],
    (tasks) => {
      const days = Array.from(
        {
          length: 7,
        },
        (_, index) => {
          const date = new Date();

          date.setHours(
            0,
            0,
            0,
            0,
          );

          date.setDate(
            date.getDate() -
              (6 - index),
          );

          return {
            dateKey:
              getLocalDateKey(date),

            day:
              date.toLocaleDateString(
                "en-GB",
                {
                  weekday: "short",
                },
              ),

            date:
              date.toLocaleDateString(
                "en-GB",
                {
                  day: "numeric",
                  month: "short",
                },
              ),

            completed: 0,
          };
        },
      );

      const daysByDate =
        Object.fromEntries(
          days.map((day) => [
            day.dateKey,
            day,
          ]),
        );

      tasks.forEach((task) => {
        if (!task.completedAt) {
          return;
        }

        const completedDate =
          new Date(
            task.completedAt,
          );

        if (
          Number.isNaN(
            completedDate.getTime(),
          )
        ) {
          return;
        }

        const completedDateKey =
          getLocalDateKey(
            completedDate,
          );

        const matchingDay =
          daysByDate[
            completedDateKey
          ];

        if (matchingDay) {
          matchingDay.completed += 1;
        }
      });

      return days;
    },
  );

export const selectStatisticsOverview =
  createSelector(
    [
      selectTaskSummary,
      selectTaskCompletionRate,
      selectAllTasks,
    ],
    (
      summary,
      completionRate,
      tasks,
    ) => {
      const highPriorityPending =
        tasks.filter(
          (task) =>
            !task.completed &&
            task.priority === "high",
        ).length;

      const sevenDaysAgo =
        new Date();

      sevenDaysAgo.setHours(
        0,
        0,
        0,
        0,
      );

      sevenDaysAgo.setDate(
        sevenDaysAgo.getDate() - 6,
      );

      const completedThisWeek =
        tasks.filter((task) => {
          if (!task.completedAt) {
            return false;
          }

          const completedDate =
            new Date(
              task.completedAt,
            );

          if (
            Number.isNaN(
              completedDate.getTime(),
            )
          ) {
            return false;
          }

          return (
            completedDate >=
            sevenDaysAgo
          );
        }).length;

      return {
        ...summary,
        completionRate,
        highPriorityPending,
        completedThisWeek,
      };
    },
  );

/*
  Calendar selectors
*/

export const selectTaskDateSummary =
  createSelector(
    [selectAllTasks],
    (tasks) =>
      tasks.reduce(
        (summary, task) => {
          if (!task.dueDate) {
            return summary;
          }

          if (
            !summary[task.dueDate]
          ) {
            summary[
              task.dueDate
            ] = {
              total: 0,
              completed: 0,
              pending: 0,
            };
          }

          summary[
            task.dueDate
          ].total += 1;

          if (task.completed) {
            summary[
              task.dueDate
            ].completed += 1;
          } else {
            summary[
              task.dueDate
            ].pending += 1;
          }

          return summary;
        },
        {},
      ),
  );

export const selectTasksByDate =
  createSelector(
    [
      selectAllTasks,
      (_state, dateKey) =>
        dateKey,
    ],
    (tasks, dateKey) => {
      const priorityOrder = {
        high: 1,
        medium: 2,
        low: 3,
      };

      return tasks
        .filter(
          (task) =>
            task.dueDate ===
            dateKey,
        )
        .sort(
          (first, second) => {
            if (
              first.completed !==
              second.completed
            ) {
              return (
                Number(
                  first.completed,
                ) -
                Number(
                  second.completed,
                )
              );
            }

            return (
              (priorityOrder[
                first.priority
              ] ?? 4) -
              (priorityOrder[
                second.priority
              ] ?? 4)
            );
          },
        );
    },
  );

export default tasksSlice.reducer;