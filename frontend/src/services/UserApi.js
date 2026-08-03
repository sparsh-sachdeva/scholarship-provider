import { api } from "./Api.js";

const loginUser = async (userData) => {
  const response = await api.post("/user/login", userData);
  return response.data;
};

const registerUser = async (userData) => {
  const response = await api.post("/user/register", userData);
  return response.data;
};

const getProfile = async () => {
  const response = await api.get("/user/profile");
  return response.data;
};

const getAdminDetails = async () => {
  const response = await api.get("/scholarships/admin");
  return response.data;
};

const getAllUsers = async () => {
  const response = await api.get("/user/all");
  return response.data;
};

const promoteUser = async (userId) => {
  const response = await api.patch(`/user/promote/${userId}`);
  return response.data;
};

const demoteUser = async (userId) => {
  const response = await api.patch(`/user/demote/${userId}`);
  return response.data;
};

const logoutUser = async () => {
  const response = await api.delete("/user/logout");
  return response.data;
};

const addBookmark = async (scholarshipId) => {
  const response = await api.post(`/user/bookmark/${scholarshipId}`);
  return response.data;
};

const getBookmarks = async () => {
  const response = await api.get("/user/bookmark");
  return response.data;
};

const removeBookmark = async (scholarshipId) => {
  const response = await api.delete(`/user/bookmark/${scholarshipId}`);
  return response.data;
};

export { loginUser, registerUser, getProfile, getAdminDetails, getAllUsers, promoteUser, demoteUser, logoutUser, addBookmark, getBookmarks, removeBookmark };