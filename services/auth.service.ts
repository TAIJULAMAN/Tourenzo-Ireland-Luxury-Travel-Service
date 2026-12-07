import { decodeAuthToken } from "../utils/decode-access-token";
import { getFromLocalStorage, setToLocalStorage } from "../utils/local-storage";
import { JwtPayload } from "jwt-decode";

// Store user info in localStorage
export const storeUserInfo = (userData: any): void => {
  if (typeof window !== "undefined") {
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("userData", JSON.stringify(userData));
  }
};

// Retrieve user data from localStorage
export const getUserData = <T = any>(): T | null => {
  const userData = getFromLocalStorage("user") || getFromLocalStorage("userData");
  return userData ? JSON.parse(userData) : null;
};

// Store user token in localStorage
export const storeUserToken = ({ accessToken }: { accessToken: string }): void => {
  if (accessToken) {
    setToLocalStorage("token", accessToken);
    setToLocalStorage("accessToken", accessToken);
  }
};

// Retrieve user token from localStorage
export const getUserToken = (): string => {
  if (typeof window === "undefined") return "";
  const token = localStorage.getItem("token") || localStorage.getItem("accessToken");
  if (!token) {
    return "";
  }
  return token;
};

export const storeResetToken = ({ resetToken }: { resetToken: string }): void => {
  if (resetToken) {
    setToLocalStorage("resetToken", resetToken);
  }
};

export const getResetToken = (): string => {
  if (typeof window === "undefined") return "";
  const token = localStorage.getItem("resetToken");
  if (!token) {
    return "";
  }
  return token;
};

// Retrieve user info (decoded token) from localStorage
export const getUserInfo = <T = JwtPayload>(): T | null => {
  const authToken = getFromLocalStorage("token") || getFromLocalStorage("accessToken");
  if (authToken) {
    try {
      const decodedData = decodeAuthToken<T>(authToken);
      return decodedData;
    } catch (error) {
      console.error("Error decoding the token:", error);
      removeAccessToken(); // Cleanup invalid token
      return null;
    }
  }
  return null;
};

// Check if the user is logged in
export const isLoggedIn = (): boolean => {
  const authToken = getFromLocalStorage("token") || getFromLocalStorage("accessToken");
  return !!authToken;
};

// Remove the access token from localStorage
export const removeAccessToken = (): void => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("token");
    localStorage.removeItem("accessToken");
  }
};

// Remove all user info from localStorage
export const clearUserInfo = (): void => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("token");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");
    localStorage.removeItem("userData");
    localStorage.removeItem("refreshToken");
  }
};

