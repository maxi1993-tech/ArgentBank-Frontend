import { createSlice } from "@reduxjs/toolkit";
import { connectUser } from "./userApi";

export const userSlice = createSlice({
  name: "user",
  initialState: {
    token: null,
    userName: null,
    firstName: null,
    lastName: null,
    status: "idle",
    error: null,
  },
  reducers: {
    sendToken: (state, action) => {
      state.token = action.payload;
    },
    sendUserName: (state, action) => {
      state.firstName = action.payload.firstName;
      state.lastName = action.payload.lastName;
      state.userName = action.payload.userName;
    },
    sendDeconnected: (state) => {
      state.token = null;
      state.userName = null;
      state.firstName = null;
      state.lastName = null;
      state.status = "idle";
      state.error = null;
    },
  },
  // Gestion automatique du cycle de vie de connectUser
  extraReducers: (builder) => {
    builder
      // Gestion de l'état pending
      .addCase(connectUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      // Gestion de l'état fulfilled
      .addCase(connectUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.token = action.payload;
      })
      // Gestion de l'état rejected
      .addCase(connectUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const { sendToken, sendUserName, sendDeconnected } = userSlice.actions;
