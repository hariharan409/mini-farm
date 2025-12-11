import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface GlobalLoaderState {
  isLoading: boolean;
  message?: string;
}

const initialState: GlobalLoaderState = {
  isLoading: false,
  message: "",
};

const globalLoaderSlice = createSlice({
  name: "globalLoader",
  initialState,
  reducers: {
    showGlobalLoader: (state, action: PayloadAction<string | undefined>) => {
      state.isLoading = true;
      state.message = action.payload || "Loading...";
    },
    hideGlobalLoader: (state) => {
      state.isLoading = false;
      state.message = "";
    },
  },
});

export const { showGlobalLoader, hideGlobalLoader } = globalLoaderSlice.actions;
export default globalLoaderSlice.reducer;
