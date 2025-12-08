
import { useAxios } from "../hooks/useAxios";

export const useComplaintsService = () => {
  const axios = useAxios();

  const fetchEmployeeComplaints = async () => {
    const res = await axios.get("/GovernmentEmployee/GovernmentEmployeeComplaint");
    console.log(res);
    return res.data;
  };
const requestEdit = async (complaintId) => {
  try {
    console.log("SENDING ID:", complaintId);

    const form = new FormData();
    form.append("complaintId", complaintId);

    const res = await axios.post(`/GovernmentEmployee/RequestEdit`, form, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    console.log("LOCK RESPONSE:", res.data);
    return res.data;

  } catch (err) {
    console.log("LOCK ERROR:", err.response?.status, err.response?.data);
    throw err;
  }
};




  const updateComplaintStatus = async ({ complaintId, statusId }) => {
    const formData = new FormData();
    formData.append("complaintId", complaintId);
    formData.append("newStatusId", statusId);

    const res = await axios.put(
      "/GovernmentEmployee/UpdateComplaintStatus",
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );

    return res.data;
  };

const addNoteToComplaint = async ({ complaintId, Notes }) => {
  console.log(Notes);
  const formData = new FormData();
  formData.append("ComplaintId", complaintId); 
  formData.append("Notes", Notes);

  const res = await axios.post(
    "/GovernmentEmployee/AddComplaintNote", 
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );

  console.log("ADD NOTE RESPONSE:", res.data);
  return res.data;
};


  return {
    fetchEmployeeComplaints,
    requestEdit,
    updateComplaintStatus,
    addNoteToComplaint
  };
};
