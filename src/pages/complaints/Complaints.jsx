import { useTheme } from "@mui/material/styles";
import { DataGrid } from "@mui/x-data-grid";
import { Box, Button, TextField, MenuItem, Typography } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import Header from "../../components/Header.jsx";
import { complaints } from "./Data";
import { useNavigate } from "react-router-dom";

export default function Complaints() {
  const theme = useTheme();
  const navigate = useNavigate();

  const types = ["تحرش", "عنف منزلي", "تهديد", "مضايقة بعد الطلاق"];

  const columns = [
    { field: "id", headerName: "ID", flex: 0.4, align: "center", headerAlign: "center" },
    { field: "complaintType", headerName: "نوع الشكوى", flex: 1, align: "center", headerAlign: "center" },
    { field: "location", headerName: "الموقع", flex: 1, align: "center", headerAlign: "center" },

    {
      field: "createdAt",
      headerName: "تاريخ الإنشاء",
      flex: 1,
      align: "center",
      headerAlign: "center",
    },

    {
      field: "actions",
      headerName: "خيارات",
      flex: 1,
      align: "center",
      headerAlign: "center",
      renderCell: (params) => (
        <Button
          variant="contained"
          color="primary"
          startIcon={<VisibilityIcon />}
          onClick={() => navigate(`/comp/${params.row.id}`)}
        >
          عرض
        </Button>
      ),
    },
  ];

  return (
    <Box sx={{ width: "98%", mx: "auto", mt: 2 }}>
      <Header title="All Complaints" subTitle="View complaints submitted by mobile app users" />

      {/* Filters */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        <TextField label="البحث..." variant="outlined" size="small" sx={{ width: "250px" }} />

        <Box sx={{ display: "flex", gap: 2 }}>
          <TextField select label="نوع الشكوى" size="small" sx={{ width: "180px" }}>
            {types.map((t) => (
              <MenuItem key={t} value={t}>{t}</MenuItem>
            ))}
          </TextField>
        </Box>
      </Box>

      {/* Table */}
      <DataGrid
        rows={complaints}
        columns={columns}
        sx={{ height: 420 }}
        initialState={{
          pagination: { paginationModel: { pageSize: 5 } },
        }}
      />
    </Box>
  );
}
