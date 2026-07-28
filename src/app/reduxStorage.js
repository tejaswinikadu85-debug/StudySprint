const TASKS_STORAGE_KEY =
  "studysprint_tasks";

const NOTES_STORAGE_KEY =
  "studysprint_notes";

const SETTINGS_STORAGE_KEY =
  "studysprint_settings";

function loadStoredArray(
  storageKey,
  validator,
) {
  try {
    const savedValue =
      localStorage.getItem(
        storageKey,
      );

    if (savedValue === null) {
      return null;
    }

    const parsedValue =
      JSON.parse(savedValue);

    if (!Array.isArray(parsedValue)) {
      localStorage.removeItem(
        storageKey,
      );

      return null;
    }

    return parsedValue.filter(
      validator,
    );
  } catch (error) {
    console.error(
      `Unable to load ${storageKey}:`,
      error,
    );

    return null;
  }
}

function saveStoredArray(
  storageKey,
  items,
) {
  try {
    if (!Array.isArray(items)) {
      return;
    }

    localStorage.setItem(
      storageKey,
      JSON.stringify(items),
    );
  } catch (error) {
    console.error(
      `Unable to save ${storageKey}:`,
      error,
    );
  }
}

function isValidTask(task) {
  return (
    task !== null &&
    typeof task === "object" &&
    typeof task.id === "string" &&
    typeof task.title === "string" &&
    typeof task.subject ===
      "string" &&
    typeof task.priority ===
      "string" &&
    typeof task.dueDate ===
      "string" &&
    typeof task.completed ===
      "boolean"
  );
}

function isValidNote(note) {
  return (
    note !== null &&
    typeof note === "object" &&
    typeof note.id === "string" &&
    typeof note.title === "string" &&
    typeof note.content ===
      "string" &&
    typeof note.subject ===
      "string" &&
    typeof note.pinned ===
      "boolean"
  );
}

export function loadPersistedTasks() {
  return loadStoredArray(
    TASKS_STORAGE_KEY,
    isValidTask,
  );
}

export function savePersistedTasks(
  tasks,
) {
  saveStoredArray(
    TASKS_STORAGE_KEY,
    tasks,
  );
}

export function loadPersistedNotes() {
  return loadStoredArray(
    NOTES_STORAGE_KEY,
    isValidNote,
  );
}

export function savePersistedNotes(
  notes,
) {
  saveStoredArray(
    NOTES_STORAGE_KEY,
    notes,
  );
}

export function loadPersistedSettings() {
  try {
    const savedSettings =
      localStorage.getItem(
        SETTINGS_STORAGE_KEY,
      );

    if (savedSettings === null) {
      return null;
    }

    const parsedSettings =
      JSON.parse(savedSettings);

    if (
      parsedSettings === null ||
      typeof parsedSettings !==
        "object" ||
      Array.isArray(parsedSettings)
    ) {
      localStorage.removeItem(
        SETTINGS_STORAGE_KEY,
      );

      return null;
    }

    const safeSettings = {};

    if (
      parsedSettings.weekStartsOn ===
        "monday" ||
      parsedSettings.weekStartsOn ===
        "sunday"
    ) {
      safeSettings.weekStartsOn =
        parsedSettings.weekStartsOn;
    }

    if (
      typeof parsedSettings.showMotivation ===
      "boolean"
    ) {
      safeSettings.showMotivation =
        parsedSettings.showMotivation;
    }

    if (
      typeof parsedSettings.compactTaskCards ===
      "boolean"
    ) {
      safeSettings.compactTaskCards =
        parsedSettings.compactTaskCards;
    }

    return safeSettings;
  } catch (error) {
    console.error(
      "Unable to load StudySprint settings:",
      error,
    );

    return null;
  }
}

export function savePersistedSettings(
  settings,
) {
  try {
    if (
      settings === null ||
      typeof settings !==
        "object"
    ) {
      return;
    }

    localStorage.setItem(
      SETTINGS_STORAGE_KEY,
      JSON.stringify(settings),
    );
  } catch (error) {
    console.error(
      "Unable to save StudySprint settings:",
      error,
    );
  }
}

export function clearPersistedTasks() {
  try {
    localStorage.removeItem(
      TASKS_STORAGE_KEY,
    );
  } catch (error) {
    console.error(
      "Unable to clear saved tasks:",
      error,
    );
  }
}

export function clearPersistedNotes() {
  try {
    localStorage.removeItem(
      NOTES_STORAGE_KEY,
    );
  } catch (error) {
    console.error(
      "Unable to clear saved notes:",
      error,
    );
  }
}

export function clearPersistedSettings() {
  try {
    localStorage.removeItem(
      SETTINGS_STORAGE_KEY,
    );
  } catch (error) {
    console.error(
      "Unable to clear saved settings:",
      error,
    );
  }
}