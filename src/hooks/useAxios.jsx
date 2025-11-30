import axios from "axios";
import { useAuth } from "../context/AuthContext"; 

export const useAxios = () => {
  const { token } = useAuth();

  const instance = axios.create({
    baseURL: "https://localhost:44352/api", 
  });

  instance.interceptors.request.use(
    (config) => {
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  return instance;
};
