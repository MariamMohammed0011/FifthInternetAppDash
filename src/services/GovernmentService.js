import { useAxios } from "../hooks/useAxios";

export const useGovernmentService = () => {
  const axios = useAxios(); // axios جاهز مع Authorization و interceptors

  // ✅ جلب جميع الجهات الحكومية
  const fetchGovernmentEntities = async () => {
    try {
      const res = await axios.get("/GovernmentAgency/all");
      return res.data.agencies || [];
    } catch (err) {
      console.error("FETCH GOV ENTITIES ERROR:", err.response?.data || err.message);
      throw err;
    }
  };

  // ✅ إضافة جهة حكومية جديدة
  const addGovernmentEntity = async (formData) => {
    try {
      const res = await axios.post("/GovernmentAgency/add", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return res.data;
    } catch (err) {
      console.error("ADD GOV ENTITY ERROR:", err.response?.data || err.message);
      throw err;
    }
  };

  // ✅ إضافة موظف جديد
  const addEmployee = async (formData) => {
    try {
      const res = await axios.post("/Auth/admin/create-employee", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return res.data;
    } catch (err) {
      console.error("ADD EMPLOYEE ERROR:", err.response?.data || err.message);
      throw err;
    }
  };

  return {
    fetchGovernmentEntities,
    addGovernmentEntity,
    addEmployee,
  };
};
