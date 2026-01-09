// import { useEffect, useState } from "react";
// import { useReportsService } from "../../services/reportsService";

// const DailyComplaintsPage = () => {
//   const { fetchDailyComplaintsPdf } = useReportsService();
//   const [pdfUrl, setPdfUrl] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const loadPdf = async () => {
//       try {
//         setLoading(true);
//         const data = await fetchDailyComplaintsPdf(); // data = arraybuffer
//         // تحويل arraybuffer إلى Blob
//         const blob = new Blob([data], { type: "application/pdf" });
//         const url = URL.createObjectURL(blob);
//         setPdfUrl(url);
//       } catch (err) {
//         console.error("Failed to load PDF:", err);
//         setError("Failed to load PDF");
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadPdf();

//     // تنظيف URL عند خروج الصفحة
//     return () => {
//       if (pdfUrl) URL.revokeObjectURL(pdfUrl);
//     };
//   }, []);

//   if (loading) return <p>Loading PDF...</p>;
//   if (error) return <p>{error}</p>;

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Daily Complaints Report</h2>
//       {/* استعراض PDF داخل iframe */}
//       {pdfUrl && (
//         <iframe
//           src={pdfUrl}
//           width="100%"
//           height="800px"
//           style={{ border: "1px solid #ccc" }}
//           title="Daily Complaints PDF"
//         ></iframe>
//       )}
//     </div>
//   );
// };

// export default DailyComplaintsPage;
import { useEffect, useState } from "react";
import { Button, Menu, MenuItem } from "@mui/material";
import { useReportsService } from "../../services/reportsService";

const DailyComplaintsPage = () => {
  const { fetchDailyComplaintsPdf, fetchDailyComplaintsCsv } = useReportsService();
  const [pdfUrl, setPdfUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // لإدارة قائمة الزر
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  useEffect(() => {
    const loadPdf = async () => {
      try {
        setLoading(true);
        const data = await fetchDailyComplaintsPdf(); // arraybuffer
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

  // دالة تحميل CSV أو PDF عند اختيار الزر
  const handleExport = async (type) => {
  try {
    let blob;

    if (type === "pdf") {
      const data = await fetchDailyComplaintsPdf(); // ArrayBuffer
      blob = new Blob([data], { type: "application/pdf" });
    } else if (type === "csv") {
      const csvData = await fetchDailyComplaintsCsv(); // تأكد أنه string
      // إذا جاء JSON بدل CSV
      // const csvString = convertJsonToCsv(csvData); // إذا لازم تحويل
      blob = new Blob([csvData], { type: "text/csv;charset=utf-8;" });
    }

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `daily_complaints.${type}`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

  } catch (err) {
    console.error("Failed to export:", err);
    alert("Failed to export report");
  }
  handleClose();
};


  if (loading) return <p>Loading PDF...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Daily Complaints Report</h2>

      
      <Button
        variant="contained"
        color="primary"
       sx={{marginTop:"20px"}}
        onClick={handleClick}
      >
        Export
      </Button>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      >
        <MenuItem onClick={() => handleExport("pdf")}>Export as PDF</MenuItem>
        <MenuItem onClick={() => handleExport("csv")}>Export as CSV</MenuItem>
      </Menu>

      {/* عرض PDF */}
      {pdfUrl && (
        <iframe
          src={pdfUrl}
          width="100%"
          height="800px"
          style={{ border: "1px solid #ccc", marginTop: "20px" }}
          title="Daily Complaints PDF"
        ></iframe>
      )}
    </div>
  );
};

export default DailyComplaintsPage;
