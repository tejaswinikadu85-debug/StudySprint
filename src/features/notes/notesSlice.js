import {
  createSelector,
  createSlice,
  nanoid,
} from "@reduxjs/toolkit";

import { clearStudyData } from "../../app/appActions";
import initialNotes from "../../data/initialNotes";

const defaultFilters = {
  searchQuery: "",
  subject: "all",
  pinned: "all",
};

export const notesInitialState = {
  items: initialNotes,

  filters: {
    ...defaultFilters,
  },

  sortBy: "updatedAt",
};

function cleanNoteChanges(changes) {
  const cleanedChanges = {
    ...changes,
  };

  const textFields = [
    "title",
    "content",
    "subject",
  ];

  textFields.forEach((field) => {
    if (
      typeof cleanedChanges[field] ===
      "string"
    ) {
      cleanedChanges[field] =
        cleanedChanges[field].trim();
    }
  });

  return cleanedChanges;
}

const notesSlice = createSlice({
  name: "notes",

  initialState:
    notesInitialState,

  reducers: {
    addNote: {
      reducer(state, action) {
        state.items.unshift(
          action.payload,
        );
      },

      prepare(noteData) {
        const timestamp =
          new Date().toISOString();

        return {
          payload: {
            id: nanoid(),

            title:
              noteData.title.trim(),

            content:
              noteData.content.trim(),

            subject:
              noteData.subject.trim(),

            pinned:
              Boolean(
                noteData.pinned,
              ),

            createdAt: timestamp,
            updatedAt: timestamp,
          },
        };
      },
    },

    updateNote: {
      reducer(state, action) {
        const {
          id,
          changes,
          updatedAt,
        } = action.payload;

        const existingNote =
          state.items.find(
            (note) =>
              note.id === id,
          );

        if (!existingNote) {
          return;
        }

        Object.assign(
          existingNote,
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
              cleanNoteChanges(
                changes,
              ),

            updatedAt:
              new Date().toISOString(),
          },
        };
      },
    },

    deleteNote(state, action) {
      const noteId =
        action.payload;

      state.items =
        state.items.filter(
          (note) =>
            note.id !== noteId,
        );
    },

    toggleNotePin: {
      reducer(state, action) {
        const {
          id,
          changedAt,
        } = action.payload;

        const existingNote =
          state.items.find(
            (note) =>
              note.id === id,
          );

        if (!existingNote) {
          return;
        }

        existingNote.pinned =
          !existingNote.pinned;

        existingNote.updatedAt =
          changedAt;
      },

      prepare(noteId) {
        return {
          payload: {
            id: noteId,

            changedAt:
              new Date().toISOString(),
          },
        };
      },
    },

    setNoteSearchQuery(
      state,
      action,
    ) {
      state.filters.searchQuery =
        action.payload;
    },

    setNoteSubjectFilter(
      state,
      action,
    ) {
      state.filters.subject =
        action.payload;
    },

    setNotePinnedFilter(
      state,
      action,
    ) {
      state.filters.pinned =
        action.payload;
    },

    setNoteSortBy(
      state,
      action,
    ) {
      state.sortBy =
        action.payload;
    },

    clearNoteFilters(state) {
      state.filters = {
        ...defaultFilters,
      };

      state.sortBy =
        "updatedAt";
    },
  },

  extraReducers: (builder) => {
    builder.addCase(
      clearStudyData,
      () => ({
        ...notesInitialState,

        items: [],

        filters: {
          ...notesInitialState.filters,
        },
      }),
    );
  },
});

export const {
  addNote,
  updateNote,
  deleteNote,
  toggleNotePin,
  setNoteSearchQuery,
  setNoteSubjectFilter,
  setNotePinnedFilter,
  setNoteSortBy,
  clearNoteFilters,
} = notesSlice.actions;

export const selectAllNotes = (
  state,
) => state.notes.items;

export const selectNoteFilters = (
  state,
) => state.notes.filters;

export const selectNoteSortBy = (
  state,
) => state.notes.sortBy;

export const selectNoteById = (
  state,
  noteId,
) =>
  state.notes.items.find(
    (note) =>
      note.id === noteId,
  );

export const selectNoteSubjects =
  createSelector(
    [selectAllNotes],
    (notes) =>
      [
        ...new Set(
          notes
            .map(
              (note) =>
                note.subject,
            )
            .filter(Boolean),
        ),
      ].sort((first, second) =>
        first.localeCompare(
          second,
        ),
      ),
  );

export const selectNotesSummary =
  createSelector(
    [selectAllNotes],
    (notes) => ({
      total: notes.length,

      pinned:
        notes.filter(
          (note) =>
            note.pinned,
        ).length,

      subjects:
        new Set(
          notes
            .map(
              (note) =>
                note.subject,
            )
            .filter(Boolean),
        ).size,
    }),
  );

export const selectVisibleNotes =
  createSelector(
    [
      selectAllNotes,
      selectNoteFilters,
      selectNoteSortBy,
    ],
    (
      notes,
      filters,
      sortBy,
    ) => {
      const searchQuery =
        filters.searchQuery
          .trim()
          .toLowerCase();

      const filteredNotes =
        notes.filter((note) => {
          const matchesSubject =
            filters.subject ===
              "all" ||
            note.subject ===
              filters.subject;

          const matchesPinned =
            filters.pinned ===
              "all" ||
            (filters.pinned ===
              "pinned" &&
              note.pinned) ||
            (filters.pinned ===
              "unpinned" &&
              !note.pinned);

          const searchableText = [
            note.title,
            note.content,
            note.subject,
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
            matchesSubject &&
            matchesPinned &&
            matchesSearch
          );
        });

      return [
        ...filteredNotes,
      ].sort((first, second) => {
        if (sortBy === "title") {
          return first.title.localeCompare(
            second.title,
          );
        }

        if (sortBy === "subject") {
          return first.subject.localeCompare(
            second.subject,
          );
        }

        if (
          sortBy === "createdAt"
        ) {
          return (
            new Date(
              second.createdAt,
            ) -
            new Date(
              first.createdAt,
            )
          );
        }

        return (
          new Date(
            second.updatedAt,
          ) -
          new Date(
            first.updatedAt,
          )
        );
      });
    },
  );

export default notesSlice.reducer;