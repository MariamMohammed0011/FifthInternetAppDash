
import { useAxios } from "../hooks/useAxios";

export const useComplaintsService = () => {
  const axios = useAxios();

const fetchAllComplaints = async () => {
  try {
    const res = await axios.get("/Complaint/AllComplaint");
    console.log("ALL COMPLAINTS:", res.data);
    return res.data; 
  } catch (err) {
    console.error("FETCH ALL COMPLAINTS ERROR:", err.response?.data);
    throw err;
  }
};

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



const updateComplaintStatus = async ({ complaintId, NewStatusId }) => {
  const formData = new FormData();
  formData.append("ComplaintId", complaintId);   // ✔ Capital
  formData.append("NewStatusId", NewStatusId);   // ✔ Capital

  const res = await axios.put(
    "/GovernmentEmployee/UpdateComplaintStatus",
    formData
  );

  return res.data;
};

const updateComplaintImages = async (complaintId, images) => {
  const formData = new FormData();

  images.forEach((img) => {
    formData.append("Images", img); // لازم نفس اسم Swagger
  });

  const res = await axios.put(
    `/Complaint/update-files/${complaintId}`,
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );

  return res.data;
};
const updateComplaintPdf = async (complaintId, pdfFile) => {
  const formData = new FormData();

  formData.append("PdfFile", pdfFile); // نفس اسم Swagger

  const res = await axios.put(
    `/Complaint/update-files/${complaintId}`,
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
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
const requestAdditionalInfo = async (complaintId, citizenId, message) => {
  const formData = new FormData();
  formData.append("Message", message); // ✅ إشعار للمواطن

  const res = await axios.post(
    `/GovernmentEmployee/RequestAdditionalInfo/${complaintId}/${citizenId}`,
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );

  return res.data;
};
const fetchComplaintStats = async () => {
    try {
      const res = await axios.get("/Complaint/statistics"); 
      return res.data; 
    } catch (err) {
      console.error("FETCH STATS ERROR:", err.response?.data);
      throw err;
    }
  };
 const fetchUserStats = async () => {
  try {
    const res = await axios.get("/Auth/admin/users-statistics");
    return res.data; 
  } catch (err) {
    throw err;
  }
};

  return {
    fetchEmployeeComplaints,
    requestEdit,
    updateComplaintStatus,
    addNoteToComplaint,
    requestAdditionalInfo,
    fetchAllComplaints,
    fetchComplaintStats,
    updateComplaintImages, 
    updateComplaintPdf,   
    fetchUserStats
  };
};
