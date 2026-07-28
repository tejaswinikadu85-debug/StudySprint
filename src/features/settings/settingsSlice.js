import {
  createSlice,
} from "@reduxjs/toolkit";

import { clearStudyData } from "../../app/appActions";

export const settingsInitialState = {
  weekStartsOn: "monday",
  showMotivation: true,
  compactTaskCards: false,
};

const settingsSlice =
  createSlice({
    name: "settings",

    initialState:
      settingsInitialState,

    reducers: {
      setWeekStartsOn(
        state,
        action,
      ) {
        const allowedValues = [
          "monday",
          "sunday",
        ];

        if (
          allowedValues.includes(
            action.payload,
          )
        ) {
          state.weekStartsOn =
            action.payload;
        }
      },

      setShowMotivation(
        state,
        action,
      ) {
        state.showMotivation =
          Boolean(
            action.payload,
          );
      },

      setCompactTaskCards(
        state,
        action,
      ) {
        state.compactTaskCards =
          Boolean(
            action.payload,
          );
      },

      resetSettings() {
        return {
          ...settingsInitialState,
        };
      },
    },

    extraReducers: (builder) => {
      builder.addCase(
        clearStudyData,
        () => ({
          ...settingsInitialState,
        }),
      );
    },
  });

export const {
  setWeekStartsOn,
  setShowMotivation,
  setCompactTaskCards,
  resetSettings,
} = settingsSlice.actions;

export const selectSettings = (
  state,
) => state.settings;

export const selectWeekStartsOn = (
  state,
) =>
  state.settings.weekStartsOn;

export const selectShowMotivation = (
  state,
) =>
  state.settings.showMotivation;

export const selectCompactTaskCards = (
  state,
) =>
  state.settings
    .compactTaskCards;

export default settingsSlice.reducer;