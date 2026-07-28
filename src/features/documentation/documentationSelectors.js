import { createSelector } from "@reduxjs/toolkit";

import {
  selectAllNotes,
  selectNotesSummary,
} from "../notes/notesSlice";
import {
  selectSettings,
} from "../settings/settingsSlice";
import {
  selectStudyTips,
  selectStudyTipsStatus,
} from "../studyTips/studyTipsSlice";
import {
  selectAllTasks,
  selectTaskSummary,
} from "../tasks/tasksSlice";

export const selectDocumentationOverview =
  createSelector(
    [
      selectAllTasks,
      selectTaskSummary,
      selectAllNotes,
      selectNotesSummary,
      selectSettings,
      selectStudyTips,
      selectStudyTipsStatus,
    ],
    (
      tasks,
      taskSummary,
      notes,
      notesSummary,
      settings,
      studyTips,
      studyTipsStatus,
    ) => ({
      sliceCount: 4,

      tasks: {
        total: tasks.length,
        completed:
          taskSummary.completed,
        pending:
          taskSummary.pending,
        overdue:
          taskSummary.overdue,
      },

      notes: {
        total: notes.length,
        pinned:
          notesSummary.pinned,
        subjects:
          notesSummary.subjects,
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
        total:
          studyTips.length,

        status:
          studyTipsStatus,
      },

      crud: {
        create:
          tasks.length > 0 ||
          notes.length > 0,

        read: true,

        update:
          taskSummary.completed >
            0 ||
          notesSummary.pinned > 0,

        delete: true,
      },
    }),
  );