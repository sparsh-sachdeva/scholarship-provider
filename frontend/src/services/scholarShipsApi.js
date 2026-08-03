import { api } from "./Api";

export async function fetchScholarships(params = {}) {
  const res = await api.get("/scholarships", { params });
  return res.data;
}

export async function fetchScholarshipById(id) {
  const res = await api.get(`/scholarships/${id}`);
  return res.data;
}

export async function createScholarship(payload) {
  const res = await api.post("/scholarships/admin/new", payload);
  return res.data;
}

export async function updateScholarshipById(id, payload) {
  const res = await api.patch(`/scholarships/admin/${id}`, payload);
  return res.data;
}

export async function deleteScholarshipById(id) {
  const res = await api.delete(`/scholarships/admin/${id}`);
  return res.data;
}