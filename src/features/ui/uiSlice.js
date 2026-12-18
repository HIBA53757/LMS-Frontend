
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  sidebarOpen: false,
  notification: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,

  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },

    closeSidebar: (state) => {
      state.sidebarOpen = false;
    },

    showNotification: (state, action) => {
      state.notification = action.payload;
    },

    clearNotification: (state) => {
      state.notification = null;
    },
  },
});

export const {
  toggleSidebar,
  closeSidebar,
  showNotification,
  clearNotification,
} = uiSlice.actions;

export default uiSlice.reducer;
