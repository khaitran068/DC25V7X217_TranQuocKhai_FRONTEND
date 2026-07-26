import axios from "axios";

const commonConfig = {
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
};

export default (baseURL) => {
  const api = axios.create({
    baseURL,
    ...commonConfig,
  });

  // Request interceptor
  api.interceptors.request.use(
    (config) => {
      const accessToken =
        localStorage.getItem(
          "accessToken"
        );

      if (accessToken) {
        config.headers.Authorization =
          `Bearer ${accessToken}`;
      }

      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // Response interceptor
  api.interceptors.response.use(
    (response) => response,

    (error) => {
      if (
        error.response?.status === 401
      ) {
        localStorage.removeItem(
          "accessToken"
        );

        localStorage.removeItem(
          "user"
        );

        window.location.href =
          "/login";
      }

      return Promise.reject(error);
    }
  );

  return api;
};