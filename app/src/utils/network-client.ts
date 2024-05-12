import axios from "axios";
import { auth0 } from "../auth0Plugin";

const clinkAxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_SERVICE_URL,
});

clinkAxiosInstance.interceptors.request.use(async (config) => {
  try {
    const token = await auth0.getAccessTokenSilently();
    // Uncomment to easily get auth token
    // console.log(token);

    config.headers["Authorization"] = `Bearer ${token}`;
  } catch (error) {
    console.log(error);
    // Do not throw error if not logged in, just make un-authed requests
  }
  return config;
});

export default clinkAxiosInstance;
