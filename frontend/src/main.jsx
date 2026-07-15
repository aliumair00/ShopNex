import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import axios from 'axios'

// Global interceptor to catch Vercel's SPA fallback HTML responses 
// when the backend is not connected. This prevents the app from crashing.
axios.interceptors.response.use(
  (response) => {
    if (
      typeof response.data === 'string' && 
      response.data.toLowerCase().includes('<!doctype html>')
    ) {
      return Promise.reject(
        new Error("API returned HTML instead of JSON. Backend might be disconnected.")
      );
    }
    return response;
  },
  (error) => {
    return Promise.reject(error);
  }
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
