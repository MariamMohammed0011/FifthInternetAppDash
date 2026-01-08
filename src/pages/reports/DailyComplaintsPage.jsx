import { useEffect, useState } from "react";
import { useReportsService } from "../../services/reportsService";

const DailyComplaintsPage = () => {
  const { fetchDailyComplaintsPdf } = useReportsService();
  const [pdfUrl, setPdfUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadPdf = async () => {
      try {
        setLoading(true);
        const data = await fetchDailyComplaintsPdf(); // data = arraybuffer
        // تحويل arraybuffer إلى Blob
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

    // تنظيف URL عند خروج الصفحة
    return () => {
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    };
  }, []);

  if (loading) return <p>Loading PDF...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Daily Complaints Report</h2>
      {/* استعراض PDF داخل iframe */}
      {pdfUrl && (
        <iframe
          src={pdfUrl}
          width="100%"
          height="800px"
          style={{ border: "1px solid #ccc" }}
          title="Daily Complaints PDF"
        ></iframe>
      )}
    </div>
  );
};

export default DailyComplaintsPage;
