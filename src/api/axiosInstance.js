import axios from "axios";
import { WEATHER_BASE_URL } from "./api_url";

const axiosInstance = axios.create({
  baseURL: WEATHER_BASE_URL,
});

export { axiosInstance };
