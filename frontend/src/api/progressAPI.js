import axiosInstance from './axiosInstance';

export const progressAPI = {
  logProgress: (data) => axiosInstance.post('/progress/', data),
  getHistory: () => axiosInstance.get('/progress/history'),
};