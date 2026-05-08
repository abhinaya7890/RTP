import axiosInstance from './axiosInstance';

export const recommendAPI = {
  getRecommendations: () => axiosInstance.get('/recommend/interest'),
};