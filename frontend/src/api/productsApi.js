import axiosInstance from './axiosInstance';

export const getAllProducts = () =>
  axiosInstance.get('/products').then((res) => res.data);

export const getProductById = (id) =>
  axiosInstance.get(`/products/${id}`).then((res) => res.data);

export const createProduct = (data) =>
  axiosInstance.post('/products', data).then((res) => res.data);

export const updateProduct = (id, data) =>
  axiosInstance.put(`/products/${id}`, data).then((res) => res.data);

export const deleteProduct = (id) =>
  axiosInstance.delete(`/products/${id}`).then((res) => res.data);
