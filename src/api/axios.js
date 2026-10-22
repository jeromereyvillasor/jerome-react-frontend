import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001', // Replace with your Laravel backend URL
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

export default api;