import axios from "axios";

export const api = axios.create({
  baseURL: "https://testnet-api.shelby.xyz",
  timeout: 10000,
});
