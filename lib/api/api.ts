import axios from "axios";
const origin = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
export const api = axios.create({
  baseURL: origin + "/api",
  withCredentials: true,
  timeout: 10000,
});
