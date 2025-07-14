import axios, {
  AxiosInstance,
  InternalAxiosRequestConfig,
  AxiosResponse,
} from "axios";
import { message } from "antd";

const http: AxiosInstance = axios.create({
  baseURL: "https://www.demo.com",
  timeout: 5000,
});

// 添加请求拦截器
http.interceptors.request.use(
  function (config: InternalAxiosRequestConfig) {
    // 在发送请求之前做些什么
    return config;
  },
  function (error) {
    // 对请求错误做些什么
    return Promise.reject(error);
  }
);

// 添加响应拦截器
http.interceptors.response.use(function (response: AxiosResponse) {
  const res = response.data;
  // 2xx 范围内的状态码都会触发该函数。
  console.log(res);
  // 对响应数据做点什么
  if (res.code > 200) {
    console.log(res.message);
    message.error(res.code + ":" + res.message);
    return Promise.reject(new Error(res.message));
  }

  return response.data;
});

export default http;
