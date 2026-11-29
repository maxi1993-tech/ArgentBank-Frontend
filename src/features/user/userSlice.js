import { createSlice } from "@reduxjs/toolkit";
import { connectUser, fetchProfile } from "./userApi";

export const userSlice = createSlice({
  name: "user",
  initialState: {
    token: null,
    firstName: null,
    lastName: null,
    userName: null,
    status: "idle",
    error: null,
  },
  reducers: {
    sendDeconnected: (state) => {
      state.token = null;
      state.firstName = null;
      state.lastName = null;
      state.userName = null;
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
      })
      // Gestion du profil
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.firstName = action.payload.body.firstName;
        state.lastName = action.payload.body.lastName;
        state.userName = action.payload.body.userName;
      });
  },
});

export const { sendDeconnected } = userSlice.actions;
