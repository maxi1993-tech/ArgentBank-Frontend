import { createSlice } from "@reduxjs/toolkit";

export const userSlice = createSlice({
  name: "user",
  initialState: {
    token: null,
    userName: null,
    firstName: null,
    lastName: null,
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
    },
  },
});
