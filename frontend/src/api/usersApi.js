import axiosInstance from './axiosInstance';

export const getCurrentUser = () =>
  axiosInstance.get('/users/me').then((res) => res.data);

export const getUserById = (id) =>
  axiosInstance.get(`/users/${id}`).then((res) => res.data);

export const getAllUsers = () =>
  axiosInstance.get('/users').then((res) => res.data);

export const createUser = (data) =>
  axiosInstance.post('/users', data).then((res) => res.data);

export const updateUser = (id, data) =>
  axiosInstance.put(`/users/${id}`, data).then((res) => res.data);

export const deleteUser = (id) =>
  axiosInstance.delete(`/users/${id}`).then((res) => res.data);

export const searchUsers = (name) =>
  axiosInstance.get('/users/search', { params: { name } }).then((res) => res.data);
