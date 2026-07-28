import { createSelector } from "@reduxjs/toolkit";

import { selectAllNotes } from "../notes/notesSlice";
import { selectAllTasks } from "../tasks/tasksSlice";

function getSafeSubject(subject) {
  if (
    typeof subject !== "string" ||
    subject.trim() === ""
  ) {
    return "Other";
  }

  return subject.trim();
}

function createSubjectRecord(subject) {
  return {
    subject,
    taskCount: 0,
    completedTasks: 0,
    pendingTasks: 0,
    noteCount: 0,
    pinnedNotes: 0,
    nextDueDate: null,
  };
}

export const selectSubjectsOverview = createSelector(
  [selectAllTasks, selectAllNotes],
  (tasks, notes) => {
    const subjectsByName = new Map();

    function getSubjectRecord(subjectValue) {
      const subject = getSafeSubject(subjectValue);

      if (!subjectsByName.has(subject)) {
        subjectsByName.set(
          subject,
          createSubjectRecord(subject),
        );
      }

      return subjectsByName.get(subject);
    }

    tasks.forEach((task) => {
      const subject = getSubjectRecord(
        task.subject,
      );

      subject.taskCount += 1;

      if (task.completed) {
        subject.completedTasks += 1;
      } else {
        subject.pendingTasks += 1;

        if (
          task.dueDate &&
          (
            subject.nextDueDate === null ||
            task.dueDate < subject.nextDueDate
          )
        ) {
          subject.nextDueDate = task.dueDate;
        }
      }
    });

    notes.forEach((note) => {
      const subject = getSubjectRecord(
        note.subject,
      );

      subject.noteCount += 1;

      if (note.pinned) {
        subject.pinnedNotes += 1;
      }
    });

    return Array.from(
      subjectsByName.values(),
    )
      .map((subject) => ({
        ...subject,

        totalResources:
          subject.taskCount +
          subject.noteCount,

        completionRate:
          subject.taskCount === 0
            ? 0
            : Math.round(
                (
                  subject.completedTasks /
                  subject.taskCount
                ) * 100,
              ),
      }))
      .sort(
        (first, second) =>
          second.totalResources -
            first.totalResources ||
          first.subject.localeCompare(
            second.subject,
          ),
      );
  },
);

export const selectSubjectsSummary = createSelector(
  [selectSubjectsOverview],
  (subjects) => {
    const totalTasks = subjects.reduce(
      (total, subject) =>
        total + subject.taskCount,
      0,
    );

    const completedTasks = subjects.reduce(
      (total, subject) =>
        total + subject.completedTasks,
      0,
    );

    const totalNotes = subjects.reduce(
      (total, subject) =>
        total + subject.noteCount,
      0,
    );

    return {
      totalSubjects: subjects.length,
      totalTasks,
      completedTasks,
      totalNotes,

      overallCompletion:
        totalTasks === 0
          ? 0
          : Math.round(
              (
                completedTasks /
                totalTasks
              ) * 100,
            ),
    };
  },
);