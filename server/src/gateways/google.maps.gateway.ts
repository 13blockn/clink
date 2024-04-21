import axios from 'axios';

// Create an Axios instance with custom configurations
const googleAxiosInstance = axios.create({
  timeout: 60000, // 60second timeouts
  baseURL: 'https://maps.googleapis.com/maps/api', // Base URL for Google Maps API
  params: {
    key: process.env.GOOGLE_MAPS_API_KEY, // Google Maps API key
  },
});

export default googleAxiosInstance;
