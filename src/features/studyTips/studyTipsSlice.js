import {
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";

export const fetchStudyTips =
  createAsyncThunk(
    "studyTips/fetchStudyTips",
    async (
      _unused,
      { rejectWithValue },
    ) => {
      try {
        const response = await fetch(
          "/data/studyTips.json",
        );

        if (!response.ok) {
          return rejectWithValue(
            "The study tips could not be loaded.",
          );
        }

        const data =
          await response.json();

        if (!Array.isArray(data)) {
          return rejectWithValue(
            "The study-tip data is invalid.",
          );
        }

        const validTips =
          data.filter((tip) => {
            return (
              tip !== null &&
              typeof tip ===
                "object" &&
              typeof tip.id ===
                "string" &&
              typeof tip.title ===
                "string" &&
              typeof tip.content ===
                "string"
            );
          });

        if (
          validTips.length === 0
        ) {
          return rejectWithValue(
            "No study tips were found.",
          );
        }

        return validTips;
      } catch (error) {
        console.error(
          "Unable to fetch study tips:",
          error,
        );

        return rejectWithValue(
          "Something went wrong while loading the study tips.",
        );
      }
    },
  );

const initialState = {
  items: [],
  status: "idle",
  error: null,
  activeTipIndex: 0,
};

const studyTipsSlice =
  createSlice({
    name: "studyTips",

    initialState,

    reducers: {
      showNextStudyTip(state) {
        if (
          state.items.length === 0
        ) {
          return;
        }

        state.activeTipIndex =
          (state.activeTipIndex +
            1) %
          state.items.length;
      },

      showPreviousStudyTip(
        state,
      ) {
        if (
          state.items.length === 0
        ) {
          return;
        }

        state.activeTipIndex =
          (state.activeTipIndex -
            1 +
            state.items.length) %
          state.items.length;
      },

      resetStudyTips(state) {
        state.items = [];
        state.status = "idle";
        state.error = null;
        state.activeTipIndex = 0;
      },
    },

    extraReducers: (builder) => {
      builder
        .addCase(
          fetchStudyTips.pending,
          (state) => {
            state.status =
              "loading";

            state.error = null;
          },
        )

        .addCase(
          fetchStudyTips.fulfilled,
          (state, action) => {
            state.status =
              "succeeded";

            state.items =
              action.payload;

            state.error = null;
            state.activeTipIndex = 0;
          },
        )

        .addCase(
          fetchStudyTips.rejected,
          (state, action) => {
            state.status =
              "failed";

            state.error =
              action.payload ??
              action.error.message ??
              "The study tips could not be loaded.";
          },
        );
    },
  });

export const {
  showNextStudyTip,
  showPreviousStudyTip,
  resetStudyTips,
} = studyTipsSlice.actions;

export const selectStudyTips = (
  state,
) => state.studyTips.items;

export const selectStudyTipsStatus = (
  state,
) => state.studyTips.status;

export const selectStudyTipsError = (
  state,
) => state.studyTips.error;

export const selectActiveStudyTip = (
  state,
) => {
  const {
    items,
    activeTipIndex,
  } = state.studyTips;

  return (
    items[activeTipIndex] ??
    null
  );
};

export const selectActiveStudyTipPosition =
  (state) => ({
    current:
      state.studyTips.items
        .length === 0
        ? 0
        : state.studyTips
            .activeTipIndex + 1,

    total:
      state.studyTips.items
        .length,
  });

export default studyTipsSlice.reducer;