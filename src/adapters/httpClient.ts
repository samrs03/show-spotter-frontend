import axios from "axios";
import type { IHttpClient, RequestOptions } from "../contracts/httpClient";

const axiosInstance = axios.create({
  baseURL: "https://api.tvmaze.com",
  timeout: 5000,
});

export const httpClient: IHttpClient = {
  async get<T>(url: string, options?: RequestOptions): Promise<T> {
    const response = await axiosInstance.get<T>(url, options);
    return response.data;
  },
};
