
export const fetchGovernmentEntities = async (axiosInstance) => {
  const res = await axiosInstance.get(`/GovernmentAgency/all`);
  return res.data.agencies || [];
};

export const addGovernmentEntity = async (axiosInstance, formData) => {
  const res = await axiosInstance.post(`/GovernmentAgency/add`, formData);
  return res.data;
};


export const addEmployee = async (axiosInstance, formData) => {
  const res = await axiosInstance.post(`/Auth/admin/create-employee`, formData);
  return res.data;
};
