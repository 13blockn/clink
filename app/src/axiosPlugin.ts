import { App } from 'vue';
import clinkAxiosInstance from './utils/network-client';

const axiosPlugin = {
  install: (app: App): void => {
    app.config.globalProperties.$axios = clinkAxiosInstance;
  },
};

export default axiosPlugin;

export const useAxios = () => {
  return clinkAxiosInstance;
};
