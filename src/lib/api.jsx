
import axios from 'axios';
import history from './history'; // Import the custom history object

// Base URL configured directly in the axios instance
export const baseUrl = `https://api.hub.k.ibagher.ir/`
const api = axios.create({
  baseURL: baseUrl,
});


api.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, error => {
  return Promise.reject(error);
});

// Response interceptor for handling errors like 401 Unauthorized
api.interceptors.response.use(response => {
  return response;
}, error => {
  if (error.response && error.response.status === 401) {
    localStorage.removeItem('token');
    history.push('/login');
    window.location.reload();
  }
  return Promise.reject(error);
});

// Function to fetch data using the configured Axios instance
export const fetcher = async (url) => {
  try {
    const response = await api.get(url); // Use the relative URL since baseURL is configured
    return response.data;
  } catch (err) {
    console.error('Error fetching data:', err);
    throw err; // Re-throw the error for further handling
  }
};

export default api;
