import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

export async function getRoleRecommendations(profile) {
  const res = await API.post('/recommend/roles', profile);
  return res.data;
}

export async function getRoadmap(roleKey) {
  const res = await API.get(`/recommend/roadmap/${roleKey}`);
  return res.data;
}

export async function getJobs(roleKey, filters = {}) {
  const res = await API.get(`/recommend/jobs/${roleKey}`, { params: filters });
  return res.data;
}

export default API;
