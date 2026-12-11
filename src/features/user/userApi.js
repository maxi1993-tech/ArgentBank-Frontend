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
        if (response.status === 400) {
          return rejectWithValue("Identifiant incorrect.");
        }
        return rejectWithValue(
          "Impossible de se connecter, veuillez réessayer ultérieurement.",
        );
      }
      const result = await response.json();
      return result.body.token;
    } catch {
      return rejectWithValue(
        "Impossible de se connecter, veuillez réessayer ultérieurement.",
      );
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

// Modifie le nom d'utilisateur
export const editUserName = createAsyncThunk(
  "user/edit",
  async ({ token, userName }, { rejectWithValue }) => {
    const url = "http://localhost:3001/api/v1/user/profile";
    try {
      const response = await fetch(url, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ userName }),
      });
      if (!response.ok) {
        return rejectWithValue(
          "Impossible d'enregistrer le nom d'utilisateur, veuillez réessayer ultérieurement.",
        );
      }

      const result = await response.json();
      return result;
    } catch {
      return rejectWithValue(
        "Impossible d'enregistrer le nom d'utilisateur, veuillez réessayer ultérieurement.",
      );
    }
  },
);
