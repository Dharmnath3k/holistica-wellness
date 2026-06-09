import apiClient from "../api/api";
import { API_ENDPOINTS } from "../api/endpoints";

export const servicesService = {
  getServicesData: async () => {
    const response = await apiClient.get(API_ENDPOINTS.SERVICES);
    return response.data;
  }
};
