import apiClient from "../api/api";
import { API_ENDPOINTS } from "../api/endpoints";

export const galleryService = {
  getGalleryData: async () => {
    const response = await apiClient.get(API_ENDPOINTS.GALLERY);
    return response.data;
  }
};
