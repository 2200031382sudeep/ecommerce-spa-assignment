import axios from "axios";
import { useAuth } from "../state/auth.jsx";

export const createClient = (baseURL, token) => {
  const client = axios.create({ baseURL });
  client.interceptors.request.use((config) => {
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  });
  return client;
}
