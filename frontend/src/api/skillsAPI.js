import axiosInstance from './axiosInstance';

export const skillsAPI = {
  getSkills: () => axiosInstance.get('/skills/'),
  addSkill: (data) => axiosInstance.post('/skills/', data),
  deleteSkill: (id) => axiosInstance.delete(`/skills/${id}`),
};