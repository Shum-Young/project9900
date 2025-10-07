import axios from "axios";

export const api = axios.create({
  baseURL: "/api", // 通过 Vite 代理转发到 Flask
});