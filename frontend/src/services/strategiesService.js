import axios from 'axios';
const API = process.env.REACT_APP_API_URL || '';

export const fetchStrategies = async ({ page = 1, status }) => {
  const params = { page };
  if (status) params.status = status;
  const res = await axios.get(`${API}/api/strategies`, { params });
  return res.data; // { data, page, pageSize, total, totalPages }
};

export const createStrategy = (payload) => axios.post(`${API}/api/strategies`, payload);
export const updateStrategy = (id, payload) => axios.put(`${API}/api/strategies/${id}`, payload);
export const deleteStrategy = (id) => axios.delete(`${API}/api/strategies/${id}`);
