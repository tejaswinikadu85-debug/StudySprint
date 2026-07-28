import {
  configureStore,
} from "@reduxjs/toolkit";

import notesReducer, {
  notesInitialState,
} from "../features/notes/notesSlice";
import settingsReducer, {
  settingsInitialState,
} from "../features/settings/settingsSlice";
import studyTipsReducer from "../features/studyTips/studyTipsSlice";
import tasksReducer, {
  tasksInitialState,
} from "../features/tasks/tasksSlice";
import {
  loadPersistedNotes,
  loadPersistedSettings,
  loadPersistedTasks,
  savePersistedNotes,
  savePersistedSettings,
  savePersistedTasks,
} from "./reduxStorage";

const persistedTasks =
  loadPersistedTasks();

const persistedNotes =
  loadPersistedNotes();

const persistedSettings =
  loadPersistedSettings();

const loadedState = {};

if (persistedTasks !== null) {
  loadedState.tasks = {
    ...tasksInitialState,

    items: persistedTasks,

    filters: {
      ...tasksInitialState.filters,
    },
  };
}

if (persistedNotes !== null) {
  loadedState.notes = {
    ...notesInitialState,

    items: persistedNotes,

    filters: {
      ...notesInitialState.filters,
    },
  };
}

if (
  persistedSettings !== null
) {
  loadedState.settings = {
    ...settingsInitialState,
    ...persistedSettings,
  };
}

const preloadedState =
  Object.keys(loadedState)
    .length > 0
    ? loadedState
    : undefined;

export const store =
  configureStore({
    reducer: {
      tasks: tasksReducer,
      notes: notesReducer,
      settings:
        settingsReducer,
      studyTips:
        studyTipsReducer,
    },

    preloadedState,
  });

let previousTasks =
  store.getState().tasks.items;

let previousNotes =
  store.getState().notes.items;

let previousSettings =
  store.getState().settings;

store.subscribe(() => {
  const currentState =
    store.getState();

  const currentTasks =
    currentState.tasks.items;

  const currentNotes =
    currentState.notes.items;

  const currentSettings =
    currentState.settings;

  if (
    currentTasks !==
    previousTasks
  ) {
    previousTasks =
      currentTasks;

    savePersistedTasks(
      currentTasks,
    );
  }

  if (
    currentNotes !==
    previousNotes
  ) {
    previousNotes =
      currentNotes;

    savePersistedNotes(
      currentNotes,
    );
  }

  if (
    currentSettings !==
    previousSettings
  ) {
    previousSettings =
      currentSettings;

    savePersistedSettings(
      currentSettings,
    );
  }
});