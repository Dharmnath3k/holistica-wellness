import apiClient from "../api/api";
import { API_ENDPOINTS } from "../api/endpoints";

export const homeService = {
  getHeroData: async () => {
    const response = await apiClient.get(API_ENDPOINTS.HERO);
    return response.data;
  },
  getTestimonials: async () => {
    const response = await apiClient.get(API_ENDPOINTS.TESTIMONIALS);
    return response.data;
  },
  getChakras: async () => {
    const response = await apiClient.get(API_ENDPOINTS.CHAKRAS);
    return response.data;
  }
};
