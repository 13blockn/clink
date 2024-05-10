import axios from "axios";
import { auth0 } from "../auth0Plugin";

const clinkAxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_SERVICE_URL,
});

clinkAxiosInstance.interceptors.request.use(async (config) => {
  const token = await auth0.getAccessTokenSilently();
  // Uncomment to easily get auth token
  // console.log(token);

  config.headers["Authorization"] = `Bearer ${token}`;
  return config;
});

export default clinkAxiosInstance;
