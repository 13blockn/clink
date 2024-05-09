import axios from "axios";

const clinkAxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_SERVICE_URL,
});

clinkAxiosInstance.interceptors.request.use(async (config) => {
  // const { getAccessTokenSilently } = useAuth0();
  // const token = await getAccessTokenSilently();

  // console.log(`Token from default instance ${token}`);

  // config.headers['Authorization'] = `Bearer ${token}`;
  return config;
});

export default clinkAxiosInstance;
