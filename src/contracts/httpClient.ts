import type { AxiosRequestConfig } from "axios";

export interface RequestOptions extends AxiosRequestConfig {}

export interface IHttpClient {
  get<T>(url: string, options?: AxiosRequestConfig): Promise<T>;
}
