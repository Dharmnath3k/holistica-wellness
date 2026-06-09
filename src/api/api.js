import axios from "axios";

// Reusable Axios client with relative URL and error resilience
const apiClient = axios.create({
  timeout: 10000,
  headers: {
    "Content-Type": "application/json"
  }
});

// Robust response interceptor for server-side error capturing
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API error captured by reusable layer:", error.message || error);
    return Promise.reject(error);
  }
);

export default apiClient;
