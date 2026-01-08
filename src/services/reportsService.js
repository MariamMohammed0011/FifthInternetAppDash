
import { useAxios } from "../hooks/useAxios"; 

export const useReportsService = () => {
  const axios = useAxios(); 

  const fetchDailyComplaintsPdf = async () => {
    const res = await axios.get("/reports/daily-complaints", {
      responseType: "arraybuffer", 
    });
    return res.data; 
  };

  const fetchWeeklyComplaintsPdf = async () => {
    const res = await axios.get("/reports/weekly-complaints", {
      responseType: "arraybuffer",
    });
    return res.data;
  };

  return { fetchDailyComplaintsPdf, fetchWeeklyComplaintsPdf };
};
