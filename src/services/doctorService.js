import apiClient from "../api/api";
import { API_ENDPOINTS } from "../api/endpoints";

export const doctorService = {
  getDoctorData: async () => {
    const response = await apiClient.get(API_ENDPOINTS.DOCTOR);
    return response.data;
  }
};
