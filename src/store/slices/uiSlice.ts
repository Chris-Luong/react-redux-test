import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UiState {
  loading: boolean;
  error: string | null;
  sidebarOpen: boolean;
  theme: "light" | "dark";
}

const initialState: UiState = {
  loading: false,
  error: null,
  sidebarOpen: false,
  theme: "light",
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setTheme: (state, action: PayloadAction<"light" | "dark">) => {
      state.theme = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { setLoading, setError, toggleSidebar, setTheme, clearError } =
  uiSlice.actions;
export default uiSlice.reducer;
