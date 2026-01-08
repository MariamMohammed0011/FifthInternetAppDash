import { useEffect, useState } from "react";
import { useReportsService } from "../../services/reportsService";

const WeeklyComplaintsPage = () => {
  const { fetchWeeklyComplaintsPdf } = useReportsService();
  const [pdfUrl, setPdfUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadPdf = async () => {
      try {
        setLoading(true);
        const data = await fetchWeeklyComplaintsPdf(); 
       
        const blob = new Blob([data], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);
        setPdfUrl(url);
      } catch (err) {
        console.error("Failed to load PDF:", err);
        setError("Failed to load PDF");
      } finally {
        setLoading(false);
      }
    };

    loadPdf();

   
    return () => {
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    };
  }, []);

  if (loading) return <p>Loading PDF...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Weekly Complaints Report</h2>
    
      {pdfUrl && (
        <iframe
          src={pdfUrl}
          width="100%"
          height="800px"
          style={{ border: "1px solid #ccc" }}
          title="Weekly Complaints PDF"
        ></iframe>
      )}
    </div>
  );
};

export default WeeklyComplaintsPage;
