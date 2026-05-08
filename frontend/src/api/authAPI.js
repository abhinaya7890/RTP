import axiosInstance from './axiosInstance';

export const authAPI = {
  login: (data) => axiosInstance.post('/auth/login', data),
};