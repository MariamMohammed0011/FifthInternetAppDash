import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Chip,
  CircularProgress,
  Card,
  CardContent,
  Button,
  Paper,
} from "@mui/material";
import { FileText, MapPin, Calendar, Image as ImageIcon } from "lucide-react";
import { useComplaintsService } from "../../../services/complaintsService";

const statusColors = {
  pending: { bg: "#FEF3C7", color: "#92400E", label: "قيد الانتظار" },
  resolved: { bg: "#D1FAE5", color: "#065F46", label: "تم الحل" },
  "in-progress": { bg: "#DBEAFE", color: "#1E40AF", label: "قيد المعالجة" },
  rejected: { bg: "#FEE2E2", color: "#991B1B", label: "مرفوضة" },
};

export default function AllComplaintsForAdmin() {
  const { fetchAllComplaints } = useComplaintsService();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    try {
      const res = await fetchAllComplaints();
      const complaints = res.complaints.map((c) => ({
        ...c,
        images: Array.isArray(c.images)
          ? c.images.map((p) =>
              p.startsWith("http") ? p : `https://localhost:44352/${p.replace(/\\/g, "/")}`
            )
          : [],
        pdfFile: c.pdfFile
          ? `https://localhost:44352/${c.pdfFile.replace(/\\/g, "/")}`
          : null,
      }));
      setData({ ...res, complaints });
    } catch (err) {
      console.error(err);
      alert("فشل تحميل الشكاوي");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress size={48} />
      </Box>
    );
  }

  return (
    <Box dir="rtl" sx={{ maxWidth: 1400, mx: "auto", px: { xs: 2, md: 4 }, py: 4 }}>
      {/* Header */}
      <Paper elevation={0} sx={{ p: 3, mb: 4, borderRadius: 3, bgcolor: "#F8FAFC" }}>
        <Typography variant="h4" fontWeight={700} color="primary.main" gutterBottom>
          لوحة إدارة الشكاوي
        </Typography>
        <Typography variant="body1" color="text.secondary">
          إجمالي الشكاوي: <strong>{data?.total || 0}</strong>
        </Typography>
      </Paper>

      {/* Cards Grid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" },
          gap: 3,
        }}
      >
        {data?.complaints.map((c) => {
          const status = statusColors[c.status] || statusColors.pending;
          return (
            <Card
              key={c.id}
              sx={{
                borderRadius: 3,
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                transition: "transform 0.2s, box-shadow 0.2s",
                "&:hover": { transform: "translateY(-4px)", boxShadow: "0 8px 30px rgba(0,0,0,0.12)" },
              }}
            >
              <CardContent sx={{ p: 3 }}>
                {/* Status & Type */}
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                  <Chip
                    label={c.statusName || status.label}
                    size="small"
                    sx={{ bgcolor: status.bg, color: status.color, fontWeight: 600 }}
                  />
                  <Typography variant="caption" color="text.secondary">
                    #{c.id}
                  </Typography>
                </Box>

                {/* Complaint Type */}
                <Typography variant="h6" fontWeight={700} mb={1.5} color="text.primary">
                  {c.complaintsType}
                </Typography>

                {/* Description */}
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 2, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}
                >
                  {c.description}
                </Typography>

                {/* Meta Info */}
                <Box display="flex" flexDirection="column" gap={1} mb={2}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <MapPin size={16} color="#64748B" />
                    <Typography variant="body2" color="text.secondary">{c.location}</Typography>
                  </Box>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Calendar size={16} color="#64748B" />
                    <Typography variant="body2" color="text.secondary">{c.date}</Typography>
                  </Box>
                </Box>

                {/* Images */}
                {c.images.length > 0 && (
                  <Box display="flex" gap={1} mb={2}>
                    {c.images.slice(0, 3).map((img, i) => (
                      <Box
                        key={i}
                        component="img"
                        src={img}
                        alt={`صورة ${i + 1}`}
                        sx={{ width: 64, height: 56, borderRadius: 2, objectFit: "cover", border: "1px solid #E2E8F0" }}
                      />
                    ))}
                    {c.images.length > 3 && (
                      <Box
                        sx={{
                          width: 64, height: 56, borderRadius: 2, bgcolor: "#F1F5F9",
                          display: "flex", alignItems: "center", justifyContent: "center",
                        }}
                      >
                        <Typography variant="caption" fontWeight={600}>+{c.images.length - 3}</Typography>
                      </Box>
                    )}
                  </Box>
                )}

                {/* PDF Button */}
                {c.pdfFile && (
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<FileText size={16} />}
                    onClick={() => window.open(c.pdfFile, "_blank")}
                    sx={{ borderRadius: 2 }}
                  >
                    عرض ملف PDF
                  </Button>
                )}
              </CardContent>
            </Card>
          );
        })}
      </Box>
    </Box>
  );
}
