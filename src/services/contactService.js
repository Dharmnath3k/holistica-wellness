import apiClient from "../api/api";
import { API_ENDPOINTS } from "../api/endpoints";

export const contactService = {
  getContactData: async () => {
    const response = await apiClient.get(API_ENDPOINTS.CONTACT);
    return response.data;
  },
  
  submitAppointment: async (data) => {
    const response = await apiClient.post(API_ENDPOINTS.APPOINTMENT, data);
    return response.data;
  }
};
