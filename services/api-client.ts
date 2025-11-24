import axios from "axios";

const baseURL =
  process.env.NEXT_PUBLIC_API_BASE ?? "https://mixo-fe-backend-task.vercel.app";

export const apiClient = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Unexpected API error occurred";
    return Promise.reject(new Error(message));
  },
);

