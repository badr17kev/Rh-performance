import axios from "axios";
import { supabase } from "../lib/supabase";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
});

// Async interceptor: reads the token directly from the active Supabase session.
// No localStorage access – Supabase manages its own token storage internally.
api.interceptors.request.use(async (config) => {
  const { data: { session } } = await supabase.auth.getSession();

  if (session?.access_token) {
    config.headers.Authorization = `Bearer ${session.access_token}`;
  }

  return config;
});

export default api;
