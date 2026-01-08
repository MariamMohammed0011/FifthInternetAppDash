import { useAxios } from "../hooks/useAxios";

export const useSystemService = () => {
  const axios = useAxios();

  const fetchSystemMonitor = async () => {
    const res = await axios.get("/Complaint/system-monitor");
    return res.data; 
  };

  const fetchAuditLogs = async () => {
    const res = await axios.get("/Audit/all-logs");
    return res.data.data; 
  };

  return {
    fetchSystemMonitor,
    fetchAuditLogs,
  };
};
