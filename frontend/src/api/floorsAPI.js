import axiosInstance from './axiosInstance';

export const getFloors = () => axiosInstance.get('/floors');
export const getFloor = (id) => axiosInstance.get(`/floors/${id}`);
export const saveFloor = (data) => axiosInstance.post('/floors', data);
export const updateFloor = (id, data) => axiosInstance.put(`/floors/${id}`, data);
export const deleteFloor = (id) => axiosInstance.delete(`/floors/${id}`);
export const duplicateFloor = (id) => axiosInstance.post(`/floors/${id}/duplicate`);
