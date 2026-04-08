import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Jobs APIs
export const getJobs = () => API.get("/jobs");
export const createJob = (data) => API.post("/jobs", data);

// Auth APIs (for next step)
export const loginUser = (data) => API.post("/auth/login", data);
export const registerUser = (data) => API.post("/auth/register", data);