import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000",
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// Response interceptor — handle errors globally
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("smartspend_user");
      window.location.href = "/login";
    }
    return Promise.reject(error.response?.data || error.message);
  }
);

export const authService = {
  signup: (name, email, password) => api.post("/auth/signup", { name, email, password }),
  login: (email, password) => api.post("/auth/login", { email, password }),
  logout: () => api.post("/auth/logout"),
  me: () => api.get("/auth/me"),
};

export const expenseService = {
  getAll: () => api.get("/expenses"),
  getById: (id) => api.get(`/expenses/${id}`),
  update: (id, data) => api.put(`/expenses/${id}`, data),
  delete: (id) => api.delete(`/expenses/${id}`),
};

export const uploadService = {
  uploadReceipt: (file, onProgress) => {
    const formData = new FormData();
    formData.append("file", file);
    return api.post("/upload/receipt", formData, {
      headers: { "Content-Type": "multipart/form-data" },
      onUploadProgress: (e) => {
        const pct = Math.round((e.loaded * 100) / e.total);
        onProgress?.(pct);
      },
    });
  },
};

export const analyticsService = {
  getTotalSpending: () => api.get("/analytics/total-spending"),
  getCategorySummary: () => api.get("/analytics/category-summary"),
  getMonthlySummary: () => api.get("/analytics/monthly-summary"),
  getInsights: () => api.get("/analytics/insights"),
};

export const chatbotService = {
  query: (query) => api.post("/chatbot/", { query }),
};

export const gstService = {
  getDuplicates: () => api.get("/duplicates/"),
};

export default api;
