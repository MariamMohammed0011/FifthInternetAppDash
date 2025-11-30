import { useAxios } from "../hooks/useAxios";

export const useComplaintsService = () => {
  const axios = useAxios(); // بياخد التوكن من AuthContext (memory)

  const fetchEmployeeComplaints = async () => {
    const res = await axios.get("/GovernmentEmployee/GovernmentEmployeeComplaint");
   console.log(res.data);
    return res.data; // status, total, complaints
  };

  return { fetchEmployeeComplaints };
};
