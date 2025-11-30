import { useEffect, useState } from "react";
import { useComplaintsService } from "../../services/complaintsService";
import {
  Box,
  CircularProgress,
  Paper,
  Typography,
  Stack,
  Chip,
} from "@mui/material";

export default function AssignedComplaints() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  const { fetchEmployeeComplaints } = useComplaintsService();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const res = await fetchEmployeeComplaints();
       console.log(res);
      setData(res);
    } catch (err) {
      setErrorMsg("فشل في جلب الشكاوي (403 - Unauthorized)");
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return (
      <Box textAlign="center" mt={5}>
        <CircularProgress />
      </Box>
    );

  if (errorMsg)
    return (
      <Typography textAlign="center" mt={5} color="error">
        {errorMsg}
      </Typography>
    );

  if (!data?.complaints?.length)
    return (
      <Typography textAlign="center" mt={5}>
        لا توجد شكاوي حالياً.
      </Typography>
    );

  return (
    <Box sx={{ width: "90%", mx: "auto", mt: 3 }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        الشكاوي المخصصة لك ({data.total})
      </Typography>

      <Stack spacing={2}>
        {data.complaints.map((c) => (
          <Paper
            key={c.id}
            sx={{
              p: 2,
              borderRadius: 3,
              border: "1px solid #e0e0e0",
            }}
          >
            <Typography variant="h6">
              نوع الشكوى: <strong>{c.complaintsType}</strong>
            </Typography>

            <Typography color="gray">التاريخ: {c.date}</Typography>

            <Typography mt={1}>{c.description}</Typography>

            <Stack direction="row" spacing={1} mt={1}>
              <Chip label={c.statusName} color="primary" />
              <Chip label={c.governmentAgencyName} />
            </Stack>

            <Stack direction="row" spacing={2} mt={2}>
              {c.image1 && (
                <img
                  src={`https://localhost:44352/${c.image1}`}
                  width="90"
                  alt="Complaint"
                />
              )}
              {c.image2 && (
                <img
                  src={`https://localhost:44352/${c.image2}`}
                  width="90"
                  alt="Complaint"
                />
              )}
              {c.image3 && (
                <img
                  src={`https://localhost:44352/${c.image3}`}
                  width="90"
                  alt="Complaint"
                />
              )}
              {c.pdfFile && (
                <a
                  href={`https://localhost:44352/${c.pdfFile}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Chip label="فتح ملف PDF" color="secondary" />
                </a>
              )}
            </Stack>
          </Paper>
        ))}
      </Stack>
    </Box>
  );
}
