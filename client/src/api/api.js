import axios from "axios";
import toast from "react-hot-toast";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});

const getErrorMessage = (error) => {
  if (error.response?.data?.message) {
    return error.response.data.message;
  }

  if (error.message) {
    return error.message;
  }

  return "Something went wrong. Please try again";
};

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    // Server down
    if (!error.response) {
      toast.error("Unable to connect to the server", { id: "api-error" });
      return Promise.reject(error);
    }

    // Unauthorized
    if (status === 401 && window.location.pathname !== "/login") {
      toast.error("Please log in to continue", { id: "api-error" });
      window.location.href = "/login";
      return Promise.reject(error);
    }

    // Not found / Doesn't exist
    if (status === 404 && window.location.pathname !== "/not-found") {
      window.location.href = "/not-found";
      return Promise.reject(error);
    }

    // Validation errors
    if (status === 400 || status === 422) {
      const message = getErrorMessage(error);
      toast.error(message, { id: "api-error" });
      return Promise.reject(error);
    }

    // Crashed
    if (status >= 500) {
      toast.error("Server error. Please try again later.", { id: "api-error" });
      return Promise.reject(error);
    }

    toast.error(getErrorMessage(error));
    return Promise.reject(error);
  },
);

export default api;
