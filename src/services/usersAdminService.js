import { useAxios } from "../hooks/useAxios";

export const useUsersAdminService = () => {
  const axios = useAxios();

  
  const fetchAllUsers = async () => {
    try {
      const res = await axios.get("/Auth/admin/all-users");
      console.log("ALL USERS:", res.data);
      return res.data;
    } catch (err) {
      console.error("FETCH USERS ERROR:", err.response?.data);
      throw err;
    }
  };

  
  const updateUser = async ({ userId, fullName, email }) => {
    try {
      const formData = new FormData();
      formData.append("FullName", fullName);
      formData.append("Email", email);

      const res = await axios.put(
        `/Auth/admin/update-user/${userId}`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      console.log("UPDATE USER RESPONSE:", res.data);
      return res.data;
    } catch (err) {
      console.error("UPDATE USER ERROR:", err.response?.data);
      throw err;
    }
  };

  const deleteUser = async (userId) => {
    try {
      const res = await axios.delete(
        `/Auth/admin/delete-user/${userId}`
      );
      console.log("DELETE USER RESPONSE:", res.data);
      return res.data;
    } catch (err) {
      console.error("DELETE USER ERROR:", err.response?.data);
      throw err;
    }
  };

  return {
    fetchAllUsers,
    updateUser,
    deleteUser,
  };
};
