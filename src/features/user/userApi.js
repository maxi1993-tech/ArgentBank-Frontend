import { createAsyncThunk } from "@reduxjs/toolkit";

// Connecte l'utilisateur
export const connectUser = createAsyncThunk(
  "user/login",
  async (data, { rejectWithValue }) => {
    const url = "http://localhost:3001/api/v1/user/login";
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        return rejectWithValue(`Statut de réponse : ${response.status}`);
      }
      const result = await response.json();
      return result.body.token;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

// Récupère le profil utilisateur
export const fetchProfile = createAsyncThunk(
  "user/profile",
  async (token, { rejectWithValue }) => {
    const url = "http://localhost:3001/api/v1/user/profile";
    try {
      const response = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!response.ok) {
        return rejectWithValue(`Statut de réponse : ${response.status}`);
      }
      const result = await response.json();
      return result;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);
