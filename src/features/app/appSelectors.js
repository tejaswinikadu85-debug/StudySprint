import { createSelector } from "@reduxjs/toolkit";

import { selectAllNotes } from "../notes/notesSlice";
import { selectSettings } from "../settings/settingsSlice";
import {
  selectStudyTips,
  selectStudyTipsStatus,
} from "../studyTips/studyTipsSlice";
import {
  selectAllTasks,
  selectTaskSummary,
} from "../tasks/tasksSlice";

export const selectReduxOverview = createSelector(
  [
    selectAllTasks,
    selectTaskSummary,
    selectAllNotes,
    selectSettings,
    selectStudyTips,
    selectStudyTipsStatus,
  ],
  (
    tasks,
    taskSummary,
    notes,
    settings,
    studyTips,
    studyTipsStatus,
  ) => ({
    slices: 4,

    tasks: {
      total: tasks.length,
      completed: taskSummary.completed,
      pending: taskSummary.pending,
    },

    notes: {
      total: notes.length,
      pinned: notes.filter(
        (note) => note.pinned,
      ).length,
    },

    settings: {
      weekStartsOn:
        settings.weekStartsOn,

      compactTaskCards:
        settings.compactTaskCards,

      showMotivation:
        settings.showMotivation,
    },

    studyTips: {
      total: studyTips.length,
      status: studyTipsStatus,
    },
  }),
);