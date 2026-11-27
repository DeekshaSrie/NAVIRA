import axios from "axios";
import * as SecureStore from "expo-secure-store";

// Android emulator: 10.0.2.2 reaches your computer's localhost.
// For a real Android phone, replace this with your computer's LAN IP,
// or set EXPO_PUBLIC_API_URL to your deployed backend URL.
export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL || "http://192.168.0.113:8083/api";

const COOKIE_KEY = "navira_session_cookie";

export async function setSessionCookie(value) {
  if (value) await SecureStore.setItemAsync(COOKIE_KEY, value);
}

export async function clearSessionCookie() {
  await SecureStore.deleteItemAsync(COOKIE_KEY);
}

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  withCredentials: true,
  headers: { "Content-Type": "application/json", Accept: "application/json" },
});

api.interceptors.request.use(async (config) => {
  const cookie = await SecureStore.getItemAsync(COOKIE_KEY);
  if (cookie) {
    config.headers = config.headers || {};
    config.headers.Cookie = cookie;
  }
  return config;
});

api.interceptors.response.use(async (response) => {
  const setCookie = response.headers?.["set-cookie"];
  const cookieLine = Array.isArray(setCookie) ? setCookie[0] : setCookie;
  if (cookieLine) {
    const session = String(cookieLine).split(";")[0];
    if (session) await setSessionCookie(session);
  }
  return response;
});
