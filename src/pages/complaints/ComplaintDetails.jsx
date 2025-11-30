import { useParams } from "react-router-dom";
import { Box, Typography, Card, CardMedia, Button } from "@mui/material";
import Header from "../../components/Header.jsx";
import { complaints } from "./Data";

export default function ComplaintDetails() {
  const { id } = useParams();
  const complaint = complaints.find((c) => c.id === Number(id));

  if (!complaint) return <Typography>Complaint not found</Typography>;

  return (
    <Box sx={{ width: "90%", mx: "auto", mt: 2 }}>
      <Header title="Complaint Details" subTitle="View full complaint information" />

      <Card sx={{ p: 3, mt: 2 }}>
        <Typography variant="h6">نوع الشكوى: {complaint.complaintType}</Typography>
        <Typography sx={{ mt: 1 }}>الموقع: {complaint.location}</Typography>
        <Typography sx={{ mt: 1 }}>الوصف:</Typography>
        <Typography sx={{ bgcolor: "#eee", p: 2, borderRadius: "6px" }}>{complaint.description}</Typography>

        <Typography sx={{ mt: 3, fontWeight: "bold" }}>الصور المرفقة</Typography>

        <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
          <CardMedia component="img" src={complaint.image1} sx={{ width: 140, height: 140, borderRadius: 2 }} />
          <CardMedia component="img" src={complaint.image2} sx={{ width: 140, height: 140, borderRadius: 2 }} />
          <CardMedia component="img" src={complaint.image3} sx={{ width: 140, height: 140, borderRadius: 2 }} />
        </Box>

        <Typography sx={{ mt: 3 }}>الملف المرفق:</Typography>
        <Button variant="contained" sx={{ mt: 1 }} href={complaint.pdfFile}>
          Download PDF
        </Button>
      </Card>
    </Box>
  );
}
