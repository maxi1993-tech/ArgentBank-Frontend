import { configureStore } from "@reduxjs/toolkit";
import { userSlice } from "../slices/user/userSlice.js";

export const store = configureStore({
  reducer: {
    user: userSlice.reducer,
  },
});
