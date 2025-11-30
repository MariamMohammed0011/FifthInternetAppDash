import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  CircularProgress,
  Box,
  Typography,
  Divider,
} from "@mui/material";
import AddBusinessIcon from "@mui/icons-material/AddBusiness";
import axios from "axios";

export default function AddGovernment({ open, onClose, onAdded }) {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSave = async () => {
    if (!name.trim()) {
      setError("الرجاء إدخال اسم الجهة");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("AgencyName", name);

      const token = localStorage.getItem("token");

      await axios.post("https://localhost:44352/api/GovernmentAgency/add", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      onAdded();
      onClose();
      setName("");
    } catch (err) {
      setError("حدث خطأ أثناء الإضافة...");
      console.log(err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          borderRadius: 4,
          p: 1,
          boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
        },
      }}
    >
      {/* العنوان */}
      <DialogTitle sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <AddBusinessIcon sx={{ fontSize: 30, color: "primary.main" }} />
        <Typography variant="h6" fontWeight="bold">
          إضافة جهة حكومية جديدة
        </Typography>
      </DialogTitle>

      <Divider />

      <DialogContent sx={{ py: 3 }}>

        {/* Message Box */}
        <Box
          sx={{
            mb: 3,
            bgcolor: "#f1f5f9",
            p: 2,
            borderRadius: 2,
            border: "1px solid #e2e8f0",
          }}
        >
          <Typography variant="body2" color="text.secondary">
            قم بإدخال اسم الجهة الحكومية المراد إضافتها.  
            سيتم استخدامها في إدارة الشكاوى وتعيين الموظفين.
          </Typography>
        </Box>

        
        <TextField
          label="اسم الجهة الحكومية"
          fullWidth
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={Boolean(error)}
          helperText={error}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
            },
          }}
        />
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} color="error" variant="outlined" sx={{ px: 3 }}>
          إلغاء
        </Button>

        <Button
          variant="contained"
          onClick={handleSave}
          disabled={loading}
          startIcon={loading ? <CircularProgress size={18} /> : null}
          sx={{ px: 4, py: 1 }}
        >
          {loading ? "جاري الإضافة..." : "إضافة الجهة"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
