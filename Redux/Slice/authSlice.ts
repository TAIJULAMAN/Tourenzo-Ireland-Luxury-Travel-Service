import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { UserProfile } from "@/types";

interface AuthState {
  user: UserProfile | null;
  token: string | null;
  refreshToken: string | null;
}

const initialState: AuthState = {
  user: null,
  token: null,
  refreshToken: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<{ user: UserProfile; accessToken: string; refreshToken: string }>) => {
      const { user, accessToken, refreshToken } = action.payload;

      state.user = user;
      state.token = accessToken;
      state.refreshToken = refreshToken;

      if (typeof window !== "undefined") {
        if (accessToken) localStorage.setItem("token", accessToken);
        if (refreshToken) localStorage.setItem("refreshToken", refreshToken);
        if (user) localStorage.setItem("user", JSON.stringify(user));
      }
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.refreshToken = null;

      // Clear localStorage
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("user");
        localStorage.removeItem("userData");
      }
    },
  },
});

export const { setUser, logout } = authSlice.actions;

export default authSlice.reducer;

