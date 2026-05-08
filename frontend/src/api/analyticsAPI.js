import axiosInstance from './axiosInstance';

export const analyticsAPI = {
  getMonthlyAnalytics: () => axiosInstance.get('/analytics/monthly'),
};