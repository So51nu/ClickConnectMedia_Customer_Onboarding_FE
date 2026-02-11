import axios from "axios";

export const API_BASE = import.meta.env.VITE_API_BASE || "https://api.customeronboarding.clickconnectmedia.cloud";

export const api = axios.create({
  baseURL: API_BASE,
  timeout: 30000,
});
