import clinkAxiosInstance from "./utils/network-client";

export default {
  install: (app) => {
    app.config.globalProperties.$axios = clinkAxiosInstance;
  },
};

export const useAxios = () => {
  return clinkAxiosInstance;
};
