import axios from "axios";

const API = "http://localhost:5000/api";

// =============================
// AUTH HEADER
// =============================
const authHeader = () => {

  const token = localStorage.getItem("token");

  return {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };

};

// =============================
// GET RECORDS
// =============================
export const getAllRecords = (params) => {
  return axios.get(`${API}/records`, {
    params,
    ...authHeader()
  });
};

// =============================
// GET ANALYTICS
// =============================
export const getDashboardAnalytics = () => {
  return axios.get(`${API}/dashboard/analytics`, authHeader());
};