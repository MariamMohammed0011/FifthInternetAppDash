import axios from "axios";

const API = "https://localhost:44352/api/GovernmentAgency";

export const fetchGovernmentEntities = async () => {
  const token = localStorage.getItem("token"); 
  const res = await axios.get(`${API}/all`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data.agencies || [];
};

export const addGovernmentEntity = async (formData) => {
  const token = localStorage.getItem("token");
  const res = await axios.post(`${API}/add`, formData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
