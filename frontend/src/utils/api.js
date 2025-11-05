import axios from "axios"

const API_BASE_URL = "http://localhost:5000/api"

// Create axios instance with error handling
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
})

// Request interceptor for logging
axiosInstance.interceptors.request.use(
  (config) => {
    console.log(`[API] Request: ${config.method.toUpperCase()} ${config.url}`, config.data)
    return config
  },
  (error) => {
    console.error("[API] Request error:", error)
    return Promise.reject(error)
  },
)

// Response interceptor for logging
axiosInstance.interceptors.response.use(
  (response) => {
    console.log(`[API] Response: ${response.status} ${response.config.url}`, response.data)
    return response
  },
  (error) => {
    console.error("[API] Response error:", {
      status: error.response?.status,
      message: error.message,
      data: error.response?.data,
    })
    return Promise.reject(error)
  },
)

const api = {
  getBugs: async () => {
    try {
      const response = await axiosInstance.get("/bugs")
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.error || "Failed to fetch bugs")
    }
  },

  getBugById: async (id) => {
    try {
      const response = await axiosInstance.get(`/bugs/${id}`)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.error || "Failed to fetch bug")
    }
  },

  createBug: async (bugData) => {
    try {
      const response = await axiosInstance.post("/bugs", bugData)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.error || "Failed to create bug")
    }
  },

  updateBugStatus: async (id, status) => {
    try {
      const response = await axiosInstance.put(`/bugs/${id}`, { status })
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.error || "Failed to update bug")
    }
  },

  deleteBug: async (id) => {
    try {
      const response = await axiosInstance.delete(`/bugs/${id}`)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.error || "Failed to delete bug")
    }
  },
}

export default api
