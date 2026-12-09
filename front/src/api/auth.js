import axios from "axios";
import config from "@/config/config";

export const login = async (data) => {
  // login api requiest
  return await axios.post(`${config.apiUrl}/api/auth/login`, data);
};

export const signup = async (data) => {
  return await axios.post(`${config.apiUrl}/api/auth/register`, data);
};
