// lib/axiosInstance.js
import { baseUrl } from "@/baseUrl";
import axios from "axios";
import { generateHmacSignature } from "./henerateHmac";
import { decryptBody, encryptBody } from "@/lib/aesUtils";


const encrpytedAxiosInstance = axios.create({
  baseURL: `${baseUrl.baseUrl}`,
});

// Request Interceptor: Encrypt Request Body
encrpytedAxiosInstance.interceptors.request.use(
  function (config) {
    const { method, data, url } = config;

    if (
      url.includes("/global/app/v1/google/getLatLongChauffeur") ||
      url.includes("/global/app/v1/google")
    ) {
      const body = data || {};
      const { signature, timestamp } = generateHmacSignature(url, method, body);

      config.headers["X-Timestamp"] = timestamp;
      config.headers["X-Signature"] = signature;
    }

    // Basic Auth Header
    const credentials = btoa(`harsh:123`);
    config.headers.Authorization = `Basic ${credentials}`;

    // Encrypt request data if it exists
    if (config.data) {
      config.data = {
        encrypted: encryptBody(config.data),
      };
    }

    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

// Response Interceptor: Decrypt Response Body
encrpytedAxiosInstance.interceptors.response.use(
  function (response) {
    const data = response?.data;

    // Check if encrypted response exists
    if (data?.encrypted) {
      try {
        response.data = decryptBody(data.encrypted);
      } catch (err) {
        console.error("Decryption failed:", err);
      }
    }

    return response;
  },
  function (error) {
    return Promise.reject(error);
  }
);

export default encrpytedAxiosInstance;
