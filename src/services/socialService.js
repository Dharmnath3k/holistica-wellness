import apiClient from "../api/api";
import { API_ENDPOINTS } from "../api/endpoints";

export const socialService = {
  getSocialData: async () => {
    // Social links live under the main contact endpoint dynamically
    const response = await apiClient.get(API_ENDPOINTS.CONTACT);
    return response.data?.socialLinks || {};
  }
};
